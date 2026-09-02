const fs=require('fs');
const path=require('path');
const chapters=path.resolve(__dirname,'..','chapters');
const changed=[];
for(const entry of fs.readdirSync(chapters,{withFileTypes:true}).filter(x=>x.isDirectory())){
  const index=path.join(chapters,entry.name,'index.html');
  if(!fs.existsSync(index))continue;
  let html=fs.readFileSync(index,'utf8');
  if(!html.includes('./source-notes.js')){
    html=html.replace(/(<script src="\.\/data\.js[^"]*"><\/script>)/,`$1<script src="./source-notes.js?v=20260830-1"></script>`);
  }
  if(!html.includes('./master-notes.js')){
    html=html.replace(/(<script src="\.\/source-notes\.js[^"]*"><\/script>)/,`$1<script src="./master-notes.js?v=20260830-1"></script>`);
  }
  html=html.replace(/source-notes\.js\?v=[^"']+/g,'source-notes.js?v=20260830-2');
  html=html.replace(/master-notes\.js\?v=[^"']+/g,'master-notes.js?v=20260830-2');
  html=html.replace(/visual-notes-runtime\.css\?v=[^"']+/g,'visual-notes-runtime.css?v=20260830-7');
  html=html.replace(/visual-notes-runtime\.js\?v=[^"']+/g,'visual-notes-runtime.js?v=20260830-7');
  html=html.replace(/master-notes-runtime\.js\?v=[^"']+/g,'master-notes-runtime.js?v=20260830-2');
  if(!html.includes('master-notes-runtime.js')){
    html=html.replace(/(<script src="\.\.\/\.\.\/system\/visual-notes-runtime\.js[^"]*"><\/script>)/,`$1<script src="../../system/master-notes-runtime.js?v=20260830-1"></script>`);
  }
  fs.writeFileSync(index,html);
  changed.push(entry.name);
}
console.log(JSON.stringify({wired:changed.length,chapters:changed},null,2));
