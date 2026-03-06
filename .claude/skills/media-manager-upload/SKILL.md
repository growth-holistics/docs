---
name: media-manager-upload
description: Upload files to Media Manager CDN
---

# Media Manager Upload

Upload files to Media Manager and get CDN URLs.

## Quick Setup

First time? Just tell Claude:
"Set up media manager with URL https://your-server.com and API key mm_your_key"

## Usage

"Upload this file to media manager: /path/to/file.png"
"Upload screenshot.png to the CDN"
"Upload /path/to/image.png and give me the markdown for Docusaurus"
"Upload diagram.png for my docs site"
"Upload this file without publishing: /path/to/file.png"

## Instructions

When the user asks to upload a file to Media Manager:

1. **Load configuration**
   ```bash
   CONFIG_FILE="$HOME/.media-manager.conf"
   if [ -f "$CONFIG_FILE" ]; then
     source "$CONFIG_FILE"
   fi
   ```

   **If config is missing or variables are empty:**
   - Ask user for their Media Manager URL
   - Ask user for their API key
   - Create the config file:
     ```bash
     cat > "$CONFIG_FILE" << EOF
     MEDIA_MANAGER_API_KEY=$USER_API_KEY
     MEDIA_MANAGER_URL=$USER_URL
     EOF
     chmod 600 "$CONFIG_FILE"
     echo "Config saved to $CONFIG_FILE"
     ```

2. **Get file information**
   ```bash
   FILE_PATH="/path/to/file.png"
   FILE_NAME=$(basename "$FILE_PATH")
   FILE_SIZE=$(stat -f%z "$FILE_PATH" 2>/dev/null || stat -c%s "$FILE_PATH")
   CONTENT_TYPE=$(file --mime-type -b "$FILE_PATH")
   ```

3. **Initialize the upload**
   ```bash
   PREUPLOAD=$(curl -s -X POST "$MEDIA_MANAGER_URL/api/files/preupload" \
     -H "Authorization: Bearer $MEDIA_MANAGER_API_KEY" \
     -H "Content-Type: application/json" \
     -d "{\"filename\":\"$FILE_NAME\",\"contentType\":\"$CONTENT_TYPE\",\"size\":$FILE_SIZE}")
   ```

4. **Extract upload URLs from response**
   ```bash
   FILE_ID=$(echo "$PREUPLOAD" | jq -r '.data.fileId')
   UPLOAD_URL=$(echo "$PREUPLOAD" | jq -r '.data.uploadFileUrl')
   ```

   **IMPORTANT:** Verify FILE_ID is not empty:
   ```bash
   if [ -z "$FILE_ID" ] || [ "$FILE_ID" = "null" ]; then
     echo "Error: Failed to get file ID. Response: $PREUPLOAD"
     # Stop here - check API key and URL
   fi
   ```

5. **Upload the file to S3**
   ```bash
   curl -X PUT "$UPLOAD_URL" \
     -H "Content-Type: $CONTENT_TYPE" \
     --data-binary "@$FILE_PATH"
   ```

6. **Confirm the upload**
   ```bash
   curl -s -X PUT "$MEDIA_MANAGER_URL/api/files/$FILE_ID/upload-done" \
     -H "Authorization: Bearer $MEDIA_MANAGER_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"uploadStatus":"success"}'
   ```

7. **Publish to CDN** (unless user requests upload-only)
   ```bash
   PUBLISH_RESPONSE=$(curl -s -X POST "$MEDIA_MANAGER_URL/api/files/$FILE_ID/publish" \
     -H "Authorization: Bearer $MEDIA_MANAGER_API_KEY")

   CDN_URL=$(echo "$PUBLISH_RESPONSE" | jq -r '.data.cdnUrl')
   ```

8. **Report success to user**
   - Provide the CDN URL for immediate use
   - For Docusaurus/markdown requests, use appropriate format (see below)
   - Include file ID for reference

## Output Formats

| Context | Output Format |
|---------|---------------|
| Default | Plain CDN URL |
| Docusaurus/Markdown | `![filename](CDN_URL)` |
| MDX | `<img src="CDN_URL" alt="description" />` |
| Download links | `[filename](CDN_URL)` |

## Error Handling

**Config errors:**
- If config file missing -> prompt user to set up
- If API key invalid -> prompt user to update ~/.media-manager.conf

**Preupload errors (FILE_ID empty):**
- Check API response for error message
- Verify API key is valid
- Verify URL has no trailing slash

**CDN publishing errors:**
- Inform user with file ID
- They can publish manually via web UI at /files

## Example Sessions

### Basic Upload
User: "Upload /tmp/screenshot.png to media manager"
-> Upload, publish, return: "CDN URL: https://cdn.example.com/files/abc123.png"

### Docusaurus
User: "Upload diagram.png and give me markdown for docs"
-> Return: `![diagram](https://cdn.example.com/files/xyz.png)`

### Upload Only
User: "Upload without publishing: /tmp/draft.png"
-> Skip publish step, return: "Uploaded (ID: abc123). Publish later from web UI."
