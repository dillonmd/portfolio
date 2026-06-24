// Vite's configuration file.
// We only need one thing here: enable the official React plugin,
// which lets Vite understand JSX (the HTML-looking syntax inside .jsx files)
// and gives us instant refresh in the browser while editing.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
