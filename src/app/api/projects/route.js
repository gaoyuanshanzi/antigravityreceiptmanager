import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query(
      'SELECT id, name, created_at FROM projects ORDER BY created_at DESC'
    );
    return Response.json({ success: true, projects: result.rows });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name } = await request.json();
    if (!name || !name.trim()) {
      return Response.json({ success: false, message: 'Project name is required' }, { status: 400 });
    }
    const result = await query(
      'INSERT INTO projects (name) VALUES ($1) RETURNING id, name, created_at',
      [name.trim()]
    );
    return Response.json({ success: true, project: result.rows[0] });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();
    await query('DELETE FROM projects WHERE id = $1', [id]);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
