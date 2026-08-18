#!/usr/bin/env node
// Simple helper to create a Jira issue from a JSON payload file.
// Usage: node create-jira-issue.js payload.json
// Requires environment variables: JIRA_BASE_URL, JIRA_USER, JIRA_API_TOKEN

require('dotenv').config();
const fs = require('fs');
const axios = require('axios');

async function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: node create-jira-issue.js <payload.json>');
    process.exit(1);
  }

  const base = process.env.JIRA_BASE_URL;
  const user = process.env.JIRA_USER;
  const token = process.env.JIRA_API_TOKEN;
  if (!base || !user || !token) {
    console.error('Set JIRA_BASE_URL, JIRA_USER, and JIRA_API_TOKEN environment variables.');
    process.exit(2);
  }

  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);

  const url = base.replace(/\/$/, '') + '/rest/api/2/issue';
  const auth = Buffer.from(`${user}:${token}`).toString('base64');

  try {
    const res = await axios.post(url, data, {
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Created issue:', res.data.key);
    console.log('URL:', `${base.replace(/\/$/, '')}/browse/${res.data.key}`);
  } catch (err) {
    if (err.response) {
      console.error('Jira API error:', err.response.status, err.response.data);
    } else {
      console.error('Error:', err.message);
    }
    process.exit(3);
  }
}

main();
