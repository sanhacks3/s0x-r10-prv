const fs=require('fs');fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html','<pre>R10BASE main build '+new Date().toISOString()+'</pre>');
