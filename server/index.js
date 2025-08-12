const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const mlRouter = require('./routes/mlRouter');
app.use('/api/ml', mlRouter);

app.listen(5000, () => {
  console.log("Node.js server running on http://localhost:5000");
});
