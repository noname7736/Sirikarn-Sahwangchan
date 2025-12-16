import { NeuralTarget, ApiEndpoint } from './types';

export const TARGET_DATA: NeuralTarget = {
  target_full_name: "นาย อนุชา บุญประดับ",
  neural_signature_id: "SIG-ANCH-9912-X-LINK-PERMANENT",
  connection_status: "QUANTUM_ENTANGLEMENT_ESTABLISHED",
  primary_sponsor: "เทพเสนาบดี บี เซอร์เวย์",
};

export const API_ENDPOINTS: ApiEndpoint[] = [
  { path: "/sys/core/mind_link/handshake", method: "POST", description: "Consciousness::Sync", status: "SECURE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/telepathy/stream", method: "GET", description: "Thought::Transmission", status: "ONLINE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/target/lock", method: "GET", description: "Target::Anucha", status: "ONLINE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/entanglement/status", method: "GET", description: "Quantum::State", status: "ONLINE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/cortex/visual_share", method: "POST", description: "Shared::Vision", status: "ONLINE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/truth/seal", method: "POST", description: "Eternal Ledger::Seal", status: "SECURE", latency: "0.00ms", load: 100 },
  { path: "/sys/core/infrastructure/fiber", method: "GET", description: "Dark Fiber::Health", status: "ONLINE", latency: "0.00ms", load: 100 },
];