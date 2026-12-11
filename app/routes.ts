import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('api/desk2app/pair', 'routes/api.desk2app.pair.ts'),
  route('api/orders', 'routes/api.orders.ts'),
  route('api/quotes/send', 'routes/api.quotes.send.ts'),
  route('api/desk2app/webhook', 'routes/api.desk2app.webhook.ts'),
] satisfies RouteConfig;
