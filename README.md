# Custom Claude Code Themes

Ten dark themes for Claude Code in the Claude desktop app, switched with one command.

## Install

**Desktop app**

1. In a Code session, click **+** next to the prompt box, then **Plugins**.
2. Choose **Add marketplace** and enter `khan-shayan9/custom-claude-code-themes`.
3. Choose **Add plugin** and add **custom-themes**.
4. Start a new session.

**Terminal** (installs the same plugin; start a new desktop session afterwards)

```
claude plugin install custom-themes --marketplace khan-shayan9/custom-claude-code-themes
```

## Use

Type `/custom-theme` to open a menu of themes, or add a theme name to switch directly. Midnight is applied on first use, and your last choice is remembered.

| Command | Theme | Look |
|---|---|---|
| `/custom-theme midnight` | Midnight | Navy with a purple accent |
| `/custom-theme tokyo` | Tokyo Night | Deep blue with soft blue and violet |
| `/custom-theme dracula` | Dracula | Purple-gray with bright accents |
| `/custom-theme nord` | Nord | Cool slate with icy blue |
| `/custom-theme gruvbox` | Gruvbox Dark | Warm brown-gray with orange |
| `/custom-theme everforest` | Everforest | Forest gray-green with sage |
| `/custom-theme oled` | OLED Black | Pure black with cyan |
| `/custom-theme crimson` | Crimson | Near-black with red |
| `/custom-theme solarized` | Solarized Dark | Teal-blue with muted accents |
| `/custom-theme synthwave` | Synthwave '84 | Dark purple with neon pink and cyan |

`/custom-theme off` returns to the app's normal look.

## Good to know

- The themes change Claude Code sessions only. The Chat tab and the terminal are not restyled.
- All themes are dark.
- Built and tested with Claude Code 2.1.331. Your version needs to support plugin hook modules.

## Remove

Run `/custom-theme off`, then uninstall **custom-themes** from the Plugins menu.

## Add your own theme

Add an entry to `THEMES` in `hooks/register.ts`: a label, five accent colors (accent, danger, success, warning, pro), four background colors from darkest to lightest, and three text colors.

## Credits

Several palettes are adaptations of the color schemes they are named after, which belong to their respective authors. The `make-colors` helper files in `hooks/` come with Claude Code.

## License

[MIT](LICENSE). The license does not cover `hooks/make-colors.js` and `hooks/make-colors.d.ts`, which come with Claude Code and remain under their owner's terms.
