import { HistoryItem, CompleteAnalysisResult, GroundingSource } from '../types';

const STORAGE_KEY = 'seo_analyzer_history';

export const getHistory = (): HistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load history", e);
    return [];
  }
};

export const saveToHistory = (
  url1: string,
  content1: string,
  url2: string,
  content2: string,
  result: CompleteAnalysisResult,
  sources: GroundingSource[]
): HistoryItem[] => {
  const history = getHistory();
  
  const newItem: HistoryItem = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    url1,
    content1,
    url2,
    content2,
    result,
    sources
  };
  
  // Limit to 10 items
  const newHistory = [newItem, ...history].slice(0, 10);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  } catch (e) {
    console.warn("Failed to save history", e);
    if (newHistory.length > 1) {
       localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory.slice(0, newHistory.length - 1)));
    }
  }
  return newHistory;
};

export const deleteFromHistory = (id: string): HistoryItem[] => {
  const history = getHistory();
  const newHistory = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  return newHistory;
};

export const clearHistory = (): [] => {
  localStorage.removeItem(STORAGE_KEY);
  return [];
};