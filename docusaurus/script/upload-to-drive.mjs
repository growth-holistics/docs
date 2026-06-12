#!/usr/bin/env node
/*
 * Upload the exported DPA .docx to Google Drive, converting it into a native
 * Google Doc the legal team can redline in place.
 *
 *   node script/upload-to-drive.mjs dpa-export/Holistics-DPA.docx
 *
 * Auth: a Google service account. Set GOOGLE_DRIVE_SA_KEY to the service
 * account JSON key (the GitHub Action reads it from a repo secret). The
 * destination defaults to the DPA folder in the shared legal drive; override
 * with env vars below.
 *
 * IMPORTANT (one-time setup):
 *   1. Create a service account + JSON key in Google Cloud, enable the Drive API.
 *   2. Share the destination Drive folder with the service account's email
 *      (the `client_email` in the key) as Editor.
 *   3. The folder should live in a SHARED DRIVE. Service accounts have no
 *      personal storage quota, so uploading into a *My Drive* folder fails with
 *      a quota error — in that case set GOOGLE_IMPERSONATE_USER to a Workspace
 *      user the SA may impersonate (domain-wide delegation) so the file is
 *      owned by that user instead.
 */

import fs from 'fs';
import path from 'path';
import {google} from 'googleapis';

// Defaults point at the "DPA" folder inside the common legal drive.
// Folder IDs are not secret; override via env if the folder ever moves.
const FOLDER_ID = process.env.DPA_DRIVE_FOLDER_ID || '0B_SssiUE11ObYVhiam9ESmlJVzg';
const FOLDER_RESOURCE_KEY =
  process.env.DPA_DRIVE_FOLDER_RESOURCE_KEY || '0-23Ym9nluQFRM8OpNtLFCiQ';
const IMPERSONATE = process.env.GOOGLE_IMPERSONATE_USER || undefined;

const file = process.argv[2] || 'dpa-export/Holistics-DPA.docx';
const absFile = path.resolve(file);
if (!fs.existsSync(absFile)) {
  console.error(`❌ File not found: ${absFile}. Run script/export-dpa.mjs first.`);
  process.exit(1);
}

const keyRaw = process.env.GOOGLE_DRIVE_SA_KEY;
if (!keyRaw) {
  console.error(
    '❌ GOOGLE_DRIVE_SA_KEY is not set. Add the service account JSON as a repo\n' +
      '   secret (see the header of this file for setup steps), or upload the\n' +
      '   .docx to Drive manually.',
  );
  process.exit(1);
}

const credentials = JSON.parse(keyRaw);
const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ['https://www.googleapis.com/auth/drive'],
  clientOptions: IMPERSONATE ? {subject: IMPERSONATE} : undefined,
});
const drive = google.drive({version: 'v3', auth});

// Date stamp without relying on a frozen clock: plain Node Date is fine here.
const stamp = new Date().toISOString().slice(0, 10);

const res = await drive.files.create({
  supportsAllDrives: true,
  requestBody: {
    name: `Holistics DPA (${stamp})`,
    parents: [FOLDER_ID],
    // Importing a .docx as a Google Doc mimeType converts it on upload.
    mimeType: 'application/vnd.google-apps.document',
  },
  media: {
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    body: fs.createReadStream(absFile),
  },
  fields: 'id, name, webViewLink',
}, {
  headers: FOLDER_RESOURCE_KEY
    ? {'X-Goog-Drive-Resource-Keys': `${FOLDER_ID}/${FOLDER_RESOURCE_KEY}`}
    : {},
});

console.log(`✅ Uploaded as Google Doc: ${res.data.name}`);
console.log(`   ${res.data.webViewLink || res.data.id}`);
