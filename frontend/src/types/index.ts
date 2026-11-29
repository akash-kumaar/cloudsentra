export type ResourceType = 'EC2' | 'EBS' | 'Elastic IP'
export type Decision = 'Pending' | 'Approved' | 'Rejected' | 'Completed' | 'Failed'
export interface Resource { id: string; name: string; type: ResourceType; region: string; status: string; environment: string; cost: number; utilization: number; protected: boolean }
export interface Recommendation { id: string; resourceId: string; title: string; severity: 'Critical' | 'High' | 'Medium' | 'Low'; reason: string; evidence: string; action: string; savings: number; confidence: number; detected: string; risk: 'Low' | 'Medium' | 'High'; impact: string; status: Decision }
export interface AuditEvent { id: string; action: string; resource: string; user: string; timestamp: string; previous: string; result: string; status: string }
export interface DemoSettings { region: string; protectedTags: string; schedule: string; email: boolean; criticalOnly: boolean; compact: boolean }
