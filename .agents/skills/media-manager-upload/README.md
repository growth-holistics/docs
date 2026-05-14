# Media Manager Upload - Claude Code Skill

Upload files to Media Manager and get CDN URLs directly from Claude Code.

## Quick Start

1. Copy `SKILL.md` to `~/.claude/skills/media-manager-upload/`
2. Get your API key from Media Manager (Settings > API Keys)
3. Tell Claude: "Set up media manager with URL https://your-server.com and key mm_xxx"

That's it! Now you can say "Upload screenshot.png to media manager"

## Configuration

Config is stored at `~/.media-manager.conf`:
```
MEDIA_MANAGER_API_KEY=mm_your_key_here
MEDIA_MANAGER_URL=https://your-media-manager.com
```

First-time users: Claude will create this file for you when you provide your credentials.

## Getting Your API Key

**Via Web UI:**
1. Log in to Media Manager
2. Go to Settings > API Keys
3. Create a new key and copy it

**Via CLI (admins):**
```bash
pnpm create-api-key --email your@email.com --name "Claude Code"
```

## Troubleshooting

### "Unauthorized" Error
- Verify your API key is correct
- Check that the key hasn't expired or been revoked

### "Connection Refused" Error
- Verify MEDIA_MANAGER_URL is correct (no trailing slash)
- Ensure the server is running

### FILE_ID is empty
- Check the preupload response for error messages
- Verify API key and URL are set correctly

### File Upload Fails
- Verify the file exists and is readable
- Check file size limits on your server

## Security Notes

- Your API key is stored locally in ~/.media-manager.conf
- Never commit this file to version control
- API keys can be revoked from Media Manager UI if compromised
