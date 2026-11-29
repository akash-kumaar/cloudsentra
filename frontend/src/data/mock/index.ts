import type { AuditEvent, Recommendation, Resource } from '../../types/index.ts'
export const resources: Resource[] = [
 {id:'i-0a7c942d8e1b365f0',name:'production-api-01',type:'EC2',region:'us-east-1',status:'Running',environment:'production',cost:612,utilization:12,protected:true},
 {id:'i-0b8d153e9f2c476a1',name:'staging-worker-02',type:'EC2',region:'us-east-1',status:'Running',environment:'staging',cost:324,utilization:4,protected:false},
 {id:'vol-0c9e264fa03d587b2',name:'orphaned-data-volume',type:'EBS',region:'us-east-1',status:'Unattached',environment:'development',cost:160,utilization:0,protected:false},
 {id:'eipalloc-0daf375ab14e698c3',name:'legacy-nat-ip',type:'Elastic IP',region:'eu-west-1',status:'Unassociated',environment:'staging',cost:3.65,utilization:0,protected:false},
 {id:'i-0eb0486bc25f709d4',name:'production-db-01',type:'EC2',region:'us-east-1',status:'Running',environment:'production',cost:890,utilization:74,protected:true},
 {id:'vol-0fc1597cd36081ae5',name:'production-db-storage',type:'EBS',region:'us-west-2',status:'In use',environment:'production',cost:240,utilization:68,protected:true},
 {id:'i-01d26a8de47192bf6',name:'analytics-worker-01',type:'EC2',region:'eu-west-1',status:'Running',environment:'staging',cost:425,utilization:52,protected:false},
 {id:'vol-02e37b9ef582a3c07',name:'staging-backup-volume',type:'EBS',region:'us-west-2',status:'Unattached',environment:'staging',cost:80,utilization:0,protected:false},
]
export const recommendations: Recommendation[] = [
 {id:'REC-1042',resourceId:resources[0].id,title:'Rightsize underutilized EC2 instance',severity:'Critical',reason:'Sustained low CPU and memory usage over a 14-day observation window.',evidence:'Average CPU 12% · peak CPU 23% · memory 28% · 336 hourly samples. Illustrative CloudWatch metrics.',action:'Resize m5.2xlarge to m5.xlarge',savings:306,confidence:96,detected:'2026-11-30T08:42:00Z',risk:'High',impact:'Requires a restart. Protected production resource: approval is blocked in this demo.',status:'Pending'},
 {id:'REC-1041',resourceId:resources[1].id,title:'Stop idle staging instance',severity:'High',reason:'No inbound traffic and consistently low utilization for 7 days.',evidence:'Average CPU 4% · network ingress 0.2 MB/day · 168 hourly samples.',action:'Stop EC2 instance',savings:324,confidence:98,detected:'2026-11-30T08:42:00Z',risk:'Medium',impact:'Staging worker will become unavailable. Attached storage continues to incur costs.',status:'Pending'},
 {id:'REC-1040',resourceId:resources[2].id,title:'Remove unattached EBS volume',severity:'Medium',reason:'Volume has not been attached to an instance for 30 days.',evidence:'State available · 2,000 GiB gp3 · last attachment October 29. Snapshot required before deletion.',action:'Snapshot and delete EBS volume',savings:160,confidence:99,detected:'2026-11-30T08:40:00Z',risk:'High',impact:'Volume deletion is irreversible. Snapshot storage incurs ongoing charges.',status:'Pending'},
 {id:'REC-1039',resourceId:resources[3].id,title:'Release unused Elastic IP',severity:'Low',reason:'Public IPv4 address is not associated with any running resource.',evidence:'No association for 21 days · no network interface binding.',action:'Release Elastic IP address',savings:3.65,confidence:99,detected:'2026-11-30T08:39:00Z',risk:'Medium',impact:'The public IP address cannot be recovered after release.',status:'Approved'},
 {id:'REC-1038',resourceId:resources[7].id,title:'Review unused backup storage',severity:'Medium',reason:'Backup volume is unattached and has no recent reads.',evidence:'1,000 GiB gp3 · 0 read operations in 30 days.',action:'Snapshot and delete EBS volume',savings:80,confidence:91,detected:'2026-11-29T12:15:00Z',risk:'High',impact:'Backup data will be removed from the volume. Retention policy must be reviewed.',status:'Rejected'},
]
export const initialAudit: AuditEvent[] = [
 {id:'EVT-203',action:'Recommendation approved',resource:resources[3].id,user:'Alex Morgan',timestamp:'2026-11-30T09:15:00Z',previous:'Pending',result:'Approved',status:'Simulated'},
 {id:'EVT-202',action:'Recommendation rejected',resource:resources[7].id,user:'Alex Morgan',timestamp:'2026-11-29T14:20:00Z',previous:'Pending',result:'Rejected',status:'Simulated'},
 {id:'EVT-201',action:'Discovery completed',resource:'Demo account · all regions',user:'Discovery service',timestamp:'2026-11-30T08:42:00Z',previous:'Scanning',result:'8 resources indexed',status:'Simulated'},
 {id:'EVT-200',action:'Dry run completed',resource:resources[1].id,user:'Alex Morgan',timestamp:'2026-11-29T11:05:00Z',previous:'Pending',result:'No mutations performed',status:'Simulated'},
]
export const spend = [
 {day:'Nov 01',compute:290,storage:145,other:85,previous:570},{day:'Nov 04',compute:325,storage:145,other:87,previous:610},{day:'Nov 07',compute:310,storage:148,other:92,previous:580},{day:'Nov 10',compute:380,storage:155,other:95,previous:650},{day:'Nov 13',compute:355,storage:151,other:94,previous:625},{day:'Nov 16',compute:405,storage:158,other:99,previous:700},{day:'Nov 19',compute:370,storage:157,other:96,previous:665},{day:'Nov 22',compute:430,storage:162,other:102,previous:745},{day:'Nov 25',compute:405,storage:160,other:98,previous:720},{day:'Nov 28',compute:460,storage:165,other:105,previous:770},{day:'Nov 30',compute:445,storage:164,other:101,previous:752},
]
export const services = [{name:'EC2',value:8240,color:'#5688f8'},{name:'RDS',value:4280,color:'#8d71e8'},{name:'S3',value:2430,color:'#39b8a0'},{name:'EBS',value:1820,color:'#e4ad57'},{name:'Other',value:1716,color:'#536174'}]
export const money = (value: number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:value < 10 ? 2 : 0}).format(value)
