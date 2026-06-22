const { BufferMemory } = require("@langchain/community")

function getMemory(){
    return new BufferMemory({
        memoryKey: "Chat history",
        returnMessages: true
    })
}

module.exports = { getMemory };