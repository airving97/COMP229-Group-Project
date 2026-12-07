
import { defineConfig } from "cypress";

export default defineConfig({
  video: true,
  e2e: {
    baseUrl: "http://localhost:5173/COMP229-Group-Project/",
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
