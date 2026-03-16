import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// Update `base` when deploying to GitHub Pages:
// export default defineConfig({
//   base: "/your-repo-name/",
//   plugins: [react()],
// });

export default defineConfig({
  base: "/my-blog/", // The repository name in GitHub
  plugins: [react()],
});

