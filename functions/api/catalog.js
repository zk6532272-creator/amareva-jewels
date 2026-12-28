export async function onRequestGet() {
  try {
    const upstream = await fetch("https://amareva-jewels-app.zk6532272.workers.dev/api/catalog", {
      headers: { Accept: "application/json" },
      redirect: "manual"
    });
    if (!upstream.ok) throw new Error("Catalogue unavailable");
    const data = await upstream.json();
    return Response.json({ settings: data.settings, products: data.products }, {
      headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
    });
  } catch {
    return Response.json({ error: "Catalogue temporarily unavailable" }, {
      status: 503, headers: { "Cache-Control": "no-store" }
    });
  }
}
