```md
# GHL WhatsApp Gateway — Quickstart


## Goal
Make GHL send WhatsApp messages when workflows use "Send SMS" by registering this app as a Custom SMS Provider.


## Quick install (local dev)
1. `git clone` or create files from this repo.
2. `npm install` (requires Node.js >= 16/18)
3. `npm start`
4. Visit `http://localhost:3000` — create a session id like `client_acme`.
5. Click the QR page and scan from WhatsApp (Linked devices → Link a device).
6. In GHL, configure a custom SMS provider pointing to `https://<your-host>/provider` (see GHL instructions below). When a workflow sends SMS, it will POST to `/provider` and this server will forward it via WhatsApp.


## Deploy to Render (example)
1. Create GitHub repo and push.
2. Sign up to Render.com → New Web Service → connect repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Set environment variables (optional): `GHL_INBOUND_URL`, `GHL_INBOUND_API_KEY`, `PROVIDER_SECRET`.
6. Deploy. Use the Render URL as your provider endpoint.


## GHL provider configuration (general)
- Name: WhatsAppGateway
- Endpoint: `POST https://<your-host>/provider`
- Map To -> To, Body -> Body.
- If provider allows custom headers, set `x-provider-secret` to match `PROVIDER_SECRET`.


## Notes
- This uses WPPConnect (WhatsApp Web). It's not Meta's official Cloud API.
- For production, use a reliable host (small paid instance), persist session files, and secure the provider endpoint.
```