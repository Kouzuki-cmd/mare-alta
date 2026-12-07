/* Carimba index.html com a versão de cada arquivo (js/x.js?v=abc123), pra ninguém jogar com scripts velhos e novos misturados
   depois de uma atualização. Rode antes de publicar: node tools/versao.js   (--check só confere, sem gravar) */
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),f=path.join(root,'index.html'),h=fs.readFileSync(f,'utf8');
const sum=p=>crypto.createHash('sha1').update(fs.readFileSync(path.join(root,p),'utf8').replace(/\r/g,'')).digest('hex').slice(0,8);
const out=h.replace(/((?:src|href)=")((?:js|css)\/[\w.-]+)(?:\?v=\w+)?"/g,(m,a,p)=>`${a}${p}?v=${sum(p)}"`);
if(out===h)console.log('Tudo em dia.');
else if(process.argv[2]==='--check'){console.error('index.html desatualizado: rode node tools/versao.js');process.exit(1)}
else{fs.writeFileSync(f,out);console.log('index.html atualizado.')}
