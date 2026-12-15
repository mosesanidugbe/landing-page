import {defineConfig} from "@playwright/test";
const external=process.env.BASE_URL;
const executablePath=process.env.CHROMIUM_PATH;
export default defineConfig({
  testDir:"./tests",testMatch:"**/*.spec.ts",fullyParallel:true,workers:3,
  use:{baseURL:external||"http://localhost:3210",browserName:"chromium",launchOptions:executablePath?{executablePath}:undefined,trace:"retain-on-failure"},
  webServer:external?undefined:{command:"npm run start -- --port 3210",url:"http://localhost:3210",reuseExistingServer:!process.env.CI,timeout:30000},
});
