import { expect, mock, test } from 'claude-code/testing'

test('/custom-theme switches, remembers, and rejects unknown names', async ($, on) => {
  const drawn: string[] = []
  let cleared = 0
  mock.store(on)
  on('theme.set', (_$, e) => {
    drawn.push((e.colors as { label: string }).label)
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('theme.clear', () => {
    cleared++
    return { value: { isDrawn: false, reason: 'cleared' } }
  })
  const run = (args: string) => $.command.run({ command: 'custom-theme', args } as Parameters<typeof $.command.run>[0])

  expect((await run('Dracula')).text).toBe('Theme: dracula')
  expect((await run('Tokyo Night')).text).toBe('Theme: tokyo')
  expect((await run('nope')).text).toMatch(/^Use/)
  expect((await run('off')).text).toBe('Theme off.')
  expect(drawn).toEqual(['Dracula', 'Tokyo Night'])
  expect(cleared).toBe(1)

  for (const name of ['nord', 'gruvbox', 'everforest', 'oled']) {
    expect((await run(name)).text).toBe(`Theme: ${name}`)
  }
  expect(drawn.slice(2)).toEqual(['Nord', 'Gruvbox Dark', 'Everforest', 'OLED Black'])
  expect((await run('crimson')).text).toBe('Theme: crimson')
  expect(drawn.at(-1)).toBe('Crimson')
  expect((await run('Solarized Dark')).text).toBe('Theme: solarized')
  expect((await run("synthwave '84")).text).toBe('Theme: synthwave')
  expect(drawn.slice(-2)).toEqual(['Solarized Dark', "Synthwave '84"])
})

test("the menu opens and a button switches the theme", async ($, on) => {
  const drawn: string[] = []
  mock.store(on)
  on("ui.open", () => ({ value: { isPlaced: true } }))
  on("theme.set", (_$, e) => {
    drawn.push((e.colors as { label: string }).label)
    return { value: { isDrawn: true, requestId: "theme" } }
  })
  const run = await $.command.run({ command: "custom-theme", args: "" } as Parameters<typeof $.command.run>[0])
  expect(run.text).toBe("Theme menu opened.")
  const ui = await $.ui.mount({
    plugin: "custom-themes",
    surface: "desktop",
    component: "Pane",
    requestId: "themes",
    props: { title: "Themes", isFocused: false, bodyColumns: 40, placement: "dock", scroll: { offset: 0, bodyRows: 20 }, view: {} },
  })
  await ui.press({ key: "nord" })
  expect(drawn).toEqual(["Nord"])
  await ui.unmount()
})
