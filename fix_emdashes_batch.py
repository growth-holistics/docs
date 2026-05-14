#!/usr/bin/env python3
"""
Batch replace em dashes in documentation files.
Handles common patterns:
1. Bold list items: **Text** — description → **Text**: description
2. Link descriptions: [Text](url) — description → [Text](url): description
3. Inline asides with spaces: text — explanation → text -- explanation
4. Em dash without spaces: text—explanation → text -- explanation
"""

import re
import sys
from pathlib import Path

def replace_emdashes(content):
    """Replace em dashes with appropriate alternatives based on context."""

    # Pattern 1: Bold list items at line start
    # - **Feature** — description  →  - **Feature**: description
    content = re.sub(r'(\*\*[^\*]+\*\*)\s+—\s+', r'\1: ', content)

    # Pattern 2: Link descriptions
    # [Text](url) — description  →  [Text](url): description
    content = re.sub(r'(\]\([^\)]+\))\s+—\s+', r'\1: ', content)

    # Pattern 3: List items with parentheses
    # - **Text** (`code`) — description  →  - **Text** (`code`): description
    content = re.sub(r'(\)\s*)\s+—\s+', r'\1: ', content)

    # Pattern 4: Section headers with em dash
    # ## Step 1 — description  →  ## Step 1: description
    content = re.sub(r'(^#{1,6}\s+[^—\n]+)\s+—\s+', r'\1: ', content, flags=re.MULTILINE)

    # Pattern 5: Inline asides with spaces
    # text — explanation  →  text -- explanation
    content = re.sub(r'([a-z,;\.\'\""])\s+—\s+([a-z])', r'\1 -- \2', content, flags=re.IGNORECASE)

    # Pattern 6: Em dash without spaces (rare)
    # text—explanation  →  text -- explanation
    content = re.sub(r'([a-zA-Z])—([a-zA-Z])', r'\1 -- \2', content)

    return content

def process_file(filepath):
    """Process a single file and return True if changes were made."""
    with open(filepath, 'r', encoding='utf-8') as f:
        original = f.read()

    # Skip if no em dashes
    if '—' not in original:
        return False

    modified = replace_emdashes(original)

    # Only write if changes were made
    if modified != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(modified)
        return True

    return False

def main():
    if len(sys.argv) < 2:
        print("Usage: python fix_emdashes_batch.py <file1> [file2] ...")
        sys.exit(1)

    changed_files = []

    for filepath_str in sys.argv[1:]:
        filepath = Path(filepath_str)
        if not filepath.exists():
            print(f"Warning: {filepath} does not exist, skipping")
            continue

        if process_file(filepath):
            changed_files.append(filepath)
            print(f"✓ {filepath}")
        else:
            print(f"  {filepath} (no changes)")

    print(f"\nProcessed {len(sys.argv)-1} files, modified {len(changed_files)} files")

    # Print files that were modified
    if changed_files:
        print("\nModified files:")
        for f in changed_files:
            print(f"  {f}")

if __name__ == '__main__':
    main()
