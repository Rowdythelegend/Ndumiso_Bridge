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

export interface USPData {
  subject: string;
  A: number;
  fullMark: number;
}

export interface MissionNode {
  id: string;
  name: string;
  type: 'hub' | 'node' | 'sensor';
  status: 'online' | 'standby' | 'alert';
  lat: number;
  lng: number;
  label: string;
}

export interface IntelItem {
  id: string;
  title: string;
  category: 'Tech' | 'Market' | 'Social' | 'Bridge';
  confidence: number; // 0-100
  summary: string;
  impact: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
}
