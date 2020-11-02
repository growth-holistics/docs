#!/usr/bin/env node

// This script is no longer needed.

/**
 * This script takes in a file and generate and nginx-style redirect rules
 *
 * $ ./nginx_gen_rewrite.js redirects.conf.txt
 *
 *
 */

let stringToRewrite = function(string) {
  return string.trim().split("\n").map(function (line) {
    if (line.trim() === '') return '';
    if (line[0] === '#') return line;
    let arr = line.split(' ');
    return `rewrite ^${arr[0]} ${arr[1]} permanent;`;
  }).join("\n");
};

let filepath = process.argv[2];
fs = require('fs');
let contents = fs.readFileSync(filepath, 'utf8');
console.log(stringToRewrite(contents));