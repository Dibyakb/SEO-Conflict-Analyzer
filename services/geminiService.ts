import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CompleteAnalysisResult, GroundingSource } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client once
const ai = new GoogleGenAI({ apiKey });

const singleAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    competingQueries: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of search queries OR shared semantic themes.",
    },
    url1UniqueQueries: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Queries or topics unique to the first article.",
    },
    url2UniqueQueries: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Queries or topics unique to the second article.",
    },
    analysis: {
      type: Type.STRING,
      description: "A concise executive summary.",
    },
    competitionLevel: {
      type: Type.STRING,
      enum: ["High", "Medium", "Low", "None"],
      description: "The degree of overlap.",
    },
    verdictTitle: {
      type: Type.STRING,
      description: "A short, punchy title for the finding.",
    },
    overlapScore: {
      type: Type.INTEGER,
      description: "A score from 0 to 100 representing the percentage of overlap.",
    },
    contentSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          action: { type: Type.STRING },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
        },
      },
      description: "3 distinct content strategies.",
    },
  },
  required: [
    "competingQueries",
    "analysis",
    "competitionLevel",
    "verdictTitle",
    "url1UniqueQueries",
    "url2UniqueQueries",
    "overlapScore",
    "contentSuggestions",
  ],
};

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    serp: singleAnalysisSchema,
    context: singleAnalysisSchema,
  },
  required: ["serp", "context"],
};

export const analyzeSeoCompetition = async (
  url1: string,
  content1: string,
  url2: string,
  content2: string
): Promise<{ data: CompleteAnalysisResult; sources: GroundingSource[] }> => {
  if (!apiKey) {
    throw new Error("API Key is missing from environment variables.");
  }

  // Construct context strings
  const a1Context = `
    Article 1:
    URL: ${url1 || "Not provided"}
    Content: ${content1 ? `"""${content1}"""` : "Not provided"}
  `;

  const a2Context = `
    Article 2:
    URL: ${url2 || "Not provided"}
    Content: ${content2 ? `"""${content2}"""` : "Not provided"}
  `;

  const prompt = `
    I need a dual-layer comparison analysis for the following two articles:
    
    ${a1Context}
    
    ${a2Context}

    Perform TWO separate analyses:

    1. SERP ANALYSIS (serp):
       - Focus on **Google Search Queries** and ranking competition.
       - Use Google Search to find live ranking context for URLs.
       - Identify specific keywords (e.g., 'best running shoes').
       - Determine keyword cannibalization risk.

    2. CONTEXTUAL ANALYSIS (context):
       - Focus on **Semantic Text Overlap** and duplicate content.
       - Analyze the provided raw text (or inferred text from URL).
       - Identify shared TOPICS, THEMES, or ARGUMENTS.
       - Determine semantic duplication level (Are they saying the same thing?).

    For both, provide unique angles, competition levels, overlap scores, and specific content suggestions.
    
    Return the result in JSON format with 'serp' and 'context' objects.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const data: CompleteAnalysisResult = JSON.parse(text);

    // Extract grounding sources
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title,
          });
        }
      });
    }

    // De-duplicate sources
    const uniqueSources = sources.filter(
      (v, i, a) => a.findIndex((v2) => v2.uri === v.uri) === i
    );

    return { data, sources: uniqueSources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};