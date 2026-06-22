const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { RunnableSequence } = require("@langchain/core/runnables");
const { StringOutputParser } = require("@langchain/core/output_parsers");
const { ChatOllama } = require("@langchain/ollama");

// const { HuggingFaceInference } = require("@langchain/community/llms/hf");
// const { ChatHuggingFace } = require("@langchain/community/chat_models/hf");
const { getRetriever } = require("./retrieverService");

async function createQAChain() {
  const retriever = await getRetriever();

   const model = new ChatOllama({
    baseUrl: "http://localhost:11434",
    model: "phi3",
    temperature: 0.3
  });

  const prompt = ChatPromptTemplate.fromTemplate(`
You are a helpful assistant.

Answer ONLY from the given context.
If the answer is not in the context, say "I don't know".

Context:
{context}

Question:
{question}

Answer:
`);

  const chain = RunnableSequence.from([
    async (input) => {
      const docs = await retriever.invoke(input.question);
      return {
        context: docs
  .map((d, i) => `Document ${i + 1}:\n${d.pageContent}`)
  .join("\n\n"),
        question: input.question
      };
    },
    prompt,
    model,
    new StringOutputParser()
  ]);

  return chain;
}

module.exports = { createQAChain };