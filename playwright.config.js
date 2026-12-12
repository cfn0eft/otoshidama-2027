import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir:'./tests',testMatch:'browser.spec.mjs',fullyParallel:false,workers:1,
  timeout:60000,expect:{timeout:15000},reporter:'list',
  use:{channel:process.platform==='win32'?'chrome':undefined,baseURL:'http://127.0.0.1:4173',viewport:{width:390,height:844},reducedMotion:'reduce',trace:'retain-on-failure'},
  webServer:{command:'npm run build && node scripts/serve.mjs',url:'http://127.0.0.1:4173',reuseExistingServer:false}
});
