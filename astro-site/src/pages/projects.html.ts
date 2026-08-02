export const GET = () =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=/#selected-projects"><title>Projects moved</title></head><body><p>Projects moved to the <a href="/#selected-projects">home page</a>.</p><script>window.location.replace('/#selected-projects')</script></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
