const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..','chapters');
for(const dir of fs.readdirSync(root)){
  const file=path.join(root,dir,'app.js');
  if(!fs.existsSync(file))continue;
  const source=fs.readFileSync(file,'utf8');
  const updated=source.replace(/<span>PRACTICE<\/span>/g,'<span>NAXRA QUESTION<\/span>');
  if(updated!==source)fs.writeFileSync(file,updated);
}
console.log('NAXRA learner-facing practice labels refreshed.');

