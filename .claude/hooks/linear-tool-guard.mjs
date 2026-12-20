#!/usr/bin/env node
// PreToolUse hook for every mcp__linear-server__ tool.
// Allowlist: a tool that is not listed here is blocked, so tools that the
// server renames or adds stay closed until they are reviewed.
// Exit code 2 blocks the call; stderr is shown to the agent as the reason.
// Exit code 0 leaves the decision to the permission rules in settings.json.
import { readFileSync } from 'node:fs';

const PREFIX = 'mcp__linear-server__';

// Keep in sync with "allow" in settings.json.
const READ_TOOLS = [
  'DescribeEntityTypes',
  'ExtractImages',
  'ListIssueLabels',
  'ListIssues',
  'ListProjects',
  'ListTeams',
  'QueryIssueActivity',
  'ReadFile',
  'ReadSkillGuide',
  'RetrieveEntities',
  'SearchEntities',
  'ViewImage',
];

// UpdateIssue takes state IDs, not names. These belong to the Agentic team.
// The other states are set by the human or by the GitHub integration.
const ALLOWED_STATES = {
  Implementation: '8808eab8-bf60-466d-9dc2-1beeab09eea6',
  Push: 'f02fb6c9-9cfd-4bf7-bbd0-338d93414f69',
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function block(reason) {
  process.stderr.write(`Linear call blocked: ${reason}\n`);
  process.exit(2);
}

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasOnlyKeys(value, keys) {
  return isObject(value) && Object.keys(value).sort().join(',') === [...keys].sort().join(',');
}

function checkStatusUpdate(input) {
  if (!hasOnlyKeys(input, ['issue', 'state'])) {
    block('UpdateIssue may set only "issue" and "state"; editing other fields is not allowed.');
  }
  if (!hasOnlyKeys(input.issue, ['id']) || !UUID.test(input.issue.id)) {
    block('"issue" must be { "id": "<issue UUID>" }.');
  }
  if (!hasOnlyKeys(input.state, ['id']) || !Object.values(ALLOWED_STATES).includes(input.state.id)) {
    const allowed = Object.entries(ALLOWED_STATES).map(([name, id]) => `${name} (${id})`);
    block(`"state" must be { "id": "<state UUID>" } with one of: ${allowed.join(', ')}.`);
  }
}

function checkComment(input) {
  if (!isObject(input) || !isObject(input.target) || input.target.type !== 'Issue') {
    block('PostComment may target only an issue.');
  }
}

let call;
try {
  call = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  block('hook input is not valid JSON.');
}
if (!isObject(call) || typeof call.tool_name !== 'string' || !call.tool_name.startsWith(PREFIX)) {
  block('tool_name is missing or is not a linear-server tool.');
}

const tool = call.tool_name.slice(PREFIX.length);
if (tool === 'UpdateIssue') {
  checkStatusUpdate(call.tool_input);
} else if (tool === 'PostComment') {
  checkComment(call.tool_input);
} else if (!READ_TOOLS.includes(tool)) {
  block(`tool "${tool}" is not on the allowlist.`);
}
