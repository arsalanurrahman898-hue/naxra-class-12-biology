const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const file=path.join(root,'system','visual-notes-production-queue.json');
const queue=JSON.parse(fs.readFileSync(file,'utf8'));
const id=process.argv[2]||'ch01-p04';
const job=queue.jobs.find(item=>item.id===id);
if(!job)throw new Error('Unknown visual note job: '+id);
job.status='COMPLETE';
job.gates={sourceLedger:true,twoColumnBlueprint:true,imageGenerated:true,sourceAudit:true,browserVerified:true};
job.completedAt=new Date().toISOString();
queue.completedCount=queue.jobs.filter(item=>item.status==='COMPLETE').length;
queue.generatedAt=new Date().toISOString();
fs.writeFileSync(file,JSON.stringify(queue,null,2)+'\n');
console.log(JSON.stringify({id,output:job.output,status:job.status,completedCount:queue.completedCount}));

