import { query } from '@/lib/db';

// GET /api/receipts/image?id=xxx -> returns image data for one receipt
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return Response.json({ success: false, message: 'id is required' }, { status: 400 });
    }
    const result = await query(
      'SELECT id, image_data FROM receipts WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return Response.json({ success: false, message: 'Receipt not found' }, { status: 404 });
    }
    return Response.json({ success: true, imageData: result.rows[0].image_data });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
