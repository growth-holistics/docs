#!/usr/bin/env python3
"""
Add slug frontmatter to AML Reference files to rename URLs to /reference/aml/ prefix.
Skips reusability-overview.md as requested.
"""

import re
from pathlib import Path

# Files to process (all AML files except reusability-overview.md)
aml_dir = Path('docusaurus/docs/as-code/aml')
files_to_process = [
    'constant.md',
    'dashboard.md',
    'dataset-field.md',
    'dataset.md',
    'examples.md',
    'extend.md',
    'field.md',
    'func.md',
    'if-else.md',
    'model.md',
    'module.md',
    'overview.md',
    'partial.md',
    'persistence.md',
    'query-model.md',
    'reusability-guide.md',
    'string-interpolation.md',
    'table-model.md',
    'types.md',
    'relationship.mdx',
]

def add_or_update_slug(filepath, new_slug):
    """Add or update the slug in a file's frontmatter."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Check if file has frontmatter
    if not content.startswith('---'):
        print(f"  ⚠️  No frontmatter found in {filepath.name}")
        return False

    # Split into frontmatter and body
    parts = content.split('---', 2)
    if len(parts) < 3:
        print(f"  ⚠️  Invalid frontmatter in {filepath.name}")
        return False

    frontmatter = parts[1]
    body = parts[2]

    # Check if slug already exists
    slug_pattern = r'^slug:\s*["\']?([^"\'\n]+)["\']?$'
    slug_match = re.search(slug_pattern, frontmatter, re.MULTILINE)

    if slug_match:
        # Update existing slug
        old_slug = slug_match.group(1)
        frontmatter = re.sub(slug_pattern, f'slug: "{new_slug}"', frontmatter, flags=re.MULTILINE)
        print(f"  ✓ Updated slug: {old_slug} → {new_slug}")
    else:
        # Add slug after title
        title_pattern = r'^title:\s*.+$'
        title_match = re.search(title_pattern, frontmatter, re.MULTILINE)

        if title_match:
            # Insert slug after title
            title_end = title_match.end()
            frontmatter = frontmatter[:title_end] + f'\nslug: "{new_slug}"' + frontmatter[title_end:]
            print(f"  ✓ Added slug: {new_slug}")
        else:
            # No title found, add at the beginning
            frontmatter = f'slug: "{new_slug}"\n' + frontmatter
            print(f"  ✓ Added slug at start: {new_slug}")

    # Reconstruct file
    new_content = f'---{frontmatter}---{body}'

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

    return True

def main():
    print("Adding /reference/aml/ slugs to AML Reference files...\n")

    modified_count = 0

    for filename in files_to_process:
        filepath = aml_dir / filename

        if not filepath.exists():
            print(f"  ⚠️  File not found: {filename}")
            continue

        # Generate slug from filename
        base_name = filepath.stem  # filename without extension

        # Special case for overview.md - it should be the index
        if base_name == 'overview':
            new_slug = '/reference/aml/'
        else:
            new_slug = f'/reference/aml/{base_name}'

        print(f"{filename}:")
        if add_or_update_slug(filepath, new_slug):
            modified_count += 1
        print()

    print(f"\nProcessed {len(files_to_process)} files, modified {modified_count} files")
    print(f"\nSkipped reusability-overview.md as requested")

if __name__ == '__main__':
    main()
