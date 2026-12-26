// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from a project subpath on GitHub Pages:
//   https://xevastian.github.io/portfolio/
// `base` must match the repository name so every asset and internal
// link is prefixed correctly. Change it only if you move to a
// user/organisation site or a custom domain.
export default defineConfig({
  site: 'https://xevastian.github.io',
  base: '/portfolio/',
  trailingSlash: 'always',
});
