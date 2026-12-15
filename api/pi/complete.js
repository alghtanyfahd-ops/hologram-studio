export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const paymentId = body.paymentId || body.payment_id || body.id;
    const txid = body.txid || body.txId || body.transaction_id;

    if (!paymentId || !txid) {
      return res.status(400).json({ error: "paymentId and txid are required" });
    }

    const apiKey = (process.env.PI_API_KEY || process.env.PI_NETWORK_API_KEY || "").trim();
    if (!apiKey) {
      return res.status(500).json({ error: "Missing PI_API_KEY" });
    }

    const piRes = await fetch(`https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/complete`, {
      method: "POST",
      headers: {
        Authorization: `Key ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ txid }),
    });

    const rawText = await piRes.text();
    console.log("PI COMPLETE STATUS:", piRes.status, "BODY:", rawText);

    res.status(piRes.status).setHeader("Content-Type", "application/json");
    return res.send(rawText);
  } catch (err) {
    console.error("COMPLETE EXCEPTION:", err);
    return res.status(500).json({ error: err.message || "Complete failed" });
  }
}
