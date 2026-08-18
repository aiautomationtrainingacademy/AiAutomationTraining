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

  const project = process.argv[2] || 'SCRUM';
  const url = base.replace(/\/$/, '') + `/rest/api/2/issue/createmeta?projectKeys=${project}&expand=projects.issuetypes`;
  const auth = Buffer.from(`${user}:${token}`).toString('base64');

  try {
    const res = await axios.get(url, { headers: { Authorization: `Basic ${auth}` } });
    const projects = res.data.projects || [];
    if (projects.length === 0) {
      console.log('No create metadata for project', project);
      return;
    }
    console.log('Issue types for project', project + ':');
    projects[0].issuetypes.forEach(it => console.log(`${it.name} (id: ${it.id})`));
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
