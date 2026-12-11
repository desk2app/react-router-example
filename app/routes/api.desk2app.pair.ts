import type { ActionFunctionArgs } from 'react-router';
import { desk2app } from '../lib/desk2app.server';
import { getCurrentUser } from '../lib/auth.server'; // your own auth

export async function action({ request }: ActionFunctionArgs) {
  const user = await getCurrentUser(request);
  if (!user) return new Response('Unauthorized', { status: 401 });

  const link = await desk2app().pairing.create({ userId: user.id, displayName: user.name });
  return Response.json(link); // { url, code, expiresAt }
}
