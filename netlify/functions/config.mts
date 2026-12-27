// Gives the page the public connection details of the band's Supabase project.
// Access is enforced by row level security in the database, not by hiding this key.
const SUPABASE_URL = "https://nyqmtbvceolgjkdofxlb.supabase.co";

export default async () => {
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!key || !key.startsWith("sb_publishable_")) {
    return Response.json({ error: "SUPABASE_PUBLISHABLE_KEY is missing or is not a publishable key" }, { status: 503 });
  }
  return Response.json({ url: SUPABASE_URL, key }, { headers: { "cache-control": "no-store" } });
};

export const config = { path: "/api/config" };
