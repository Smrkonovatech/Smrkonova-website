import { NextResponse } from 'next/server';

export async function POST(req) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const data = await req.json();
    const name = data.name || 'Unknown';
    const email = data.email || 'Unknown';
    const phone = data.phone || 'Not provided';
    const message = data.message || '';
    const origin = req.headers.get('origin') || 'https://smrkonova-website.vercel.app';

    const res = await fetch('https://formsubmit.co/ajax/marketing@smrkonova.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': origin,
        'Referer': `${origin}/`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        _subject: `New Lead: ${name} (Website Contact)`,
        _template: 'table',
        _captcha: 'false',
        'Full Name': name,
        'Email': email,
        'Phone Number': phone,
        'Message': message,
      }),
    });

    const result = await res.json().catch(() => ({}));
    const isSuccess = res.ok && result.success !== 'false' && result.success !== false;

    if (!isSuccess) {
      return NextResponse.json(
        { success: false, error: result.message || 'Mail service rejected the request', details: result },
        { status: res.ok ? 502 : res.status }
      );
    }

    return NextResponse.json({ success: true, details: result }, { status: 200 });
  } catch (error) {
    const isTimeout = error?.name === 'AbortError';
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, error: isTimeout ? 'Mail service timed out' : 'Internal Server Error' },
      { status: isTimeout ? 504 : 500 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
