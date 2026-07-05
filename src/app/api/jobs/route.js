export async function GET() {
  try {
    const res = await fetch(process.env.GOOGLE_SHEET_URL, { redirect: 'follow', next: { revalidate: 300 } });
    const data = await res.json();
    return Response.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    });
  } catch (e) {
    return Response.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}
