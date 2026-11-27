import type { Register, RenderElement } from 'claude-code'

import { makeColors } from './make-colors.js'

// surfaces: darkest to lightest. text: primary, secondary, muted.
function dark(
  label: string,
  [accent, danger, success, warning, pro]: [string, string, string, string, string],
  [s0, s1, s2, s3]: [string, string, string, string],
  [primary, secondary, muted]: [string, string, string],
) {
  return makeColors({
    label,
    only: 'dark',
    roles: { accent, danger, success, warning, pro },
    dark: {
      gray: {
        anchors: {
          'surface-0': s0,
          'surface-1': s1,
          'surface-2': s2,
          'surface-3': s3,
          'text-primary': primary,
          'text-secondary': secondary,
          'text-muted': muted,
        },
      },
    },
  })
}

export const THEMES = {
  midnight: dark(
    'Midnight',
    ['#bd93f9', '#ff5555', '#50fa7b', '#ffb86c', '#ff79c6'],
    ['#11121c', '#171926', '#1e1f2e', '#242638'],
    ['#e6e6f0', '#c3c5da', '#9fa2bd'],
  ),
  tokyo: dark(
    'Tokyo Night',
    ['#7aa2f7', '#f7768e', '#9ece6a', '#e0af68', '#bb9af7'],
    ['#16161e', '#1a1b26', '#1f2335', '#24283b'],
    ['#c0caf5', '#a9b1d6', '#9aa2c8'],
  ),
  dracula: dark(
    'Dracula',
    ['#bd93f9', '#ff5555', '#50fa7b', '#ffb86c', '#ff79c6'],
    ['#21222c', '#282a36', '#2d2f3d', '#313342'],
    ['#f8f8f2', '#d9d9e3', '#b6b9d0'],
  ),
  nord: dark(
    'Nord',
    ['#88c0d0', '#bf616a', '#a3be8c', '#ebcb8b', '#b48ead'],
    ['#242933', '#2a303c', '#2e3440', '#333a47'],
    ['#eceff4', '#d8dee9', '#b8c0d0'],
  ),
  gruvbox: dark(
    'Gruvbox Dark',
    ['#fe8019', '#fb4934', '#b8bb26', '#fabd2f', '#d3869b'],
    ['#1d2021', '#242424', '#282828', '#32302f'],
    ['#fbf1c7', '#ebdbb2', '#bdae93'],
  ),
  everforest: dark(
    'Everforest',
    ['#a7c080', '#e67e80', '#83c092', '#dbbc7f', '#d699b6'],
    ['#232a2e', '#282f34', '#2d353b', '#323b40'],
    ['#e4dcc4', '#d3c6aa', '#b3bcab'],
  ),
  oled: dark(
    'OLED Black',
    ['#00e5ff', '#ff4d6d', '#39ff88', '#ffd23f', '#d28bff'],
    ['#000000', '#0a0a0a', '#111111', '#181818'],
    ['#ffffff', '#d6d6d6', '#a8a8a8'],
  ),
  crimson: dark(
    'Crimson',
    ['#e5485d', '#ff7a59', '#6fcf97', '#f2b155', '#d98cc4'],
    ['#12090b', '#190d10', '#211215', '#2a171b'],
    ['#f2e4e6', '#d9c3c7', '#b89ea3'],
  ),
  solarized: dark(
    'Solarized Dark',
    ['#2aa198', '#dc322f', '#859900', '#b58900', '#6c71c4'],
    ['#00212b', '#002b36', '#05313c', '#073642'],
    ['#eee8d5', '#c5cdc6', '#9eadad'],
  ),
  synthwave: dark(
    "Synthwave '84",
    ['#ff7edb', '#fe4450', '#72f1b8', '#fede5d', '#36f9f6'],
    ['#1a1429', '#211a31', '#262335', '#2d2640'],
    ['#ffffff', '#e0d7f0', '#b6a8d0'],
  ),
}

const USAGE = `Use /custom-theme ${Object.keys(THEMES).join(' | ')} | off`

const isTheme = (name: unknown): name is keyof typeof THEMES =>
  typeof name === 'string' && Object.hasOwn(THEMES, name)

export const register: Register = on => {
  on("ui.render", { component: "Pane", requestId: "themes" }, ($, e) => {
    const { Box, Button } = $.ui.resolve(e)
    const pick = (key: string, label: string) =>
      h(Button, {
        key,
        label,
        onPress: async () => {
          if (isTheme(key)) await $.theme.set({ colors: THEMES[key].theme })
          else await $.theme.clear()
          await $.store.set("theme", key)
        },
      })

    return h(
      Box,
      { flexDirection: "column", gap: 1 },
      ...Object.entries(THEMES).map(([key, t]) => pick(key, (t.theme as { label: string }).label)),
      pick("off", "Off (app default)"),
    ) as RenderElement
  })

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'custom-theme',
      description: 'Switch the desktop app theme',
      argumentHint: `[${Object.keys(THEMES).join('|')}|off]`,
    })

    const saved = (await $.store.get('theme')) ?? 'midnight'

    if (isTheme(saved)) {
      const set = await $.theme.set({ colors: THEMES[saved].theme })

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'custom-theme' }, async ($, e) => {
    // First word only, so "tokyo night" and "tokyo-night" work.
    const name = e.args.trim().toLowerCase().split(/[\s-]+/)[0]

    if (name === "") {
      await $.ui.open({ id: "themes", title: "Themes" })

      return { text: "Theme menu opened." }
    }

    if (name === 'off') {
      await $.theme.clear()
      await $.store.set('theme', name)

      return { text: 'Theme off.' }
    }

    if (!isTheme(name)) {
      return { text: USAGE }
    }

    const set = await $.theme.set({ colors: THEMES[name].theme })
    await $.store.set('theme', name)

    return { text: set.isDrawn ? `Theme: ${name}` : `Saved ${name}, not drawn: ${set.reason}` }
  })
}
