import { Pinecone } from '@pinecone-database/pinecone';
import { chunkText } from '../../../utils/chunk.js';
import {
  generateAnswer,
  getDocumentEmbedding,
  getQueryEmbedding,
} from '../../../utils/gemini.js';

// Name of the Pinecone index to read/write (must already exist in Pinecone)
const indexName = process.env.PINECONE_INDEX || 'evangadi-handbook';

// How many top matching chunks to feed to the model as context
const TOP_K = 3;

// Cache the client across requests so we don't re-create it every call
let pineconeClient;

// Lazily build the client and return a handle to the target index.
const getIndex = () => {
  if (!process.env.PINECONE_API_KEY) {
    const error = new Error('PINECONE_API_KEY is not configured.');
    error.statusCode = 500;
    throw error;
  }

  if (!pineconeClient) {
    pineconeClient = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
  }

  return pineconeClient.index({ name: indexName });
};

/**
 * Ingest: embed each chunk and upsert it into Pinecone with the text in metadata.
 * @param {string} text
 */
export const ingestPineconeService = async text => {
  const chunks = chunkText(text);
  if (chunks.length === 0) {
    const error = new Error('No text chunks found in the uploaded file.');
    error.statusCode = 400;
    throw error;
  }


}