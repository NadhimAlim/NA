import { NextResponse } from 'next/server';
import { getContent, isAdmin, saveContent, type Content } from '@/lib/content';

export const dynamic = 'force-dynamic';
export async function GET() { return NextResponse.json(await getContent()); }
export async function POST(request: Request) {
  if (!isAdmin(request.headers.get('x-admin-password'))) return NextResponse.json({ error: 'Kata sandi admin salah.' }, { status: 401 });
  return NextResponse.json({ ok: true });
}
export async function PUT(request: Request) {
  if (!isAdmin(request.headers.get('x-admin-password'))) return NextResponse.json({ error: 'Kata sandi admin salah.' }, { status: 401 });
  try {
    const value = await request.json() as Content;
    if (!Array.isArray(value.technologies) || !Array.isArray(value.portfolio) || !Array.isArray(value.plans) || !Array.isArray(value.faq)) throw new Error('Format data tidak sesuai.');
    await saveContent(value);
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: 'Data tidak valid.' }, { status: 400 }); }
}
