import type { MissionNode, USPData, IntelItem } from '../types';

export const MISSION_NODES: MissionNode[] = [
  { id: '1', name: 'Nairobi Hub', type: 'hub', status: 'online', lat: -1.286389, lng: 36.817223, label: 'Central Relay' },
  { id: '2', name: 'Lagos Node', type: 'node', status: 'online', lat: 6.524379, lng: 3.379206, label: 'West Grid' },
  { id: '3', name: 'Johannesburg', type: 'hub', status: 'alert', lat: -26.204103, lng: 28.047305, label: 'South Sector' },
  { id: '4', name: 'Addis Sensor', type: 'sensor', status: 'standby', lat: 9.033140, lng: 38.750080, label: 'East Monitor' },
];

export const USP_DATA: USPData[] = [
  { subject: 'Clairvoyance', A: 95, fullMark: 100 },
  { subject: 'Tech Depth', A: 88, fullMark: 100 },
  { subject: 'Strategic Impact', A: 92, fullMark: 100 },
  { subject: 'Bridge Building', A: 85, fullMark: 100 },
  { subject: 'Adaptability', A: 90, fullMark: 100 },
  { subject: 'Visionary Reach', A: 98, fullMark: 100 },
];

export const INTEL_ITEMS: IntelItem[] = [
  {
    id: 'intel-01',
    title: 'Satellite Internet Expansion',
    category: 'Tech',
    confidence: 85,
    summary: 'New LEO satellite constellation targeting sub-Saharan Africa. Potential for low-latency bridge nodes.',
    impact: 'high',
    timestamp: '2026-05-01T10:00:00Z',
  },
  {
    id: 'intel-02',
    title: 'Digital Policy Shift',
    category: 'Market',
    confidence: 65,
    summary: 'Emerging regulatory framework in Sector 4 favoring decentralized network infrastructure.',
    impact: 'medium',
    timestamp: '2026-05-02T14:30:00Z',
  },
  {
    id: 'intel-03',
    title: 'Energy Crisis Alert',
    category: 'Social',
    confidence: 90,
    summary: 'Grid stability in Southern Sector reaching critical levels. Deploying power optimization protocols.',
    impact: 'critical',
    timestamp: '2026-05-03T08:15:00Z',
  },
  {
    id: 'intel-04',
    title: 'Open Source Synergy',
    category: 'Bridge',
    confidence: 75,
    summary: 'Discovery of new modular framework for local-first decentralized applications.',
    impact: 'high',
    timestamp: '2026-05-03T11:45:00Z',
  },
];

export const VITAL_STATS = [
  { name: 'Connectivity', value: 68.4, trend: 'up', icon: 'Network' },
  { name: 'Power Stability', value: 42.1, trend: 'down', icon: 'Zap' },
  { name: 'Bridge Sync', value: 92.8, trend: 'stable', icon: 'Globe' },
  { name: 'Intel Coverage', value: 76.2, trend: 'up', icon: 'Activity' },
];
