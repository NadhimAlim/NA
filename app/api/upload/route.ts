import { NextResponse } from 'next/server';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { isAdmin } from '@/lib/content';

export const runtime = 'nodejs';
export async function POST(request: Request) {
  if (!isAdmin(request.headers.get('x-admin-password'))) return NextResponse.json({ error: 'Kata sandi admin salah.' }, { status: 401 });
  const data = await request.formData();
  const file = data.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'Pilih gambar terlebih dahulu.' }, { status: 400 });
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'Gunakan JPG, PNG, WebP, atau GIF maksimal 5 MB.' }, { status: 400 });
  const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
  const name = `${randomUUID()}.${extension}`;
  const dir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
