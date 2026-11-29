import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuditEvent, DemoSettings, Recommendation, Resource } from '../types'
import { decide, mockApi } from '../services/mockApi'
function useDemoState() {
 const [items,setItems] = useState<Recommendation[]>([]), [resources,setResources] = useState<Resource[]>([]), [audit,setAudit] = useState<AuditEvent[]>([]), [loading,setLoading] = useState(true), [error,setError] = useState(''), [notice,setNotice] = useState('')
 const [region,setRegion] = useState('All regions')
 const [settings,setSettings] = useState<DemoSettings>({region:'us-east-1',protectedTags:'environment:production, protected:true',schedule:'Every 6 hours',email:true,criticalOnly:false,compact:false})
 useEffect(()=>{mockApi.load().then(data=>{setItems(data.recommendations);setResources(data.resources);setAudit(data.audit)}).catch(()=>setError('Demo data could not be loaded. Reload to retry.')).finally(()=>setLoading(false))},[])
 useEffect(()=>{if(notice){const timer=setTimeout(()=>setNotice(''),4500);return ()=>clearTimeout(timer)}},[notice])
 function review(id:string,decision:'Approved'|'Rejected') { const result=decide(items,id,decision);setItems(result.items);setAudit(current=>[result.event,...current]);setNotice(`${decision} in demo. No AWS action was executed.`) }
 function dryRun(item:Recommendation) { setAudit(current=>[{id:crypto.randomUUID(),action:'Dry run previewed',resource:item.resourceId,user:'Alex Morgan',timestamp:new Date().toISOString(),previous:item.status,result:'No mutations performed',status:'Simulated'},...current]) }
 return {items,resources,audit,loading,error,review,notice,setNotice,region,setRegion,settings,setSettings,dryRun}
}
const Context=createContext<ReturnType<typeof useDemoState>|null>(null)
export function DemoProvider({children}:{children:ReactNode}) {const state=useDemoState();return <Context.Provider value={state}>{children}</Context.Provider>}
export function useDemo(){const context=useContext(Context);if(!context)throw new Error('DemoProvider required');return context}
