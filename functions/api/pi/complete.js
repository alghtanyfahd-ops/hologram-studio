export async function onRequestPost(context) {
  try {
    const { paymentId, txid } = await context.request.json();
    if (!paymentId || !txid) {
      return new Response(JSON.stringify({ error: "paymentId and txid are required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const apiKey = context.env.PI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Missing PI_API_KEY" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const piRes = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
      method: "POST",
      headers: {
        "Authorization": `Key ${apiKey}`,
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
