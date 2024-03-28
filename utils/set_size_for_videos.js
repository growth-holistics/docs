/**
 * Set fixed size for html videos
 * NOTE: The execution is parallelized -> when there are too many images, we may run out of network sockets -> may need to re-run script few times if that happens
 * References:
 *   * https://github.com/noblesamurai/get-media-dimensions/blob/master/src/video.js
 */

const probe = require('ffprobe-client')
const { parse } = require('node-html-parser')
const { glob } = require('glob')

const chalk = require('chalk')
const fs = require('fs');
const { join } = require('path')

const regex = /<video .*?>[\s\S]*?<\/video>/g

function replace (file) {
  return new Promise((resolve, reject) => {
    fs.readFile(file, 'utf8', (err, content) => {
      if (err) {
        console.error(chalk.red('Read error'), file, err)
        reject(err);
        return;
      }

      const videoInfoMap = {};
      const probePromises = [];

      // collect and probe videos
      [...content.matchAll(regex)].forEach(([match]) => {
        const video = parse(match, { voidTag: { closingSlash: true } }).childNodes[0]

        if (video.getAttribute('width') || video.getAttribute('height')) return;

        let src = video.getAttribute('src')
        if (!src) {
          const sources = video.childNodes.filter(n => n.rawTagName === 'source')
          if (sources.length === 1) {
            src = sources[0].getAttribute('src')
          }
        }
        if (!src) {
          console.error(file, match, chalk.yellow('src not found'))
          return;
        }

        const pp = probe(src).then(info => {
          const videoStream = info.streams.find(s => s.codec_type === 'video')
          if (!videoStream) {
            console.error(file, match, chalk.red('video stream not found'), info)
            return;
          }
          // TODO: handle video rotation

          videoInfoMap[match] = {
            meta: {
              width: videoStream.width,
              height: videoStream.height,
            },
            html: video,
          }
        }).catch(err => {
          console.error(file, match, chalk.red('cannot probe info'), err)
        })
        probePromises.push(pp)
        return match;
      })

      // wait for probing
      Promise.all(probePromises).then(() => {
        // actually replace the image elements
        const replaced = content.replace(regex, (match) => {
          const info = videoInfoMap[match];
          if (!info) return match;

          const { meta, html } = info;

          if (html.getAttribute('style')?.includes('{{')) {
            console.error(file, match, chalk.yellow('skipped because cannot parse mdx'), `width="${meta.width}" height="${meta.height}"`)
            return match;
          }

          html.setAttribute('width', meta.width)
          html.setAttribute('height', meta.height)

          return html.toString()
        })

        fs.writeFile(file, replaced, (err) => {
          if (err) {
            console.error(chalk.red('Write error'), file, err)
            reject(err);
          } else {
            resolve();
          }
        })
      });
    })
  })
}

async function main () {
  const files = [
    await glob(join(__dirname, '../docusaurus/docs', '**/*.md')),
    await glob(join(__dirname, '../docusaurus/release-notes', '**/*.md')),
  ].flat(1)

  const filePromises = files.map(f => replace(f))
  await Promise.allSettled(filePromises)
}

main();
