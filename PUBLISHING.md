# Publishing the SlashStar Theme

Everything here is run from this folder. You only need Node.js.

## Try it locally first

```sh
npm run package                       # builds the themes and makes slashstar-theme-1.0.0.vsix
code --install-extension slashstar-theme-1.0.0.vsix
```

Then pick **SlashStar Dark** or **SlashStar Light** under *Preferences: Color Theme*.
(Or in VS Code: Extensions view, `...` menu, *Install from VSIX...*.)

To change a colour, edit `build/build.mjs`, then run `npm run package` again.
Never edit `themes/*.json` by hand: the build overwrites them.

## 1. VS Code Marketplace (one-off setup)

1. Sign in at https://dev.azure.com with a Microsoft account and create an organisation if asked.
2. Create a Personal Access Token: User settings (top right) > *Personal access tokens* > *New Token*.
   - Organization: **All accessible organizations**
   - Scopes: *Custom defined* > **Marketplace** > tick **Manage**
   - Copy the token somewhere safe.
3. Create the publisher at https://marketplace.visualstudio.com/manage/createpublisher
   - Use the ID **slashstar** (it must match `"publisher"` in `package.json`; if that ID is taken, use another and update `package.json`).
4. Log in from the terminal: `npx @vscode/vsce login slashstar` and paste the token.

### Publish

```sh
npm run package
npm run publish:vscode
```

It shows up at https://marketplace.visualstudio.com/items?itemName=slashstar.slashstar-theme within a few minutes.

## 2. Open VSX (for VSCodium, Cursor, Windsurf, Gitpod and others)

1. Sign in at https://open-vsx.org with GitHub.
2. Settings > link an Eclipse account and sign the Publisher Agreement (it asks you on first login).
3. Settings > *Access Tokens* > generate one. Copy it.
4. Create the namespace once: `npx ovsx create-namespace slashstar -p <token>`

### Publish

```sh
npm run package
npx ovsx publish slashstar-theme-1.0.0.vsix -p <token>
```

(Or set `OVSX_PAT=<token>` in your shell and run `npm run publish:openvsx`.)

## Releasing an update

1. Change what you need and bump `"version"` in `package.json` (e.g. 1.0.1).
2. Add a line to `CHANGELOG.md`.
3. `npm run package`, then publish to both stores as above.

## Once it's on GitHub

Add a `"repository"` field to `package.json`, e.g.

```json
"repository": { "type": "git", "url": "https://github.com/<you>/slashstar-vscode-theme" }
```

Then you can add screenshots to the README with relative paths (the Marketplace resolves them through the repository), and the `--allow-missing-repository` flags in `package.json` can go.
