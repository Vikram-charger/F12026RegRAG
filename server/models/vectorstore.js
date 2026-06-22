const { SupabaseVectorStore } = require("@langchain/community/vectorstores/supabase")
const { HuggingFaceInferenceEmbeddings } = require("@langchain/community/embeddings/hf")
const client = require('../config/supabaseClient');

async function getVectorStore(){
    const embeddings = new HuggingFaceInferenceEmbeddings({
        apiKey: process.env.HUGFACE_API_KEY,
        model: "sentence-transformers/all-MiniLM-L6-v2"
    })
    return await SupabaseVectorStore.fromExistingIndex(embeddings, {
        client,
        tableName: "documents",
        queryName: "match_documents"
    })
}

module.exports = { getVectorStore }