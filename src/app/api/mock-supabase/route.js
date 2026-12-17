import { NextResponse } from 'next/server';
import { executeMockQuery } from '@/lib/supabase';

export async function POST(req) {
  try {
    const state = await req.json();
    const result = await executeMockQuery(state);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ data: null, error: { message: err.message } }, { status: 500 });
  }
}
