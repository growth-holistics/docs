#!/usr/bin/env python3
"""Generate preview links for changed documentation files."""

import argparse
import re
import subprocess
import sys
from pathlib import Path
from typing import Optional, Tuple, List


def extract_frontmatter(file_path: Path, original_path: str) -> Tuple[Optional[str], Optional[str]]:
    """Extract slug and title from YAML frontmatter if present.

    For release notes, slugs in frontmatter are relative to /release-notes/,
    so we need to prepend the base path.

    Returns:
        Tuple of (slug, title), either may be None if not found.
    """
    slug = None
    title = None
    try:
        content = file_path.read_text()
        # Match YAML frontmatter between --- markers
        match = re.match(r'^---\s*\n(.*?)\n---', content, re.DOTALL)
        if match:
            frontmatter = match.group(1)
            # Extract slug field
            slug_match = re.search(r'^slug:\s*["\']?([^"\'\n]+)["\']?', frontmatter, re.MULTILINE)
            if slug_match:
                slug = slug_match.group(1).strip()
                # Ensure slug starts with /
                if not slug.startswith('/'):
                    slug = f'/{slug}'
                # For release notes, slugs are relative to /release-notes/
                # Prepend base path if not already absolute
                if 'release-notes/' in original_path and not slug.startswith('/release-notes'):
                    slug = f'/release-notes{slug}'
            # Extract title field
            title_match = re.search(r'^title:\s*["\']?([^"\'\n]+)["\']?', frontmatter, re.MULTILINE)
            if title_match:
                title = title_match.group(1).strip()
    except Exception as e:
        print(f"Warning: Failed to read frontmatter from {file_path}: {e}", file=sys.stderr)
    return slug, title


def file_path_to_url(file_path: str) -> str:
    """Convert file path to URL path."""
    # Remove docusaurus/ prefix and .md/.mdx extension
    path = re.sub(r'^docusaurus/', '', file_path)
    path = re.sub(r'\.mdx?$', '', path)
    # docs/docs/foo -> /docs/foo
    path = re.sub(r'^docs/', '', path)
    return f'/{path}'


def parse_numstat_line(line: str) -> Tuple[str, int, int]:
    """Parse git diff --numstat line: 'added\\tremoved\\tfilepath'.

    Handles renamed files in the format: 'path/{old => new}rest' by extracting
    the new filename.
    """
    parts = line.split('\t')
    if len(parts) >= 3:
        added = int(parts[0]) if parts[0] != '-' else 0
        removed = int(parts[1]) if parts[1] != '-' else 0
        filepath = parts[2]

        # Handle renamed files: "path/{old => new}rest" -> "path/new/rest"
        rename_match = re.match(r'(.*)\{.*? => (.*?)\}(.*)', filepath)
        if rename_match:
            filepath = rename_match.group(1) + rename_match.group(2) + rename_match.group(3)

        return filepath, added, removed
    return '', 0, 0


def branch_to_subdomain(branch: str) -> str:
    """Convert branch name to valid subdomain."""
    # Replace non-alphanumeric chars with hyphens, lowercase
    subdomain = re.sub(r'[^a-zA-Z0-9-]', '-', branch).lower()
    # Remove consecutive hyphens
    subdomain = re.sub(r'-+', '-', subdomain)
    return subdomain.strip('-')


def get_changed_files(base_ref: str) -> str:
    """Get git diff --numstat for changed doc files."""
    cmd = [
        'git', 'diff', '--numstat', f'origin/{base_ref}...HEAD', '--',
        'docusaurus/docs/**/*.md',
        'docusaurus/docs/**/*.mdx',
        'docusaurus/release-notes/**/*.md',
        'docusaurus/release-notes/**/*.mdx',
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    return result.stdout.strip()


def generate_preview_links(base_url: str, numstat_lines: List[str], limit: int = 20) -> str:
    """Generate markdown preview links for changed files, sorted by changes."""
    files_with_stats = []

    for line in numstat_lines:
        if not line.strip():
            continue

        filepath, added, removed = parse_numstat_line(line)
        if not filepath:
            continue

        path = Path(filepath)
        if not path.exists():
            continue

        # Extract slug and title from frontmatter
        slug, title = extract_frontmatter(path, filepath)
        url_path = slug if slug else file_path_to_url(filepath)

        # Use full relative path as display name (without leading slash)
        display_name = url_path.lstrip('/')
        full_url = f'{base_url}{url_path}'

        total_changes = added + removed
        files_with_stats.append((display_name, full_url, title, added, removed, total_changes))

    # Sort by total changes (descending), then limit
    files_with_stats.sort(key=lambda x: x[5], reverse=True)
    files_with_stats = files_with_stats[:limit]

    # Generate links with stats
    links = []
    for display_name, full_url, title, added, removed, _ in files_with_stats:
        stats = f'(+{added}, -{removed})'
        if title:
            links.append(f'- [{display_name}]({full_url}) — **{title}** {stats}')
        else:
            links.append(f'- [{display_name}]({full_url}) {stats}')

    return '\n'.join(links)


def clean_pr_body(body: str) -> str:
    """Remove existing preview links section from PR body."""
    return re.sub(
        r'<!-- PREVIEW_LINKS_START -->.*?<!-- PREVIEW_LINKS_END -->\n?',
        '',
        body,
        flags=re.DOTALL
    ).rstrip()


def build_new_body(clean_body: str, preview_links: str, base_url: str) -> str:
    """Build new PR body with preview section appended at the end."""
    preview_section = f"""
<!-- PREVIEW_LINKS_START -->
## Preview links

{base_url}

{preview_links}

*This section is updated automatically upon new commits. Above links expire after PR is merged.*
<!-- PREVIEW_LINKS_END -->"""
    return clean_body + preview_section


def main():
    parser = argparse.ArgumentParser(description='Generate preview links for changed docs')
    parser.add_argument('--branch', required=True, help='Branch name for subdomain')
    parser.add_argument('--base-ref', required=True, help='Base branch to diff against')
    parser.add_argument('--pr-body-stdin', action='store_true',
                        help='Read current PR body from stdin (avoids shell escaping issues)')
    parser.add_argument('--limit', type=int, default=20, help='Max number of links (default: 20)')
    parser.add_argument('--output', choices=['links', 'body'], default='links',
                        help='Output just links or full new body')
    args = parser.parse_args()

    # Read PR body from stdin if requested
    pr_body = sys.stdin.read() if args.pr_body_stdin else ''

    # Build base URL from branch
    subdomain = branch_to_subdomain(args.branch)
    base_url = f'https://{subdomain}.docs.holistics.dev'

    # Get changed files
    numstat = get_changed_files(args.base_ref)
    if not numstat:
        if args.output == 'body' and pr_body:
            print(pr_body)
        sys.exit(0)

    numstat_lines = numstat.split('\n')
    links = generate_preview_links(base_url, numstat_lines, args.limit)

    if not links:
        if args.output == 'body' and pr_body:
            print(pr_body)
        sys.exit(0)

    if args.output == 'links':
        print(links)
    else:
        # Output full body with links prepended
        clean_body = clean_pr_body(pr_body)
        new_body = build_new_body(clean_body, links, base_url)
        print(new_body)


if __name__ == '__main__':
    main()
