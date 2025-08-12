const express = require('express');
const axios = require('axios');
const router = express.Router();

router.post('/predict', async (req, res) => {
  const { username, bio, followers } = req.body;

  try {
    console.log("📡 Sending data to ML API:", { username, bio, followers });

    const response = await axios.post('http://127.0.0.1:5001/predict', {
      username,
      bio,
      followers,
    });

    console.log("✅ ML Response:", response.data);
    res.json(response.data);
  } catch (error) {
    console.error("❌ ML API error:", error.message);
    if (error.response) {
      console.error("Response Data:", error.response.data);
      console.error("Status Code:", error.response.status);
    } else if (error.request) {
      console.error("No response received:", error.request);
    } else {
      console.error("Request setup error:", error.message);
    }

    res.status(500).json({ error: "Prediction service unavailable" });
  }
});

module.exports = router;
