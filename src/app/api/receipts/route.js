import { query } from '@/lib/db';

export const maxDuration = 30;

export async function PUT(request) {
  try {
    const { id, imageData, amount, currency, exchangeRate, description } = await request.json();
    if (!id) return Response.json({ success: false, message: 'Receipt ID required' }, { status: 400 });
    const result = await query(
      `UPDATE receipts
       SET image_data = $1, amount = $2, currency = $3, exchange_rate = $4, description = $5
       WHERE id = $6
       RETURNING id, project_id, amount, currency, exchange_rate, description, created_at`,
      [imageData, amount, currency, exchangeRate, description || '', id]
    );
    if (result.rows.length === 0) {
      return Response.json({ success: false, message: 'Receipt not found' }, { status: 404 });
    }
    return Response.json({ success: true, receipt: result.rows[0] });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}


export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    if (!projectId) {
      return Response.json({ success: false, message: 'projectId is required' }, { status: 400 });
    }
    const result = await query(
      'SELECT id, project_id, amount, currency, exchange_rate, description, created_at FROM receipts WHERE project_id = $1 ORDER BY created_at ASC',
      [projectId]
    );
    return Response.json({ success: true, receipts: result.rows });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { projectId, imageData, amount, currency, exchangeRate, description } = await request.json();
    if (!projectId || !imageData || !amount || !currency) {
      return Response.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }
    const result = await query(
      'INSERT INTO receipts (project_id, image_data, amount, currency, exchange_rate, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, project_id, amount, currency, exchange_rate, description, created_at',
      [projectId, imageData, parseFloat(amount), currency, parseFloat(exchangeRate) || 1, description || '']
    );
    return Response.json({ success: true, receipt: result.rows[0] });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();
    await query('DELETE FROM receipts WHERE id = $1', [id]);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
