#!/usr/bin/env node
// Installs the anti-ai-slop skill for the agents you pick. No dependencies.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SKILL = 'anti-ai-slop'
const START = '<!-- anti-ai-slop:start -->'
const END = '<!-- anti-ai-slop:end -->'

// Each agent gets one of three kinds of install:
//   skill: copy the skill folder into a skills directory (read on demand)
//   file:  write a rule file the agent loads on every task
//   block: add the rules between markers in a shared file such as AGENTS.md
// Paths are relative to the project, or to the home directory for a global
// install. A missing `global` means the agent has no documented user-level place.
export const AGENTS = [
  { id: 'claude', label: 'Claude Code', kind: 'skill', project: '.claude/skills', global: '.claude/skills' },
  { id: 'codex', label: 'Codex', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'cursor', label: 'Cursor', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'gemini', label: 'Gemini CLI', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'copilot', label: 'GitHub Copilot', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'windsurf', label: 'Windsurf', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'cline', label: 'Cline', kind: 'skill', project: '.cline/skills', global: '.cline/skills' },
  { id: 'kimi', label: 'Kimi Code CLI', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'qoder', label: 'Qoder', kind: 'skill', project: '.qoder/skills', global: '.qoder/skills' },
  { id: 'antigravity', label: 'Antigravity', kind: 'skill', project: '.agents/skills', global: '.gemini/config/skills' },
  { id: 'opencode', label: 'OpenCode', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'amp', label: 'Amp', kind: 'skill', project: '.agents/skills', global: '.config/agents/skills' },
  { id: 'qwen', label: 'Qwen Code', kind: 'skill', project: '.agents/skills', global: '.agents/skills' },
  { id: 'continue', label: 'Continue', kind: 'file', source: 'adapters/continue/anti-ai-slop.md', project: '.continue/rules/anti-ai-slop.md' },
  {
    id: 'aider', label: 'Aider', kind: 'block', project: 'CONVENTIONS.md',
    note: 'Aider reads CONVENTIONS.md only when told to: run `aider --read CONVENTIONS.md`, or add `read: CONVENTIONS.md` to .aider.conf.yml.',
  },
  {
    id: 'zed', label: 'Zed', kind: 'block', project: 'AGENTS.md', global: '.config/zed/AGENTS.md',
    note: 'Zed reads one instructions file per project. If this one has .rules, .cursorrules or .github/copilot-instructions.md, Zed reads that file and not AGENTS.md.',
  },
  { id: 'agents-md', label: 'Any other agent that reads AGENTS.md', kind: 'block', project: 'AGENTS.md' },
]

const USAGE = `Install the anti-ai-slop skill for your coding agents.

  npx github:mohamad-liyaghi/personal-anti-ai-slop            asks which agents and where
  npx github:mohamad-liyaghi/personal-anti-ai-slop --agent claude,codex --global

Options:
  --agent <ids>   comma-separated agent ids, or "all"; skips the questions
  --global        install for every project (in your home directory)
  --project       install into the current directory (the default with --agent)
  --dir <path>    the project directory, if not the current one
  --list          print the agent ids and where each one installs
  --help          print this text
`

export function parseArgs(argv) {
  const opts = { agents: null, scope: null, dir: process.cwd(), list: false, help: false }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    const value = () => {
      if (i + 1 >= argv.length) throw new Error(`${arg} needs a value`)
      return argv[++i]
    }
    if (arg === '--agent' || arg === '--agents') opts.agents = value()
    else if (arg.startsWith('--agent=')) opts.agents = arg.slice(arg.indexOf('=') + 1)
    else if (arg === '--global') opts.scope = 'global'
    else if (arg === '--project') opts.scope = 'project'
    else if (arg === '--dir') opts.dir = path.resolve(value())
    else if (arg === '--list') opts.list = true
    else if (arg === '--help' || arg === '-h') opts.help = true
    else throw new Error(`unknown option ${arg}`)
  }
  return opts
}

export function pickAgents(answer) {
  const words = answer.split(/[\s,]+/).filter(Boolean)
  if (words.includes('all')) return AGENTS.slice()
  const picked = []
  for (const word of words) {
    const agent = /^\d+$/.test(word) ? AGENTS[Number(word) - 1] : AGENTS.find((a) => a.id === word)
    if (!agent) throw new Error(`no agent "${word}"; run with --list to see the ids`)
    if (!picked.includes(agent)) picked.push(agent)
  }
  if (picked.length === 0) throw new Error('no agent picked')
  return picked
}

function rulesText() {
  return fs.readFileSync(path.join(ROOT, 'AGENTS.md'), 'utf8').trimEnd()
}

// Replaces an earlier block in place, so a second run updates instead of adding a copy.
export function upsertBlock(file, text) {
  const block = `${START}\n${text}\n${END}\n`
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ''
  const start = current.indexOf(START)
  const end = current.indexOf(END)
  let next
  if (start !== -1 && end > start) {
    next = current.slice(0, start) + block + current.slice(end + END.length).replace(/^\n/, '')
  } else {
    next = current ? `${current.trimEnd()}\n\n${block}` : block
  }
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, next)
  return start !== -1 ? 'updated' : current ? 'added to' : 'created'
}

// Agents that share a target are installed once; the result lists who reads each one.
export function plan(agents, scope, dir, home = os.homedir()) {
  const base = scope === 'global' ? home : dir
  const targets = new Map()
  const skipped = []
  for (const agent of agents) {
    const rel = agent[scope]
    if (!rel) {
      skipped.push(agent)
      continue
    }
    const dest = agent.kind === 'skill' ? path.join(base, rel, SKILL) : path.join(base, rel)
    const target = targets.get(dest) ?? { dest, kind: agent.kind, source: agent.source, agents: [] }
    target.agents.push(agent)
    targets.set(dest, target)
  }
  return { targets: [...targets.values()], skipped }
}

export function install(target) {
  if (target.kind === 'skill') {
    const existed = fs.existsSync(target.dest)
    fs.rmSync(target.dest, { recursive: true, force: true })
    fs.cpSync(path.join(ROOT, 'skills', SKILL), target.dest, { recursive: true })
    return existed ? 'updated' : 'created'
  }
  if (target.kind === 'file') {
    const existed = fs.existsSync(target.dest)
    fs.mkdirSync(path.dirname(target.dest), { recursive: true })
    fs.copyFileSync(path.join(ROOT, target.source), target.dest)
    return existed ? 'updated' : 'created'
  }
  return upsertBlock(target.dest, rulesText())
}

function printList() {
  const rows = AGENTS.map((a) => [a.id, a.label, a.project, a.global ? `~/${a.global}` : '(project only)'])
  const width = rows.reduce((w, r) => r.map((c, i) => Math.max(w[i] ?? 0, c.length)), [])
  for (const row of rows) console.log(row.map((c, i) => c.padEnd(width[i] + 2)).join('').trimEnd())
}

async function ask(opts) {
  const rl = readline.createInterface({ input: process.stdin })
  // rl.question drops lines that arrive before it is called, which loses
  // answers piped in on stdin; reading the line iterator keeps them.
  const lines = rl[Symbol.asyncIterator]()
  const question = async (prompt) => {
    process.stdout.write(prompt)
    const { value, done } = await lines.next()
    if (done) throw new Error('no answer on stdin; use --agent to install without questions')
    return value
  }
  try {
    console.log('Which agents do you use?\n')
    AGENTS.forEach((a, i) => console.log(`  ${String(i + 1).padStart(2)}. ${a.label}`))
    const agents = pickAgents(await question('\nNumbers or ids, separated by commas (or "all"): '))
    const where = await question('Install for this project only (p) or for every project (g)? [p] ')
    const scope = where.trim().toLowerCase().startsWith('g') ? 'global' : 'project'
    return { ...opts, agents, scope }
  } finally {
    rl.close()
  }
}

async function main() {
  let opts = parseArgs(process.argv.slice(2))
  if (opts.help) return console.log(USAGE)
  if (opts.list) return printList()
  if (opts.agents) opts = { ...opts, agents: pickAgents(opts.agents), scope: opts.scope ?? 'project' }
  else opts = await ask(opts)

  const { targets, skipped } = plan(opts.agents, opts.scope, opts.dir)
  const shown = (p) => (opts.scope === 'global' ? p.replace(os.homedir(), '~') : path.relative(opts.dir, p) || '.')
  console.log('')
  for (const target of targets) {
    const result = install(target)
    console.log(`${result} ${shown(target.dest)}  (${target.agents.map((a) => a.label).join(', ')})`)
    for (const agent of target.agents) if (agent.note) console.log(`  ${agent.note}`)
  }
  const dirs = targets.map((t) => path.relative(opts.scope === 'global' ? os.homedir() : opts.dir, t.dest))
  if (dirs.includes(path.join('.claude/skills', SKILL)) && dirs.includes(path.join('.agents/skills', SKILL))) {
    console.log('  OpenCode, Amp, Copilot and Kimi read .claude/skills as well, so they see the skill twice. Delete one copy if yours complains.')
  }
  for (const agent of skipped) {
    console.log(`skipped ${agent.label}: it has no global location; run again without --global inside a project`)
  }
  if (targets.length) console.log('\nStart a new agent session to load it.')
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`anti-ai-slop: ${err.message}`)
    process.exit(1)
  })
}
