// A mistake in a Project folder must stop the build, with a message naming the file, so it
// never goes live. Each folder in tests/content/broken holds one Project with one mistake.
import { spawnSync } from 'node:child_process'
import { expect, test } from '@playwright/test'

const CASES = [
  ['invalid-metadata', 'project.json', /accent/],
  ['unknown-heading', 'story.md', /unknown heading "## Desing"/],
  ['missing-summary', 'story.md', /summary/],
] as const

for (const [name, file, problem] of CASES) {
  test(`a Project with ${name.replace('-', ' ')} fails the build, naming ${file}`, async () => {
    const build = spawnSync('npx', ['react-router', 'build'], {
      encoding: 'utf8',
      env: { ...process.env, PROJECTS_DIR: `tests/content/broken/${name}`, BUILD_DIR: `build-broken/${name}` },
      timeout: 90_000,
    })
    const output = build.stdout + build.stderr
    expect(build.status, output).not.toBe(0)
    expect(output).toContain(`tests/content/broken/${name}/broken-project/${file}: `)
    expect(output).toMatch(problem)
  })
}
