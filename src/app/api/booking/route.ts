import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  if (Number(request.headers.get('content-length')) > 16384) return NextResponse.json({error: 'Request is too large.'}, {status: 413});
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({error: 'Invalid origin.'}, {status: 403});
  let payload;
  try {
    const raw = await request.text();
    if (raw.length > 16384) return NextResponse.json({error: 'Request is too large.'}, {status: 413});
    payload = JSON.parse(raw);
  } catch { return NextResponse.json({error: 'Invalid request.'}, {status: 400}); }
  if (!payload || typeof payload !== 'object') return NextResponse.json({error: 'Invalid request.'}, {status: 400});
  const fields = ['name', 'email', 'phone', 'carModel', 'carYear', 'serviceTier', 'preferredDate', 'preferredTime', 'notes'];
  const data = Object.fromEntries(fields.map(key => [key, typeof payload[key] === 'string' ? payload[key].trim() : '']));
  if (fields.filter(key => key !== 'notes').some(key => !data[key] || data[key].length > 250)
    || data.notes.length > 3000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    || !['essential', 'correction', 'ceramic'].includes(data.serviceTier)
    || !/^\d{4}-\d{2}-\d{2}$/.test(data.preferredDate)
    || !/^\d{4}$/.test(data.carYear)) return NextResponse.json({error: 'Please check the booking details.'}, {status: 400});
  const endpoint = process.env.BOOKING_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({error: 'Online requests are not connected yet. Your request has not been sent. Please keep your details and try again later.'}, {status: 503});
  try {
    const response = await fetch(endpoint, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data), signal: AbortSignal.timeout(10000), cache: 'no-store', redirect: 'error'});
    if (!response.ok) throw new Error('Booking delivery failed');
    return NextResponse.json({ok: true});
  } catch { return NextResponse.json({error: 'Your request could not be delivered. Your details are still here; please try again later.'}, {status: 502}); }
}
