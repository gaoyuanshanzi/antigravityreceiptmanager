import { query } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    const adminUser = process.env.ADMIN_USERNAME || 'admin';
    const adminPass = process.env.ADMIN_PASSWORD || '123jesus';

    if (username === adminUser && password === adminPass) {
      return Response.json({ success: true, message: 'Login successful' });
    } else {
      return Response.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
