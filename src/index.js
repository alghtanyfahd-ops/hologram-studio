export default {
async fetch(request, env) {
const url = new URL(request.url);
if (request.method === "POST" && url.pathname === "/api/pi/approve") {
try {
const body = await request.json();
const paymentId = body.paymentId || body.payment_id || body.id;
if (!paymentId) {
return new Response(JSON.stringify({ error: "paymentId is required" }), {
status: 400,
headers: { "Content-Type": "application/json" }
});
}
const apiKey = (env.PI_API_KEY || env.PI_NETWORK_API_KEY || "").trim();
if (!apiKey) {
return new Response(JSON.stringify({ error: "Missing PI_API_KEY" }), {
status: 500,
headers: { "Content-Type": "application/json" }
});
}
const piRes = await fetch("https://api.minepi.com/v2/payments/" + paymentId + "/approve", {
method: "POST",
headers: {
"Authorization": "Key " + apiKey,
"Content-Type": "application/json"
}
});
const rawText = await piRes.text();
console.log("PI APPROVE STATUS:", piRes.status, "BODY:", rawText);
return new Response(rawText, {
status: piRes.status,
headers: { "Content-Type": "application/json" }
});
} catch (err) {
console.error("APPROVE EXCEPTION:", err);
return new Response(JSON.stringify({ error: err.message || "Approve failed" }), {
status: 500,
headers: { "Content-Type": "application/json" }
});
}
}
if (request.method === "POST" && url.pathname === "/api/pi/complete") {
try {
const body = await request.json();
const paymentId = body.paymentId || body.payment_id || body.id;
const txid = body.txid || body.txId || body.transaction_id;
if (!paymentId || !txid) {
return new Response(JSON.stringify({ error: "paymentId and txid are required" }), {
status: 400,
headers: { "Content-Type": "application/json" }
});
}
const apiKey = (env.PI_API_KEY || env.PI_NETWORK_API_KEY || "").trim();
if (!apiKey) {
return new Response(JSON.stringify({ error: "Missing PI_API_KEY" }), {
status: 500,
headers: { "Content-Type": "application/json" }
});
}
const piRes = await fetch("https://api.minepi.com/v2/payments/" + paymentId + "/complete", {
method: "POST",
headers: {
"Authorization": "Key " + apiKey,
"Content-Type": "application/json"
},
body: JSON.stringify({ txid })
});
const rawText = await piRes.text();
console.log("PI COMPLETE STATUS:", piRes.status, "BODY:", rawText);
return new Response(rawText, {
status: piRes.status,
headers: { "Content-Type": "application/json" }
});
} catch (err) {
console.error("COMPLETE EXCEPTION:", err);
return new Response(JSON.stringify({ error: err.message || "Complete failed" }), {
status: 500,
headers: { "Content-Type": "application/json" }
});
}
}
return env.ASSETS.fetch(request);
}
};
