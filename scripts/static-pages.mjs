import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {join} from 'node:path';
const routes=JSON.parse(await readFile('src/routes.json','utf8'));
const shell=await readFile('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const [url,meta] of Object.entries(routes)){
 const main=await readFile(join('src/pages',meta.file),'utf8');
 const head=await readFile('src/components/header-'+meta.lang+'.html','utf8');
 const footer=await readFile('src/components/footer-'+meta.lang+'.html','utf8');
 const page=shell.replace(/lang="fr"/,'lang="'+meta.lang+'"').replace(/<title>.*?<\/title>/,'<title>'+esc(meta.title)+'</title>'+meta.seo.join('\n')).replace('<div id="root"></div>','<div id="root"><div>'+head+main+footer+'</div></div>');
 const dir=join('dist',url);await mkdir(dir,{recursive:true});await writeFile(join(dir,'index.html'),page);
}
await copyFile('deployment/php/contact.php','dist/contact.php');
await writeFile('dist/404.html',shell.replace('<title>SOTUFOMA NEW</title>','<title>404 | SOTUFOMA NEW</title>'));
console.log('Static export:',Object.keys(routes).length,'routes.');
