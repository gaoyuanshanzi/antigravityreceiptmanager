// Fixed admin credentials - single admin system
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = '123jesus';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return Response.json({ success: true, message: 'Login successful' });
    } else {
      return Response.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
