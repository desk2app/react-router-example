import { Links, Meta, Outlet, Scripts } from 'react-router';

export default function App() {
  return (
    <html lang="en">
      <head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><Meta /><Links /></head>
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 560, margin: '40px auto', padding: '0 16px' }}>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
