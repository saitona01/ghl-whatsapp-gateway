// server.js
const sessionId = body.sessionId || body.SessionId || body.account || body.AccountSid || body.provider || 'default';


if (!to || !message) {
return res.status(400).json({ ok: false, error: 'to and message required' });
}


await db.read();
const session = db.data.sessions[sessionId];
if (!session || !clients[sessionId]) {
return res.status(400).json({ ok: false, error: 'session not connected or unknown. create session and scan qr.' });
}


const client = clients[sessionId];
try {
const phone = normalizePhone(to);
// wppconnect's sendText accepts numbers without @c.us in many cases
await client.sendText(phone, message);
console.log(`[${sessionId}] sent to ${phone}: ${message}`);
return res.json({ ok: true });
} catch (err) {
console.error('send error', err);
return res.status(500).json({ ok: false, error: String(err) });
}
});


// Internal: handle inbound WhatsApp messages (forward to GHL inbound if configured)
async function handleInboundMessage(sessionId, message) {
const payload = {
sessionId,
from: message.from || message.sender || null,
body: message.body || message.text || message.caption || '',
message
};


if (GHL_INBOUND_URL) {
try {
await axios.post(GHL_INBOUND_URL, payload, {
headers: {
'Content-Type': 'application/json',
'Authorization': GHL_INBOUND_API_KEY ? `Bearer ${GHL_INBOUND_API_KEY}` : ''
}
});
console.log(`[${sessionId}] forwarded inbound to GHL`);
} catch (err) {
console.error('failed forward to GHL', err?.response?.data || err.message);
}
} else {
console.log(`[${sessionId}] inbound (no GHL_INBOUND_URL set):`, payload);
}
}


// Serve a basic info endpoint
app.get('/info', (req, res) => {
res.json({ ok: true, sessionsCount: Object.keys(db.data.sessions || {}).length });
});


app.listen(PORT, () => {
console.log('Server running on port', PORT);
});