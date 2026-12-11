import type { ActionFunctionArgs } from 'react-router';
import { verifyWebhook } from '@desk2app/sdk';

export async function action({ request }: ActionFunctionArgs) {
  const raw = await request.text(); // the raw body, not request.json()
  try {
    const event = await verifyWebhook(raw, request.headers.get('desk2app-signature'), process.env.DESK2APP_WEBHOOK_SECRET!);
    if (event.type === 'approval.decided' && event.data.decision === 'approve') {
      // look up the quote by event.data.approvalId and send it
      console.log('approved', event.data.approvalId);
    }
    return new Response('ok');
  } catch {
    return new Response('Invalid signature', { status: 400 });
  }
}
