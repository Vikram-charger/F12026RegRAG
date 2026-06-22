
const { getVectorStore } = require('../models/vectorstore')

async function getRetriever(){
    const vectorStore = await getVectorStore();
    return  vectorStore.asRetriever({ k: 4 });
}

module.exports = { getRetriever }