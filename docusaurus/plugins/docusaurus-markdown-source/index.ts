/**
 * Docusaurus Markdown Source Plugin
 *
 * This plugin exposes raw markdown endpoints for each documentation page,
 * making the docs LLM-friendly by allowing direct access to markdown content.
 *
 * After build, markdown files are accessible at:
 *   /md/<path-to-doc>.md
 *
 * For example:
 *   - /as-code/amql/ -> /md/as-code/amql/index.md
 *   - /docs/getting-started -> /md/docs/getting-started.md
 */

import type { Plugin, LoadContext } from '@docusaurus/types';
import fs from 'fs-extra';
import path from 'path';

interface PluginOptions {
  /** Source directories to scan for markdown files (relative to siteDir) */
  include?: string[];
  /** Output prefix path for markdown files */
  outputPath?: string;
}

const DEFAULT_OPTIONS: Required<PluginOptions> = {
  include: ['docs'],
  outputPath: 'md',
};

/**
 * Recursively find all markdown files in a directory
 */
async function findMarkdownFiles(dir: string): Promise<string[]> {
  const files: string[] = [];

  const items = await fs.readdir(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      const nestedFiles = await findMarkdownFiles(fullPath);
      files.push(...nestedFiles);
    } else if (item.isFile() && /\.(md|mdx)$/i.test(item.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

export default function markdownSourcePlugin(
  context: LoadContext,
  options: PluginOptions = {}
): Plugin {
  const { siteDir, outDir } = context;
  const opts = { ...DEFAULT_OPTIONS, ...options };

  return {
    name: 'docusaurus-markdown-source',

    async postBuild() {
      const outputBase = path.join(outDir, opts.outputPath);

      // Ensure output directory exists
      await fs.ensureDir(outputBase);

      let totalFiles = 0;

      // Process each include directory
      for (const includeDir of opts.include) {
        const sourceDir = path.join(siteDir, includeDir);

        // Check if source directory exists
        if (!(await fs.pathExists(sourceDir))) {
          console.warn(
            `[markdown-source] Source directory not found: ${includeDir}`
          );
          continue;
        }

        // Find all markdown files
        const files = await findMarkdownFiles(sourceDir);

        console.log(
          `[markdown-source] Processing ${files.length} files from ${includeDir}`
        );

        for (const filePath of files) {
          // Calculate relative path from source directory
          const relativePath = path.relative(sourceDir, filePath);

          // Normalize extension to .md for output
          const outputRelativePath = relativePath.replace(/\.mdx$/, '.md');

          // Build output path
          const outputFilePath = path.join(
            outputBase,
            includeDir,
            outputRelativePath
          );

          // Ensure output directory exists
          await fs.ensureDir(path.dirname(outputFilePath));

          // Copy the file
          await fs.copy(filePath, outputFilePath);
          totalFiles++;
        }
      }

      // Generate index files for discoverability
      const { mdIndex, jsonIndex } = await generateIndexes(outputBase, opts.outputPath);
      await fs.writeFile(path.join(outputBase, 'index.md'), mdIndex);
      await fs.writeFile(path.join(outputBase, 'index.json'), jsonIndex);

      console.log(
        `[markdown-source] ${totalFiles} markdown source files copied to /${opts.outputPath}/`
      );
    },
  };
}

/**
 * Generate index files listing all available markdown files
 */
async function generateIndexes(
  outputBase: string,
  outputPath: string
): Promise<{ mdIndex: string; jsonIndex: string }> {
  const files = await findMarkdownFiles(outputBase);
  const relativePaths = files
    .map((f) => '/' + outputPath + '/' + path.relative(outputBase, f))
    .sort();

  // Markdown index
  const mdLines = [
    '# Markdown Source Index',
    '',
    'This index lists all documentation pages available as raw markdown.',
    'LLMs and other tools can use these endpoints to access documentation content.',
    '',
    `Total files: ${relativePaths.length}`,
    '',
    '## Available Files',
    '',
    ...relativePaths.map((p) => `- [${p}](${p})`),
  ];

  // JSON index for programmatic access
  const jsonData = {
    description: 'Index of all documentation pages available as raw markdown',
    baseUrl: '/' + outputPath,
    totalFiles: relativePaths.length,
    files: relativePaths,
  };

  return {
    mdIndex: mdLines.join('\n'),
    jsonIndex: JSON.stringify(jsonData, null, 2),
  };
}

export { PluginOptions };
