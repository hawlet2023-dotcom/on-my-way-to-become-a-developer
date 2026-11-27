### 📚 The Theory of RAG (Retrieval-Augmented Generation)

## 🚀 Teaching the AI New Tricks

## 📖 Overview

Retrieval-Augmented Generation (RAG) is a technique that allows Large Language Models (LLMs) to answer questions using external information retrieved from documents, databases, and other knowledge sources.

A normal LLM mainly relies on its training data and the information provided in the current prompt. RAG improves this by searching for relevant information first and providing it to the AI before generating an answer.

Main idea: Instead of expecting AI to memorize everything, we give it the right information at the right time.

---

## 🎯 Learning Objectives

By studying this topic, you will understand:

- What RAG is and why it is needed.
- The limitations of traditional LLMs.
- The difference between RAG and Fine-Tuning.
- The core concepts behind RAG.
- How the RAG architecture works.
- How embeddings represent the meaning of text.
- How semantic search retrieves relevant information.
- How RAG reduces hallucinations.

---

1. The Problem: Limitations of Traditional LLMs

Traditional LLMs have several limitations:

1. Knowledge Cutoff

An LLM does not automatically know new information created after its training period.

2. Private Data

An LLM cannot automatically access private company documents, internal schedules, policies, or databases.

3. Hallucination

Hallucination occurs when AI generates an answer that sounds correct but is not supported by actual information.

The Old Solution: Fine-Tuning

Fine-tuning means training an existing model further using additional examples.

- Fine-tuning is better for changing behavior, tone, style, and output format.
- RAG is better for accessing changing facts, private documents, schedules, prices, FAQs, and policies.

---

2. What Is RAG?

RAG stands for Retrieval-Augmented Generation.

It combines three main processes:

Component| Meaning
Retrieval| Searching for relevant information.
Augmented| Adding retrieved information to the prompt.
Generation| Using the LLM to generate the final answer.

RAG allows AI to use external knowledge without permanently memorizing the information.

---

3. Core Concepts of RAG

A. Context Window

The context window is the maximum amount of information an LLM can process in one request.

It includes:

- System instructions.
- User questions.
- Retrieved information.
- Previous conversation messages.

B. Context Stuffing

Context stuffing means inserting retrieved information directly into the prompt sent to the LLM.

C. Hallucination Prevention

The system uses instructions to prevent AI from guessing when the retrieved information does not contain an answer.

Example:

"If the answer is not found in the provided context, say: I do not know based on the provided information."

---

4. RAG Architecture: The Complete Pipeline

The RAG architecture consists of six major steps:

Ingestion → Chunking → Embedding → Storage → Retrieval → Generation

Step 1: Ingestion (Loading Data)

Ingestion means bringing information into the system.

Data sources can include:

- PDF files.
- Word documents.
- Text files.
- Website pages.
- Internal manuals.
- FAQs.
- Database records.

Metadata such as file name, section title, date, and source type can also be stored.

Step 2: Chunking (Splitting Text)

Chunking means dividing large documents into smaller pieces called chunks.

Good chunking:

- Keeps complete ideas together.
- Uses overlap between chunks.
- Uses meaningful paragraph and heading boundaries.
- Avoids chunks that are too large.

Recursive Chunking:

1. Split by sections or headings.
2. If necessary, split by paragraphs.
3. If necessary, split by sentences.
4. If necessary, split by characters.

Chunk Overlap: Repeating a small part of the previous chunk in the next chunk to preserve meaning and context.

Step 3: Embedding (Converting Text into Vectors)

An embedding is a list of numbers that represents the meaning of text.

Example:

Text:
"The Full Stack class price is $1000."

Embedding:
"[0.13, -0.44, 0.82, 0.06, ...]"

Embeddings allow the system to compare the meaning of different texts.

The same embedding model should be used for stored chunks and user questions.

Step 4: Storage (Saving Vectors)

Storage means saving the original text chunks and their embedding vectors.

Column| Purpose
id| Unique identifier for each chunk.
content| Original text of the chunk.
embedding| Vector representation of the text.
source| Original document or file.
metadata| Additional information such as page, topic, or date.

For learning purposes, MySQL with a JSON column can be used. For large-scale similarity searches, a vector database is usually more suitable.

Step 5: Retrieval (Searching by Meaning)

When a user asks a question:

1. Convert the question into an embedding vector.
2. Compare it with stored document vectors.
3. Calculate similarity scores.
4. Rank the chunks according to relevance.
5. Select the most relevant chunks.

Important Concepts:

- Cosine Similarity: Measures how similar two vectors are in direction.
- Top-k: Selects the top few most relevant chunks.
- Threshold: Ignores chunks below a minimum similarity score.

Step 6: Generation (Producing the Final Answer)

The system sends the retrieved chunks and the user's question to the LLM.

The LLM reads the provided context and generates an answer based on the retrieved information.

The system should instruct the LLM not to guess or invent information.

---

5. Detailed End-to-End Example

Imagine building an Evangadi AI chatbot.

User Question:

How much is the Full Stack class?

Behind the Scenes:

1. The application receives the question.
2. The question is converted into an embedding vector.
3. The application compares it with stored document vectors.
4. The most relevant chunks are selected.
5. The retrieved chunks are added to the prompt.
6. The LLM generates an answer using the provided context.

Retrieved Information:

- The Full Stack Development class costs $1000.
- Students may contact support for payment options.

Final Answer:

The Full Stack Development class costs $1000. For payment options, students should contact support.

The answer is based on retrieved information rather than a random guess.

What If the Answer Is Not Found?

If a student asks a question that is not covered by the available documents, the chatbot should respond:

"I do not know based on the provided information."

This prevents unsupported answers.

---

## 💡 Key Takeaways

- RAG connects LLMs with external knowledge sources.
- Retrieval finds relevant information.
- Chunking divides large documents into smaller pieces.
- Embeddings convert text into numerical vectors.
- Storage saves chunks and their embeddings.
- Semantic search retrieves information based on meaning.
- Generation produces the final response using retrieved context.
- RAG helps reduce hallucinations by grounding answers in available information.

## 🧠 Final Understanding

RAG is like giving an AI an open-book exam.

Instead of expecting the AI to remember every detail, the system searches relevant documents, retrieves the correct information, and provides it to the AI before answering.

RAG is the bridge between a general AI model and your own reliable knowledge base.

---

## 📌 Conclusion

Understanding RAG is an important foundation for building AI-powered applications, intelligent chatbots, and document-based question-answering systems.

