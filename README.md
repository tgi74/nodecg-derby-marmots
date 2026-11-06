# nodecg-derby-marmots

NodeCG bundle for Roller Derby graphics used by The Cannibal Marmots for streaming!

This project structure is based on [zoton2's nodecg-vue-ts-template](https://github.com/zoton2/nodecg-vue-ts-template/).


## Technical Details

- Tested with Node.js v22.11.0 and above (as of writing, latest LTS properly tested and supported with NodeCG).
- Extension uses TypeScript.
- Browser uses Vue.js (v3), with TypeScript for the scripting.
  - Includes the [nodecg-vue-composable](https://github.com/Dan-Shields/nodecg-vue-composable) helper composable to help with using replicants; I advise you check it's README for more information.
  - Dashboard also includes Quasar, for easy styling of UI.
    - If you wish to configure Quasar differently, check [the quasar vite-plugin documentation](https://quasar.dev/start/vite-plugin#using-quasar).
  - Builds using Vite, using the [vite-plugin-nodecg](https://github.com/nodecg/vite-plugin-nodecg) plugin.
    - The bundle also overrides `vite` to v6 (dependency asks for v5) as it is tested working.
- ESLint is included for extension/browser/typings.
  - Extends some other recommended configurations.
- I personally use Zed (zeditor). it works out of the box.
  - (You can use Visual Studio Code with some appropriate extensions so have made sure it works well in that editor)
    - Includes a `.vscode/extensions.json` that will suggest you appropriate extensions.
    - Includes a `.vscode/settings.json` that has some settings that you may find useful.

## Limitations

- Don't use any JSON schema specs higher than `draft-07` due to Visual Studio Code not supporting them correctly; see [this issue](https://github.com/microsoft/vscode/issues/98724).

## Nix

You can easily get a working dev environment by running `nix develop` with flakes enabled.

You can the run your usual dev set-up from there; for example:
- `zeditor .`
- `npm run start`
- `npm run watch`

## Package Commands

- `autofix`: Automatically fix any possible linting errors using ESLint.
- `prebuild`: Clean up all built/watched files; will automatically run before `build` if called.
- `build`: Build written code for use in production.
- `clean`: Clean up all built/watched files.
- `lint`: Finds any possible linting errors using ESLint, but does not fix them.
- `schema-types`: Create TypeScript typings for schemas/`Configschema.json` using `nodecg` CLI.
- `start`: Start NodeCG.
- `watch`: Build code and watch for changes, for use in development.
