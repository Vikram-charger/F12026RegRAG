require('dotenv').config()
const { PDFLoader } = require("@langchain/community/document_loaders/fs/pdf");
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const { createClient } = require("@supabase/supabase-js");
const { SupabaseVectorStore } = require('@langchain/community/vectorstores/supabase')
const { HuggingFaceInferenceEmbeddings  } = require('@langchain/community/embeddings/hf')

async function run() {
  const pdfPath = "src/f1reg.pdf";
  const loader = new PDFLoader(pdfPath);
  const docs = await loader.load();
  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 200,
    chunkOverlap: 10
  })
  const splitDocs = await textSplitter.splitDocuments(docs)
  const sbApiKey = process.env.SUPABASE_API_KEY;
  const sbUrl = process.env.SUPABASE_PROJECT_URL;
  const openAIKey = process.env.OPENAI_API_KEY;
  console.log("Sburl", sbUrl, sbApiKey)
  const client = createClient(sbUrl, sbApiKey)
  const embeddings = new HuggingFaceInferenceEmbeddings ({
    apiKey: process.env.HUGFACE_API_KEY,
    model: "sentence-transformers/all-MiniLM-L6-v2"
  })
  let result = await SupabaseVectorStore.fromDocuments(splitDocs,embeddings,{
    client,
    tableName: "documents",
    queryName: "match_documents",
    schema: "public"
  })
  console.log(result)
}

try{
    run();
} catch(error){
    console.log(error)
}
