export function GET() {
  return new Response("google-site-verification: google70e9ba9b2ea3ddff.html", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
