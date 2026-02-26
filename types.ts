export interface ContentSuggestion {
  action: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ComparisonResult {
  competingQueries: string[];
  url1UniqueQueries: string[];
  url2UniqueQueries: string[];
  analysis: string;
  competitionLevel: 'High' | 'Medium' | 'Low' | 'None';
  verdictTitle: string;
  overlapScore: number;
  contentSuggestions: ContentSuggestion[];
}

export interface CompleteAnalysisResult {
  serp: ComparisonResult;
  context: ComparisonResult;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AnalysisState {
  isLoading: boolean;
  result: CompleteAnalysisResult | null;
  error: string | null;
  groundingSources: GroundingSource[];
}

export type AnalysisMode = 'serp' | 'context';

export interface HistoryItem {
  id: string;
  timestamp: number;
  url1: string;
  content1: string;
  url2: string;
  content2: string;
  result: CompleteAnalysisResult;
  sources: GroundingSource[];
}

export interface SearchProps {
  onAnalyze: (url1: string, url2: string) => Promise<void>;
  isLoading: boolean;
}