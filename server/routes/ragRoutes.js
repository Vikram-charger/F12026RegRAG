const express = require("express");
const router = express.Router();
const { askQuestion, getFrequent } = require("../controllers/ragController");

router.post("/ask", askQuestion);
router.get("/frequent", getFrequent);

module.exports = router;