/**
 * Convert markdown images into fixed-size html images
 * NOTE: The execution is parallelized -> when there are too many images, we may run out of network sockets -> may need to re-run script few times if that happens
 */

const probe = require('probe-image-size')
const { glob } = require('glob')

const fs = require('fs');
const { join } = require('path')

const regex = /\!\[([^\]]*)\]\(([^) ]*) *(.*)\)/g

function replace (file) {
  return new Promise((resolve, reject) => {
    fs.readFile(file, 'utf8', (err, content) => {
      if (err) {
        reject(err);
        return;
      }

      const imgInfoMap = {};
      const probePromises = [];

      // collect and probe images
      content.replace(regex, (match, alt, src, title) => {
        const pp = probe(src).then(info => {
          imgInfoMap[src] = info;
        }).catch(err => {
          console.error(src, err)
        })
        probePromises.push(pp)
        return match;
      })

      // wait for probing
      Promise.all(probePromises).then(() => {
        // actually replace the image elements
        const replaced = content.replace(regex, (match, alt, src, title) => {
          const info = imgInfoMap[src];
          if (!info) return match;

          const img =  `<img alt="${alt}" title=${title || '""'} src="${src}" width="${info.width}" height="${info.height}" />`
          return img
        })

        fs.writeFile(file, replaced, (err) => {
          if (err) {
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
  await Promise.all(filePromises)
}

main();
