# Dux Labs documentation

Source for [duxlabs.dev](https://duxlabs.dev).

Found a typo? The URL usually tells you where to fix it. For instance, [installing Dux Files](https://duxlabs.dev/docs/dfiles/installation) lives in [docs/dfiles/installation.mdx](docs/dfiles/installation.mdx).

The [release posts](blog), [site components](src) and [screenshots](static/img) live here too.

## Install

### Dependencies

Use Node.js 20 or newer and npm. From the root of the repo, run

```sh
npm ci
```

## Usage

```sh
npm start
```

Open the address Docusaurus prints. Save an MDX file and the page reloads. Edit [docs](docs) for the current docs. The copies in [versioned_docs](versioned_docs) are for older releases.

Before opening a PR, check the production build.

```sh
npm run build
npm run serve
```

## Contributing

Ask about the site in [Issues](https://github.com/duxlabs-dev/dux-docs/issues). For an app bug, use the app’s repo. PRs are welcome, including small fixes. Link to the page you changed and include a screenshot if the layout changed.

## License

MIT · Copyright © 2027 Dux Labs. See the [site footer](docusaurus.config.ts).
