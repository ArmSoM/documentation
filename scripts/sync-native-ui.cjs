// Prefer the installed Docusaurus release's native UI translations and plural rules.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
for(const locale of ['de','ja','ru','ko','es','pt','fr']){
 const file=path.join(root,'i18n',locale,'code.json');
 const messages=JSON.parse(fs.readFileSync(file,'utf8'));
 const native=JSON.parse(fs.readFileSync(path.join(root,'node_modules/@docusaurus/theme-translations/locales',locale==='pt'?'pt-PT':locale,'theme-common.json'),'utf8'));
 for(const [key,value] of Object.entries(native))if(messages[key])messages[key].message=value;
 fs.writeFileSync(file,JSON.stringify(messages,null,2)+'\n');
 console.log(locale,Object.keys(native).length);
}
