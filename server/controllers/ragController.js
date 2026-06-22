const { createQAChain } = require("../services/qaService");
const { trackQuery, getFrequentQueries } = require("../models/queryModel");

async function askQuestion(req, res) {
  try {
    console.log("Req", req);
    const { question } = req.body;
    console.log("Req body", req.body);
    console.log("Question", question);
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    // Track frequency
    await trackQuery(question);

    // Create QA chain
    const chain = await createQAChain();

    const response = await chain.invoke({ question });

    res.json({
        answer: response
    }); 

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}

async function getFrequent(req, res) {
  try {
    const data = await getFrequentQueries();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching frequent queries" });
  }
}

module.exports = { askQuestion, getFrequent };