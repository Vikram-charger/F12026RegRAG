const express = require('express');
const cors = require('cors')
const ragRoutes = require("./routes/ragRoutes");
const app = express()

app.use(express.json())
app.use(cors());
app.use("/api/rag", ragRoutes);
module.exports = app;