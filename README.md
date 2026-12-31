# Sterling & Cole

[Live website](https://carinasylvester.github.io/sterling-cole/)

A fictional New York legal practice created for a frontend portfolio. All people, office information, professional histories and editorial examples are fictional. No legal services are offered.

## Development

Use Node 22.12 or newer on the Node 22 line and npm. From the directory containing package.json, run `npm ci` and then `npm run dev`. Open the URL printed by Vite. No secrets, database or API services are needed.

## Production

Run `npm run build` for strict TypeScript checks and an optimized build in dist. Run `npm run preview` to serve that build locally. Serve over HTTP, since module scripts are subject to browser security restrictions on file URLs.

## Publish with GitHub Pages

1. Create a GitHub repository such as sterling-cole. Place the contents of this project at the repository root, including .github/workflows/pages.yml.
2. In Settings → Pages select GitHub Actions as the source.
3. Push to main or manually run the Deploy Sterling and Cole workflow. The deployment job reports the public URL. Allow Pages deployments from main in the github-pages environment if branch protections are enabled.

The workflow installs from package-lock.json, builds, sets the absolute social image URL using the configured Pages address and deploys dist. Relative assets and hash routes work under a repository prefix without server rewrites. For a different static host, publish dist and set the Open Graph image to its public absolute URL. Social crawlers see one shared preview across hash routes.

## Content and interaction

Edit src/data.ts for practices, people and insights. Relationships and portrait filenames use zero-based positions, so update references when reordering records. The application and inline SVG wordmark live in src/main.tsx. CSS handles typography, transitions, responsive grids and reduced motion. The inquiry uses browser validation and local React state. It has no delivery or storage integration. Use synthetic data only.

## Assets

Original fictional architecture and portraits generated with OpenAI image generation for this project, cropped and encoded locally as WebP. The social image is a JPEG crop of the boardroom. Original S&C monogram in public/mark.svg. Newsreader and Instrument Sans are bundled by Fontsource under the SIL Open Font License. License copies are included in public. No third-party requests are needed at runtime.
