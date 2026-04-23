export interface DevelopmentIndex {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  benchmark: number;
}

export interface OSINTItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  category: 'Infrastructure' | 'Policy' | 'Innovation' | 'Crisis';
  importance: 1 | 2 | 3 | 4 | 5;
}

export interface StrategicOpportunity {
  id: string;
  title: string;
  description: string;
  confidence: number;
  recommendation: string;
}

export interface ProjectLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'active' | 'pending' | 'completed';
  impact: string;
}
