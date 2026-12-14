export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/pi/approve") {
      try {
        const { paymentId } = await request.json();
        if (!paymentId) {
          return new Response(JSON.stringify({ error: "paymentId is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        }

        if (!env.PI_API_KEY) {
          return new Response(JSON.stringify({ error: "Missing PI_API_KEY" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
          });
        }

        const piRes = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`, {
          method: "POST",
          headers: {
            "Authorization": `Key ${env.PI_API_KEY}`,
            "Content-Type": "application/json"
          }
        });

        const data = await piRes.json();
        return new Response(JSON.stringify(data), {
          status: piRes.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    if (request.method === "POST" && url.pathname === "/api/pi/complete") {
      try {
        const { paymentId, txid } = await request.json();
        if (!paymentId || !txid) {
          return new Response(JSON.stringify({ error: "paymentId and txid are required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        }

        if (!env.PI_API_KEY) {
          return new Response(JSON.stringify({ error: "Missing PI_API_KEY" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
          });
        }

        const piRes = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
          method: "POST",
          headers: {
            "Authorization": `Key ${env.PI_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ txid })
        });

        const data = await piRes.json();
        return new Response(JSON.stringify(data), {
          status: piRes.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
