const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const wppconnect = require("wppconnect");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let client;

// Create WhatsApp session
wppconnect
  .create({
    session: 'ghl_gateway',
    headless: true,
    catchQR: (qrCode) => {
      console.log("Scan this QR code in your WhatsApp app:");
      console.log(qrCode);
    },
  })
  .then((whatsappClient) => {
    client = whatsappClient;
    console.log("✅ WhatsApp connected!");
  })
  .catch((error) => console.error("❌ Connection error:", error));

// Simple endpoint for GHL to send messages
app.post("/send", async (req, res) => {
  if (!client) {
    return res.status(500).json({ error: "WhatsApp not connected yet" });
  }

  const { phone, message } = req.body;

  try {
    await client.sendText(`${phone}@c.us`, message);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

app.get("/", (req, res) => {
  res.send("🚀 GHL WhatsApp Gateway is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
