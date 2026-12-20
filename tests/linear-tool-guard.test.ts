// Runs the Linear guard hook as a child process, the same way Claude Code does:
// hook input JSON on stdin, decision by exit code (0 passes, 2 blocks).
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOOK = fileURLToPath(new URL('../.claude/hooks/linear-tool-guard.mjs', import.meta.url));
const SETTINGS = JSON.parse(
  readFileSync(new URL('../.claude/settings.json', import.meta.url), 'utf8'),
);
const PREFIX = 'mcp__linear-server__';

const ISSUE = { id: '11111111-1111-4111-8111-111111111111' };
const IMPLEMENTATION = { id: '8808eab8-bf60-466d-9dc2-1beeab09eea6' };
const PUSH = { id: 'f02fb6c9-9cfd-4bf7-bbd0-338d93414f69' };

type Result = { status: number | null; stderr: string };

function run(stdin: string): Result {
  const { status, stderr } = spawnSync(process.execPath, [HOOK], {
    input: stdin,
    encoding: 'utf8',
  });
  return { status, stderr };
}

function runTool(tool: string, toolInput: unknown = {}): Result {
  return run(JSON.stringify({ tool_name: PREFIX + tool, tool_input: toolInput }));
}

function assertPasses({ status, stderr }: Result) {
  assert.equal(stderr, '');
  assert.equal(status, 0);
}

function assertBlocked({ status, stderr }: Result, reason: RegExp) {
  assert.equal(status, 2);
  assert.match(stderr, /^Linear call blocked: /);
  assert.match(stderr, reason);
}

function linearTools(list: 'allow' | 'ask' | 'deny'): string[] {
  const rules: string[] = SETTINGS.permissions[list];
  return rules.filter((rule) => rule.startsWith(PREFIX)).map((rule) => rule.slice(PREFIX.length));
}

for (const [name, state] of Object.entries({ Implementation: IMPLEMENTATION, Push: PUSH })) {
  test(`passes a status change to ${name}`, () => {
    assertPasses(runTool('UpdateIssue', { issue: ISSUE, state }));
  });
}

const BLOCKED_STATES = {
  Plan: { id: '5bc5d22e-848b-4a1a-beaf-8b9ebf90cc8d' },
  Review: { id: '8a028f2c-2a2e-417e-a216-78d003e045c3' },
  Retro: { id: 'cbdcc201-31a8-4197-98d0-3318f6801668' },
  Done: { id: '9b911f73-b130-452e-8457-166384864a76' },
  'a state type': { type: 'started' },
  'a state name': { id: 'Push' },
  'an allowed ID with an extra key': { ...PUSH, type: 'completed' },
};
for (const [name, state] of Object.entries(BLOCKED_STATES)) {
  test(`blocks a status change to ${name}`, () => {
    assertBlocked(runTool('UpdateIssue', { issue: ISSUE, state }), /"state" must be/);
  });
}

const BLOCKED_FIELDS = {
  'an extra title': { issue: ISSUE, state: PUSH, title: 'x' },
  'an extra description': { issue: ISSUE, state: PUSH, description: 'x' },
  'no issue': { state: PUSH },
  'no state': { issue: ISSUE },
  'the old input format': { id: 'AGT-1', state: 'Push' },
  'no input': undefined,
};
for (const [name, input] of Object.entries(BLOCKED_FIELDS)) {
  test(`blocks UpdateIssue with ${name}`, () => {
    const call = { tool_name: `${PREFIX}UpdateIssue`, tool_input: input };
    assertBlocked(run(JSON.stringify(call)), /only "issue" and "state"/);
  });
}

for (const id of ['', '   ', 'AGT-1']) {
  test(`blocks UpdateIssue with the issue ID ${JSON.stringify(id)}`, () => {
    assertBlocked(runTool('UpdateIssue', { issue: { id }, state: PUSH }), /"issue" must be/);
  });
}

for (const tool of [
  'CreateIssue',
  'BulkUpdateIssue',
  'DeleteIssue',
  'MergePullRequest',
  'BrandNewTool',
  'save_issue',
  'updateissue',
]) {
  test(`blocks ${tool}, which is not on the allowlist`, () => {
    assertBlocked(
      runTool(tool, { issue: ISSUE, state: PUSH }),
      new RegExp(`"${tool}" is not on the allowlist`),
    );
  });
}

test('passes a comment on an issue', () => {
  assertPasses(runTool('PostComment', { body: 'x', target: { type: 'Issue', ...ISSUE } }));
});

for (const target of [{ type: 'PullRequest', ...ISSUE }, { type: 'Document', ...ISSUE }, undefined]) {
  test(`blocks a comment with the target ${target?.type ?? 'missing'}`, () => {
    assertBlocked(runTool('PostComment', { body: 'x', target }), /only an issue/);
  });
}

test('blocks invalid JSON', () => {
  assertBlocked(run('{not json'), /not valid JSON/);
});

test('blocks input without tool_name', () => {
  assertBlocked(run(JSON.stringify({ tool_input: {} })), /tool_name is missing/);
});

test('settings run the hook for every linear-server tool', () => {
  const [entry, ...rest] = SETTINGS.hooks.PreToolUse;
  assert.equal(rest.length, 0);
  assert.equal(entry.matcher, `${PREFIX}.*`);
  assert.match(entry.hooks[0].command, /linear-tool-guard\.mjs/);
});

test('settings ask before posting a comment', () => {
  assert.deepEqual(linearTools('ask'), ['PostComment']);
});

test('settings allow the status update and only reads that the hook passes', () => {
  const allowed = linearTools('allow');
  assert.ok(allowed.includes('UpdateIssue'));
  for (const tool of allowed.filter((name) => name !== 'UpdateIssue')) {
    assertPasses(runTool(tool));
  }
});

test('the hook blocks every tool that settings deny', () => {
  const denied = linearTools('deny');
  assert.ok(denied.includes('DeleteIssue'));
  for (const tool of denied) {
    assertBlocked(runTool(tool), /not on the allowlist/);
  }
}, 20_000);
