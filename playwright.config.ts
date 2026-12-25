export default {
  testMatch: "**/*.spec.ts",
  use: {
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    },
    baseURL: "http://localhost:4173/agri-ecosystem/",
  },
};
