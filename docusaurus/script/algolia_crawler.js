/**
 * https://www.algolia.com/doc/tools/crawler/apis/crawler-rest-api/
 * https://www.algolia.com/doc/rest-api/crawler/
 */

// Load docusaurus/.env.local if present (no-op on Zapier, which injects the
// vars directly into process.env). Requires Node 20.12+ / 22+.
try {
  process.loadEnvFile(new URL('../.env.local', import.meta.url));
} catch {
  // file missing or older Node — fall back to whatever is already in process.env
}

const DEV_MODE = !!process.env.DEV_MODE;
const CRAWLER_API_BASE_URL = 'https://crawler.algolia.com/api/1/';
const CRAWLER_USER_ID = process.env.ALGOLIA_CRAWLER_USER_ID;
const CRAWLER_API_KEY = process.env.ALGOLIA_CRAWLER_API_KEY;
const CRAWLER_ID = process.env.ALGOLIA_CRAWLER_ID;

if (!CRAWLER_USER_ID || !CRAWLER_API_KEY || !CRAWLER_ID) {
  throw new Error(
    'Missing Algolia credentials. Set ALGOLIA_CRAWLER_USER_ID, ' +
    'ALGOLIA_CRAWLER_API_KEY, and ALGOLIA_CRAWLER_ID (see docusaurus/.env.example).',
  );
}

const BASE64_BASIC_AUTH = `Basic ${Buffer.from(
  `${CRAWLER_USER_ID}:${CRAWLER_API_KEY}`,
).toString('base64')}`;

function sleep (ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

async function reindex (crawlerId) {
  console.log(`Triggering reindex on ${crawlerId}`);
  const res = await fetch(
    `${CRAWLER_API_BASE_URL}/crawlers/${crawlerId}/reindex`,
    {
      method: 'POST',
      headers: {
        Authorization: BASE64_BASIC_AUTH,
        'Content-Type': 'application/json',
      },
    },
  );
  if (res.ok) {
    // Each success response will look like: { taskId: '18bf6357-fbad-42b2-9a0f-d685e25a24f9' }
    // Use the '/crawlers/{id}/tasks/{taskId}' endpoint to get the status of the task
    return res.json();
  }

  throw new Error(`Reindex request failed (${res.status}): ${await res.text()}`);
}

async function pollTask (crawlerId, taskId) {
  console.log(`Polling task ${taskId}`);
  const res = await fetch(
    `${CRAWLER_API_BASE_URL}/crawlers/${crawlerId}/tasks/${taskId}`,
    {
      method: 'GET',
      headers: {
        Authorization: BASE64_BASIC_AUTH,
        'Content-Type': 'application/json',
      },
    },
  );
  if (!res.ok) {
    throw new Error(`Polling request failed (${res.status}): ${await res.text()}`);
  }

  const data = await res.json();
  console.log(data)
  if (data.pending) {
    await sleep(500);
    return pollTask(crawlerId, taskId);
  }
}

async function fetchStatus (crawlerId) {
  console.log(`Fetching status of ${crawlerId}`);
  const res = await fetch(
    `${CRAWLER_API_BASE_URL}/crawlers/${crawlerId}`,
    {
      method: 'GET',
      headers: {
        Authorization: BASE64_BASIC_AUTH,
        'Content-Type': 'application/json',
      },
    },
  );

  if (!res.ok) {
    throw new Error(`Fetching status failed (${res.status}): ${await res.text()}`);
  }

  return res.json();
}

async function pollCrawler (crawlerId) {
  const status = await fetchStatus(CRAWLER_ID);
  console.log(status);
  if (status.blocked) {
    throw new Error('Crawler is being blocked');
  }
  if (!status.running) {
    throw new Error('Crawler is not active');
  }
  // if (new Date() - new Date(status.lastReindexStartedAt) > 300000) {
  //   throw new Error('Crawler is taking more than 5 minutes');
  // }
  if (status.reindexing) {
    await sleep(1000);
    return pollCrawler(crawlerId);
  }
}

async function fetchStats (crawlerId) {
  console.log(`Fetching stats of ${crawlerId}`);
  const res = await fetch(
    `${CRAWLER_API_BASE_URL}/crawlers/${crawlerId}/stats/urls`,
    {
      method: 'GET',
      headers: {
        Authorization: BASE64_BASIC_AUTH,
        'Content-Type': 'application/json',
      },
    },
  );

  if (!res.ok) {
    throw new Error(`Fetching stats failed (${res.status}): ${await res.text()}`);
  }

  return res.json();
}

async function main () {
  // NOTE: the task status only says "pending or not", it does not tell whether the reindexing is completed yet. Need to poll the crawler status to check.
  // const { taskId } = await reindex(CRAWLER_ID);
  // await pollTask(CRAWLER_ID, taskId);

  await pollCrawler(CRAWLER_ID);

  const { count, data } = await fetchStats(CRAWLER_ID);

  const errors = data
    .filter(r => (
      r.status !== 'DONE' && r.status !== 'SKIPPED'
        && r.reason !== 'extractor_record_duplicate_error'
    ))
  let output;
  if (errors.length) {
    output = { success: false, errors }
  } else {
    output = { success: true, count };
  }

  // trigger reindex and let it run
  // cannot wait til finish because zapier times out after 30s
  // await reindex(CRAWLER_ID);

  return output
}

// async function devMain () {
//   const output = await main();
//   console.log(output)
// }
// devMain();

// assign to output for zapier
output = await main()