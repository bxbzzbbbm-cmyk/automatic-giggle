const express = require("express");

const app = express();
const PORT = process.env.PORT || 5900;

app.use(express.json());

const countries = [
  { country: "United States", server: "us1", ip: "104.21.10.1" },
  { country: "Germany", server: "de1", ip: "91.107.12.10" },
  { country: "United Kingdom", server: "uk1", ip: "51.89.22.15" },
  { country: "France", server: "fr1", ip: "54.36.11.20" },
  { country: "Canada", server: "ca1", ip: "149.56.100.5" },
  { country: "Singapore", server: "sg1", ip: "128.199.70.8" },
  { country: "Japan", server: "jp1", ip: "139.162.65.9" },
  { country: "India", server: "in1", ip: "65.21.33.12" }
];

let vpn = {
  connected: false,
  country: null,
  server: null,
  vpnIp: null,
  connectedAt: null
};

app.get("/api/vpn", (req, res) => {
  res.json({
    success: true,
    message: "VPN API Server Running",
    endpoints: {
      list: "/api/vpn/list",
      connect: "/api/vpn/connect",
      disconnect: "/api/vpn/disconnect",
      status: "/api/vpn/status",
      ip: "/api/vpn/ip"
    }
  });
});

app.get("/api/vpn/list", (req, res) => {
  res.json({
    success: true,
    countries
  });
});

app.post("/api/vpn/connect", (req, res) => {
  const { country } = req.body;

  const found = countries.find(
    c => c.country.toLowerCase() === String(country || "").toLowerCase()
  );

  if (!found) {
    return res.status(404).json({
      success: false,
      message: "Country not found"
    });
  }

  vpn = {
    connected: true,
    country: found.country,
    server: found.server,
    vpnIp: found.ip,
    connectedAt: new Date().toISOString()
  };

  res.json({
    success: true,
    message: "VPN connected",
    data: vpn
  });
});

app.post("/api/vpn/disconnect", (req, res) => {
  vpn = {
    connected: false,
    country: null,
    server: null,
    vpnIp: null,
    connectedAt: null
  };

  res.json({
    success: true,
    message: "VPN disconnected"
  });
});

app.get("/api/vpn/status", (req, res) => {
  res.json({
    success: true,
    data: vpn
  });
});

app.get("/api/vpn/ip", (req, res) => {
  if (!vpn.connected) {
    return res.status(400).json({
      success: false,
      message: "VPN not connected"
    });
  }

  res.json({
    success: true,
    vpnIp: vpn.vpnIp,
    country: vpn.country,
    server: vpn.server
  });
});

app.listen(PORT, () => {
  console.log(`VPN API Server running on http://127.0.0.1:${PORT}`);
});
