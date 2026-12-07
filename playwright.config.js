import { defineConfig } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';

export default defineConfig({
  testDir: './tests',
  outputDir: path.join(os.tmpdir(), 'elite-beauty-studio-review', 'test-results'),
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4318/Elite-Beauty-Studio/', browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: { command: 'npm start', url: 'http://127.0.0.1:4318/Elite-Beauty-Studio/', reuseExistingServer: true }
});
