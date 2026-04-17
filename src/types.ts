// ========================================
// Organization & Members
// ========================================

export type Plan =
  | 'free'
  | 'starter'
  | 'growth'
  | 'professional'
  | 'business'
  | 'enterprise';

export type Product = 'crm' | 'intel' | 'grow' | 'retail';

export interface Organization {
  id: string;
  name: string;
  slug?: string;
  logo_url?: string;
  plan: Plan;
  crm_plan: Plan;
  intel_plan: Plan;
  grow_plan: Plan;
  brand_voice?: string;
  created_at: string;
}

export interface OrgMember {
  id: string;
  org_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'member';
  created_at: string;
}

// ========================================
// Cody AI — Conversations & Messages
// ========================================

export type ConversationContextType =
  | 'contact'
  | 'deal'
  | 'email_thread'
  | 'route'
  | 'sample'
  | 'vendor_day'
  | 'proposal'
  | 'product'
  | 'dashboard'
  | 'general'
  // grow-specific
  | 'grow_batch'
  | 'grow_harvest'
  | 'grow_plant'
  // intel-specific
  | 'intel_store'
  | 'intel_brand'
  | 'intel_report';

export interface CodyConversation {
  id: string;
  org_id: string;
  user_id: string;
  product: Product;
  context_type?: ConversationContextType;
  context_id?: string;
  title?: string;
  created_at: string;
  updated_at: string;
}

export type MessageRole = 'user' | 'assistant' | 'system';

export interface CodyMessage {
  id: string;
  conversation_id: string;
  role: MessageRole;
  content: string;
  tool_calls?: Array<{ type: string; [key: string]: unknown }>;
  tool_results?: Array<{ type: string; result: unknown; [key: string]: unknown }>;
  tokens_used?: number;
  model?: string;
  created_at: string;
}

export type InsightType =
  | 'preference'
  | 'pattern'
  | 'rejection'
  | 'correction'
  | 'fact';

export interface CodyInsight {
  id: string;
  org_id: string;
  user_id: string;
  product: Product | 'cross';
  insight_type: InsightType;
  content: string;
  confidence: number;
  learned_from_conversation_id?: string;
  learned_from_message_id?: string;
  active: boolean;
  created_at: string;
}

// ========================================
// Common response shapes
// ========================================

export interface CodyAgentRequest {
  messages?: Array<{ role: MessageRole; content: string }>;
  conversation_id?: string;
  context_type?: ConversationContextType;
  context_id?: string;
}

export interface CodyAgentResponse {
  reply: string;
  conversation_id: string;
  actions_executed?: Array<{ type: string; result: unknown }>;
}
