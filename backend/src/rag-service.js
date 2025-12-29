const { GoogleGenerativeAI } = require("@google/generative-ai");

class RAGService {
    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is missing in environment variables.");
        }
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.embeddingModel = this.genAI.getGenerativeModel({ model: "embedding-001" });
        this.chatModel = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }

    async getEmbedding(text) {
        const result = await this.embeddingModel.embedContent(text);
        return result.embedding.values;
    }

    async getEmbeddingsBatch(texts) {
        // Gemini Free Tier has rate limits. Process sequentially with a small delay.
        const embeddings = [];
        for (const text of texts) {
            const embedding = await this.getEmbedding(text);
            embeddings.push(embedding);
            // Wait 500ms between requests to be safe
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        return embeddings;
    }

    cosineSimilarity(vecA, vecB) {
        if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
        const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
        const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
        const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
        return dotProduct / (magnitudeA * magnitudeB);
    }

    async search(query, chunks) {
        if (!chunks || chunks.length === 0) return [];

        // 1. Embed Query
        const queryEmbedding = await this.getEmbedding(query);

        // 2. Embed Chunks
        const chunkEmbeddings = await this.getEmbeddingsBatch(chunks);

        // 3. Rank
        const ranked = chunks.map((text, i) => ({
            text,
            score: this.cosineSimilarity(queryEmbedding, chunkEmbeddings[i])
        })).sort((a, b) => b.score - a.score);

        // Return top 3
        return ranked.slice(0, 3).map(r => r.text);
    }

    async streamAnswer(contextChunks, query, onChunk) {
        const context = contextChunks.join("\n---\n");
        const prompt = `You are a helpful AI assistant for a specific webpage. 
        Answer the user's question based ONLY on the provided context below.
        If the answer is not in the context, say "I couldn't find that information on this page."
        
        Context:
        ${context}
        
        User Question: ${query}`;

        const result = await this.chatModel.generateContentStream(prompt);

        for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            if (chunkText) {
                onChunk(chunkText);
            }
        }
    }
}

module.exports = new RAGService();
