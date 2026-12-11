import { useState } from 'react';

type Link = { url: string; code: string };

export default function Home() {
  const [link, setLink] = useState<Link | null>(null);
  const [log, setLog] = useState('');
  const post = async (path: string, body?: unknown) =>
    (await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined })).json();

  return (
    <main>
      <h1>desk2app + React Router</h1>
      <p>1. Connect your iPhone, 2. send a push that opens the right page, 3. ask for Face ID approval.</p>
      <button onClick={async () => setLink(await post('/api/desk2app/pair'))}>Connect my phone</button>
      {link && <p>Scan or open on your iPhone: <a href={link.url}>{link.url}</a><br />Or enter code <b>{link.code}</b> in the desk2app app.</p>}
      <p>
        <button onClick={async () => setLog(JSON.stringify(await post('/api/orders', { id: 1042, ownerId: 'demo-user', total: '1,250', customer: 'Acme BV' })))}>Send test notification</button>{' '}
        <button onClick={async () => setLog(JSON.stringify(await post('/api/quotes/send', { quoteId: 'Q-2041', ownerId: 'demo-user' })))}>Ask for approval</button>
      </p>
      <pre>{log}</pre>
    </main>
  );
}
