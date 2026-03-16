## Blog Dog – Minimal React Blog

A small, static personal blog built with **React** and **Vite**. Posts are written in Markdown and stored in the repository.

### Tech stack

- **React** (frontend only)
- **Vite** as the build tool
- **react-router-dom** for routing
- **react-markdown** for rendering Markdown
- Simple hand-written CSS, focused on clean typography

### Content structure

- Blog posts live under `src/posts`, organized by year:
  - `src/posts/2026/my-first-post.md`
  - `src/posts/2026/learning-react.md`
- Metadata for posts lives in `data/posts.js`:

```js
{
  slug: "my-first-post",
  title: "My First Post",
  author: "Cynthia Cai",
  publishDate: "2026-03-16",
  category: "Tech",
  summary: "Why I started this blog",
  filePath: "src/posts/2026/my-first-post.md"
}
```

### Pages & routes

- `/` – Home page with a short welcome.
- `/blog` – Blog list page:
  - Reads all metadata from `data/posts.js`.
  - Sorts posts by `publishDate` (newest first).
  - Shows title, summary, author, date, and category.
  - Links to each post.
- `/blog/:slug` – Blog post page:
  - Looks up metadata by `slug`.
  - Loads the Markdown file via `import.meta.glob`.
  - Renders Markdown using `react-markdown`.
  - Displays metadata above the post.
- `/about` – About page with fixed content.

### Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

### Build

Create a production build:

```bash
npm run build
```

Preview the built site locally:

```bash
npm run preview
```

### Deploying to GitHub Pages

1. **Create a GitHub repository** and push this project there.
2. In `vite.config.mts`, set the `base` to your repository name:

```ts
// vite.config.mts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  base: "/your-repo-name/",
  plugins: [react()],
});
```

3. Build the site:

```bash
npm run build
```

4. Publish the `dist` folder to the `gh-pages` branch. One simple option is to use the `gh-pages` CLI:

```bash
npm install --save-dev gh-pages
```

Add this script to `package.json`:

```json
"scripts": {
  "deploy": "gh-pages -d dist"
}
```

Then run:

```bash
npm run build
npm run deploy
```

5. In your GitHub repository settings, enable **GitHub Pages** for the `gh-pages` branch.

GitHub Pages will serve your site at `https://<username>.github.io/<your-repo-name>/`.

