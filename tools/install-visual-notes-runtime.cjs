const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const chapters=path.join(root,'chapters');
let changed=0;
for(const entry of fs.readdirSync(chapters,{withFileTypes:true})){
  if(!entry.isDirectory())continue;
  const file=path.join(chapters,entry.name,'index.html');
  if(!fs.existsSync(file))continue;
  let html=fs.readFileSync(file,'utf8');
  if(!html.includes('visual-notes-runtime.css')){
    html=html.replace('</head>','<link rel="stylesheet" href="../../system/visual-notes-runtime.css?v=20260828-1"></head>');
  }else{
    html=html.replace(/visual-notes-runtime\.css\?v=[0-9-]+/g,'visual-notes-runtime.css?v=20260828-2');
  }
  if(!html.includes('question-bank-contract.js')){
    html=html.replace(/(<script[^>]+release-shield\.js[^>]*><\/script>)/, '<script src="../../system/question-bank-contract.js?v=20260829-7"></script>$1');
  }else{
    html=html.replace(/question-bank-contract\.js\?v=[0-9-]+/g,'question-bank-contract.js?v=20260829-7');
  }
  html=html.replace(/release-shield\.js\?v=[0-9-]+/g,'release-shield.js?v=20260829-6');
  html=html.replace(/questions\.js\?v=[0-9-]+/g,'questions.js?v=20260829-5');
  html=html.replace(/app\.js\?v=[0-9-]+/g,'app.js?v=20260829-1');
  if(!html.includes('visual-notes-runtime.js')){
    html=html.replace('</body>','<script src="../../system/visual-notes-runtime.js?v=20260828-1"></script></body>');
  }else{
    html=html.replace(/visual-notes-runtime\.js\?v=[0-9-]+/g,'visual-notes-runtime.js?v=20260828-2');
  }
  fs.writeFileSync(file,html);
  changed++;
}
console.log(`Visual-notes runtime installed in ${changed} chapter workspaces.`);
