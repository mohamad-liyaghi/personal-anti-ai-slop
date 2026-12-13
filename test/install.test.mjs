import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { pickAgents, plan, upsertBlock } from '../bin/install.mjs'

const BIN = fileURLToPath(new URL('../bin/install.mjs', import.meta.url))

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'anti-ai-slop-'))
}

function run(args, { home, cwd, input } = {}) {
  return execFileSync(process.execPath, [BIN, ...args], {
    cwd,
    input,
    env: { ...process.env, HOME: home, USERPROFILE: home },
    encoding: 'utf8',
  })
}

test('agents that share a folder get one copy', () => {
  const { targets } = plan(pickAgents('codex,cursor,claude'), 'project', '/p', '/h')
  assert.deepEqual(
    targets.map((t) => [t.dest, t.agents.map((a) => a.id)]),
    [
      ['/p/.agents/skills/anti-ai-slop', ['codex', 'cursor']],
      ['/p/.claude/skills/anti-ai-slop', ['claude']],
    ],
  )
})

test('picks by number, id or all, and rejects unknown ids', () => {
  assert.deepEqual(pickAgents('1, codex 1').map((a) => a.id), ['claude', 'codex'])
  assert.ok(pickAgents('all').length > 10)
  assert.throws(() => pickAgents('vim'), /no agent "vim"/)
})

test('a second run replaces the block instead of adding another', () => {
  const file = path.join(tempDir(), 'AGENTS.md')
  fs.writeFileSync(file, '# House rules\n\nUse tabs.\n')
  upsertBlock(file, 'first')
  upsertBlock(file, 'second')
  const text = fs.readFileSync(file, 'utf8')
  assert.match(text, /^# House rules\n\nUse tabs\.\n\n<!-- anti-ai-slop:start -->\nsecond\n<!-- anti-ai-slop:end -->\n$/)
})

test('global install writes each agent folder under HOME', () => {
  const home = tempDir()
  const out = run(['--agent', 'claude,amp,continue', '--global'], { home, cwd: home })
  assert.ok(fs.existsSync(path.join(home, '.claude/skills/anti-ai-slop/SKILL.md')))
  assert.ok(fs.existsSync(path.join(home, '.config/agents/skills/anti-ai-slop/references/code.md')))
  assert.match(out, /skipped Continue/)
})

test('answers on stdin install into the project', () => {
  const home = tempDir()
  const project = tempDir()
  run([], { home, cwd: project, input: 'codex,continue,aider\np\n' })
  assert.ok(fs.existsSync(path.join(project, '.agents/skills/anti-ai-slop/SKILL.md')))
  assert.match(fs.readFileSync(path.join(project, '.continue/rules/anti-ai-slop.md'), 'utf8'), /^---\nname: /)
  assert.match(fs.readFileSync(path.join(project, 'CONVENTIONS.md'), 'utf8'), /anti-ai-slop:start/)
  assert.deepEqual(fs.readdirSync(home), [])
})
