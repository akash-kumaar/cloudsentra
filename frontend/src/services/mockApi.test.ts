import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decide, mockApi } from './mockApi.ts'

test('approval records a decision and audit event without executing the operation',async()=>{
 const data=await mockApi.load()
 const result=decide(data.recommendations,'REC-1041','Approved')
 assert.equal(result.items.find(i=>i.id==='REC-1041')?.status,'Approved')
 assert.equal(result.event.previous,'Pending')
 assert.equal(result.event.result,'Approved')
 assert.equal(result.event.status,'Simulated')
 assert.equal(data.recommendations.find(i=>i.id==='REC-1041')?.status,'Pending')
 assert.equal(data.resources.find(i=>i.id===result.event.resource)?.status,'Running')
 assert.equal(result.items.some(i=>i.status==='Completed'),false)
})
test('protected production resources cannot be approved',async()=>{
 const data=await mockApi.load()
 assert.throws(()=>decide(data.recommendations,'REC-1042','Approved'),/Protected resources/)
})
test('protected recommendations can be rejected, but decisions cannot be repeated',async()=>{
 const data=await mockApi.load()
 const result=decide(data.recommendations,'REC-1042','Rejected')
 assert.equal(result.event.result,'Rejected')
 assert.throws(()=>decide(result.items,'REC-1042','Approved'),/Only pending/)
 assert.throws(()=>decide(result.items,'missing','Rejected'),/Only pending/)
})
test('demo loads are isolated and reset to the initial snapshot',async()=>{
 const first=await mockApi.load(); first.resources[0].name='changed'
 const second=await mockApi.load()
 assert.equal(second.resources[0].name,'production-api-01')
})
