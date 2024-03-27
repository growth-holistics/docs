/**
 * Convert markdown images into fixed-size html images
 * NOTE: The execution is parallelized -> when there are too many images, we may run out of network sockets -> may need to re-run script few times if that happens
 */

const probe = require('probe-image-size')
const { parse } = require('node-html-parser')
const { glob } = require('glob')

const { chunk } = require('lodash')
const chalk = require('chalk')
const fs = require('fs');
const { join } = require('path')

const regexMd = /\!\[([^\]]*)\]\(([^) ]*) *(.*)\)/g
const regexHtml = /<img .*?>(.*?<\/img>)?/g

const reviewMode = false

function replaceHtml (file) {
  return new Promise((resolve, reject) => {
    fs.readFile(file, 'utf8', (err, content) => {
      if (err) {
        console.error(chalk.red('Read error'), file, err)
        reject(err);
        return;
      }

      const imgInfoMap = {};
      const probePromises = [];

      // collect and probe videos
      [...content.matchAll(regexHtml)].forEach(([match]) => {
        const img = parse(match, { voidTag: { closingSlash: true } }).childNodes[0]

        let currentWidth = img.getAttribute('width')
        if (currentWidth?.includes('%')) return
        currentWidth = parseInt(currentWidth)

        let currentHeight = img.getAttribute('height')
        if (currentHeight?.includes('%')) return
        currentHeight = parseInt(currentHeight)

        if (!reviewMode && (currentWidth || currentHeight)) return

        const src = img.getAttribute('src')
        if (!src) {
          console.error(file, match, chalk.yellow('src not found'))
          return;
        }

        const pp = probe(src).then(info => {
          let { width, height } = info
          if (width === currentWidth && height === currentHeight) return;
          if (currentWidth > 0) {
            height = parseInt(height * (currentWidth / width))
            width = currentWidth;
          }
          imgInfoMap[match] = {
            meta: {
              width,
              height,
            },
            html: img,
          }
        }).catch(err => {
          console.error(file, match, chalk.red('cannot probe info'), err)
        })
        probePromises.push(pp)
        return;
      })

      // wait for probing
      Promise.all(probePromises).then(() => {
        // actually replace the image elements
        const replaced = content.replace(regexHtml, (match) => {
          const info = imgInfoMap[match];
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

function replaceMd (file) {
  return new Promise((resolve, reject) => {
    fs.readFile(file, 'utf8', (err, content) => {
      if (err) {
        console.error(chalk.red('Read error'), file, err)
        reject(err);
        return;
      }

      const imgInfoMap = {};
      const probePromises = [];

      // collect and probe images
      [...content.matchAll(regexMd)].forEach(([match, alt, src, title]) => {
        const pp = probe(src).then(info => {
          imgInfoMap[src] = info;
        }).catch(err => {
          console.error(file, src, chalk.red('cannot probe info'), err)
        })
        probePromises.push(pp)
        return;
      })

      // wait for probing
      Promise.all(probePromises).then(() => {
        // actually replace the image elements
        const replaced = content.replace(regexMd, (match, alt, src, title) => {
          const info = imgInfoMap[src];
          if (!info) return match;

          const img =  `<img alt="${alt}" title=${title || '""'} src="${src}" width="${info.width}" height="${info.height}" />`
          return img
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

  await Promise.allSettled(files.map(f => replaceHtml(f)))
  await Promise.allSettled(files.map(f => replaceMd(f)))
}

main();
