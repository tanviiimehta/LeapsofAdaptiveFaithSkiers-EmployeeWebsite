// node --env-file=.env app.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const userRoutes = require("./routes/userRoutes");
const shiftsRoutes = require("./routes/shiftsRoutes");

app.use(express.json());

/* ---------------------------------- Mongoose Setup ---------------------------------- */

const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGODB, {})
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB", err));

app.get("/api", (req, res) => {
  res.send("API is running...");
});

// Enable CORS
app.use(cors());

// Serve static files from the React app's build folder
app.use(express.static(path.resolve(__dirname, "..", "frontend", "build")));

// Serving API
app.use("/api/users", userRoutes);
app.use("/api/shifts", shiftsRoutes);

// The catch-all handler: for any request that doesn't match one above, send back React's index.html file.
app.get("*", (req, res) => {
  res.sendFile(
    path.resolve(__dirname, "..", "frontend", "build", "index.html")
  );
});

const PORT = 5001;

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
