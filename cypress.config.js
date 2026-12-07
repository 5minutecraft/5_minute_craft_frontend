import { defineConfig } from 'cypress';

// End-to-end UI tests. Needs the frontend (npm run dev) and the backend running.
//   npm run cy:open   -> interactive runner (for the lab demo)
//   npm run cy:run    -> headless run in the terminal
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: false,
    video: false,
  },
});
