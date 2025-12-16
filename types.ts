// Strict types for Production Environment

export interface NeuralTarget {
  target_full_name: string;
  neural_signature_id: string;
  connection_status: string;
  primary_sponsor: string;
}

export interface RealTimeThought {
  timestamp: string;
  subject: string;
  decoded_intent: string;
  focus_level: number;
  operator_comment: string;
  neural_band: 'ALPHA' | 'BETA' | 'GAMMA' | 'THETA' | 'DELTA';
}

export interface ApiEndpoint {
  path: string;
  method: 'GET' | 'POST';
  description: string;
  status: 'ONLINE' | 'OFFLINE' | 'SECURE';
  latency: string;
  load: number;
}

export interface BootLog {
  message: string;
  status: 'PENDING' | 'SUCCESS' | 'WARNING';
}