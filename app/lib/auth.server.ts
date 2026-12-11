// Replace with your own auth (remix-auth, Better Auth, a session cookie...).
// desk2app only needs a stable id for the logged-in user.
export async function getCurrentUser(_request: Request): Promise<{ id: string; name: string } | null> {
  return { id: 'demo-user', name: 'Demo user' };
}
