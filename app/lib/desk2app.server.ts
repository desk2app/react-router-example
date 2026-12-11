import { Desk2App } from '@desk2app/sdk';

// The .server.ts suffix keeps this file (and the key) out of the browser bundle.
// Reads DESK2APP_API_KEY from process.env.
export const desk2app = () => new Desk2App();
