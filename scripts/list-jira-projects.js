require('dotenv').config();
const axios = require('axios');

async function main() {
  const base = process.env.JIRA_BASE_URL;
  const user = process.env.JIRA_USER;
  const token = process.env.JIRA_API_TOKEN;
  if (!base || !user || !token) {
    console.error('Set JIRA_BASE_URL, JIRA_USER, and JIRA_API_TOKEN in environment or .env');
    process.exit(1);
  }

  const url = base.replace(/\/$/, '') + '/rest/api/2/project';
  const auth = Buffer.from(`${user}:${token}`).toString('base64');

  try {
    const res = await axios.get(url, {
      headers: { Authorization: `Basic ${auth}` }
    });
    if (!Array.isArray(res.data)) {
      console.log('Unexpected response:', res.data);
      return;
    }
    console.log('Accessible projects (key : name):');
    res.data.forEach(p => console.log(`${p.key} : ${p.name}`));
  } catch (err) {
    if (err.response) {
      console.error('Jira API error:', err.response.status, err.response.data);
    } else {
      console.error('Error:', err.message);
    }
    process.exit(2);
  }
}

main();
