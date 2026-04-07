

export interface DecisionCase {
  id: string;
  scenario: string;
  input_data: string;
  engine_decision: string;
  engine_reason: string;
  ai_decision: string;
  ai_reason: string;
  hybrid_result: string;
  conflict: boolean;
  resolution: string;
  latency_diff: string;
  engine_latency_ms: number;
  ai_latency_ms: number;
}