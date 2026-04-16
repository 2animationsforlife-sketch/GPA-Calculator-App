/**
 * GradePath - GPA Calculator & Predictor
 * Express Server
 * 
 * This server serves the GPA calculator web application
 * and provides API endpoints for data management
 */

const express = require("express");
const path = require("path");
const app = express();

// Configuration
const PORT = 3000;
const HOST = "localhost";

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Routes

/**
 * Serve the main application
 */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

/**
 * Serve static files (HTML, CSS, JS)
 */
app.get("/index.html", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/styles.css", (req, res) => {
  res.sendFile(path.join(__dirname, "styles.css"));
});

app.get("/script.js", (req, res) => {
  res.sendFile(path.join(__dirname, "script.js"));
});

/**
 * Data management endpoints
 */

// GET all saved data
app.get("/api/data", (req, res) => {
  res.json({
    status: "success",
    message: "GPA data is stored client-side in LocalStorage",
    note: "Use the application's Data Management section to export/import JSON"
  });
});

/**
 * API Status endpoint
 */
app.get("/api/status", (req, res) => {
  res.json({
    status: "running",
    application: "GradePath - GPA Calculator & Predictor",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    features: [
      "Class Management",
      "GPA Calculation (Weighted & Unweighted)",
      "GPA Prediction",
      "Target GPA Calculator",
      "Performance Suggestions",
      "What-If Simulator",
      "Data Persistence (LocalStorage & JSON)",
      "GPA Trend Visualization",
      "Scholarship Eligibility Checker",
      "Honor Roll Predictor",
      "Semester Comparison Tool"
    ]
  });
});

/**
 * 404 Not Found handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: "404 - Not Found",
    message: `The requested path '${req.path}' does not exist`,
    availableEndpoints: [
      "GET  /",
      "GET  /api/status",
      "GET  /api/data",
      "GET  /index.html",
      "GET  /styles.css",
      "GET  /script.js"
    ]
  });
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message
  });
});

// Start server
app.listen(PORT, HOST, () => {
  const timestamp = new Date().toLocaleString();
  console.log("\n" + "=".repeat(60));
  console.log("🚀 GradePath Server Started");
  console.log("=".repeat(60));
  console.log(`📊 Application: GPA Calculator & Predictor`);
  console.log(`🌐 Server: http://${HOST}:${PORT}`);
  console.log(`⏰ Started at: ${timestamp}`);
  console.log(`📁 Serving files from: ${__dirname}`);
  console.log("=".repeat(60));
  console.log("\n✅ Open your browser and navigate to:");
  console.log(`   http://localhost:${PORT}`);
  console.log("\n📝 Press Ctrl+C to stop the server\n");
});

// Handle graceful shutdown
process.on("SIGINT", () => {
  const timestamp = new Date().toLocaleString();
  console.log(`\n\n⛔ Server stopped at ${timestamp}`);
  process.exit(0);
});

module.exports = app;
