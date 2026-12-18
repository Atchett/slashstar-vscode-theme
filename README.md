# SlashStar Theme

A dark and a light theme for VS Code from [Slash Star](https://slashstar.store), the t-shirt shop for developers.

Your code looks exactly as it does in VS Code's default **Dark Modern** and **Light Modern** themes. Same syntax colours, nothing to relearn. Around it you get the Slash Star look: a green status bar, green tab and focus highlights, and near-black (dark) or off-white (light) panels.

## Themes

**SlashStar Dark**: near-black panels, green accents, Dark Modern syntax colours

![SlashStar Dark](screenshots/slashstar-dark.png)

**SlashStar Light**: off-white panels, green accents, Light Modern syntax colours

![SlashStar Light](screenshots/slashstar-light.png)

## Install

1. Open the Extensions view (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **SlashStar Theme** and click **Install**.
3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Preferences: Color Theme** and pick **SlashStar Dark** or **SlashStar Light**.

### Follow your system's dark and light mode

Add this to your `settings.json`:

```json
"window.autoDetectColorScheme": true,
"workbench.preferredDarkColorTheme": "SlashStar Dark",
"workbench.preferredLightColorTheme": "SlashStar Light"
```

### Font

The shop uses [JetBrains Mono](https://www.jetbrains.com/lp/mono/). To match:

```json
"editor.fontFamily": "'JetBrains Mono', monospace"
```

## Credits

Syntax and base colours come from VS Code's built-in themes by Microsoft (MIT). Clean code, clean colours.

## License

MIT
