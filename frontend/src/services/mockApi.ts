import { initialAudit, recommendations, resources } from '../data/mock/index.ts'
import type { AuditEvent, Recommendation } from '../types/index.ts'
// Swap this adapter for REST requests when the backend contract is available.
// This module deliberately has no AWS SDK, credentials, or network mutations.
export const mockApi = { async load() { return { resources: structuredClone(resources), recommendations: structuredClone(recommendations), audit: structuredClone(initialAudit) } } }
export function decide(items: Recommendation[], id: string, decision: 'Approved' | 'Rejected'): {items: Recommendation[]; event: AuditEvent} {
 const item = items.find(entry => entry.id === id)
 if (!item || item.status !== 'Pending') throw new Error('Only pending recommendations can be reviewed.')
 if (decision === 'Approved' && resources.find(r => r.id === item.resourceId)?.protected) throw new Error('Protected resources cannot be approved in this demo.')
 return {items:items.map(entry => entry.id === id ? {...entry,status:decision} : entry),event:{id:crypto.randomUUID(),action:`Recommendation ${decision.toLowerCase()}`,resource:item.resourceId,user:'Alex Morgan',timestamp:new Date().toISOString(),previous:'Pending',result:decision,status:'Simulated'}}
}
