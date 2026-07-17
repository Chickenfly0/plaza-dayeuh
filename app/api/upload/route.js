import { supabase, SUPABASE_BUCKET } from '../../lib/supabase';

export async function POST(request) {
  try {
    if (!supabase) {
      return Response.json({ ok: false, error: 'Supabase config missing' }, { status: 500 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const folder = formData.get('folder') || 'uploads';

    if (!file || typeof file === 'string') {
      return Response.json({ ok: false, error: 'File is required' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${folder}/${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from(SUPABASE_BUCKET)
      .upload(filename, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return Response.json({ ok: false, error: uploadError.message }, { status: 400 });
    }

    const { data } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(filename);

    return Response.json({ ok: true, url: data.publicUrl, path: filename });
  } catch (error) {
    return Response.json({ ok: false, error: error.message || 'Upload failed' }, { status: 500 });
  }
}
