# Jira Agent — quick README

Files added
- `agents/create-jira-bug.md` — the agent prompt and industry-standard template.
- `scripts/create-jira-issue.js` — optional Node helper to POST a JSON payload to Jira.

Quick usage
1. Prepare a JSON payload using the `Jira JSON example` in `agents/create-jira-bug.md`.
2. Set environment variables:

```powershell
$env:JIRA_BASE_URL = 'https://yourcompany.atlassian.net'
$env:JIRA_USER = 'email@example.com'
$env:JIRA_API_TOKEN = 'your_api_token'
```

3. Run the helper:

```bash
node scripts/create-jira-issue.js payload.json
```

If you prefer, copy the paste-ready Markdown from `agents/create-jira-bug.md` into the Jira UI.

Security
- Keep API tokens secret. Use environment variables or secret managers; do not commit tokens.

MCP / Agent registry integration
--
To integrate this agent with an MCP-style registry or automation tooling:

1. The manifest `agents/create-jira-bug.agent.md` is included and describes inputs/outputs and helper commands.
2. Place both `create-jira-bug.md` and `create-jira-bug.agent.md` in your agent directory used by your MCP server or automation tool.
3. Follow your MCP server's registration process (examples vary by implementation). Common options:
	- Import the agent folder via the server UI.
	- Run a CLI command provided by your MCP host to register the manifest.
4. After registration, you can call the `generate` action with a `prompt` input to receive both `markdown` and `json` outputs. Save the JSON and run the `create` command or use the optional `scripts/create-jira-issue.js` script to POST to Jira.

If you tell me which MCP server or agent runner you use (e.g., local MCP, internal automation service, or a vendor product), I can give exact registration commands or generate a connector script for that platform.
