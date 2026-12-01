// Extract only prose; preserve source syntax and all media references.
const fs = require('fs');
const path = require('path');
const unified = require('unified');
const parse = require('remark-parse');
const mdx = require('remark-mdx');
const Slugger = require('github-slugger');
const root = path.resolve(__dirname, '..');
const out = process.argv[2];
const records = [];
function walk(dir) {return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
function record(file) {
  const raw=fs.readFileSync(file,'utf8'), edits=[];
  function add(start,end,kind='text',literal) {if(end>start && /[A-Za-z]{2}/.test(raw.slice(start,end))) edits.push({start,end,kind,text:raw.slice(start,end)}); else if(kind==='insert') edits.push({start,end,kind,text:literal});}
  const front=raw.match(/^---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*(?:\r?\n|$)/);
  const offset=front?front[0].length:0;
  if(front) for(const m of front[0].matchAll(/^(title|description|sidebar_label):\s*(.*)$/gm)) {
    let value=m[2].trim();let start=m.index+m[0].indexOf(value);
    if(/^['"]/.test(value)&&value.endsWith(value[0])){start++;value=value.slice(1,-1);}
    add(start,start+value.length,'yaml');
  }
  const body=raw.slice(offset), tree=unified().use(parse).use(mdx).parse(body), slugger=new Slugger();
  function html(node) {
    const start=offset+node.position.start.offset, value=raw.slice(start,offset+node.position.end.offset);
    // JSX tags, expressions, comments and code regions are immutable.
    const skip=/<(?:script|style|svg|pre|code)\b[\s\S]*?<\/(?:script|style|svg|pre|code)>|<!--[\s\S]*?-->|<[^>]*>|\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g;
    let p=0;
    for(const m of value.matchAll(skip)) {fragment(value.slice(p,m.index),start+p);p=m.index+m[0].length;}
    fragment(value.slice(p),start+p);
  }
  function fragment(value,start) {for(const m of value.matchAll(/[^\r\n]+/g)) {const s=m[0],a=s.search(/\S/);if(a>=0)add(start+m.index+a,start+m.index+s.trimEnd().length);}}
  function visit(n) {
    if(n.type==='heading') {
      const source=body.slice(n.position.start.offset,n.position.end.offset);
      const explicit=source.match(/\{#([^}]+)\}\s*$/);
      const label=(function txt(x){return x.type==='text'||x.type==='inlineCode'?x.value:(x.children||[]).map(txt).join('');})(n);
      const id=explicit?explicit[1]:slugger.slug(label);
      if(!explicit) edits.push({start:offset+n.position.end.offset,end:offset+n.position.end.offset,kind:'insert',text:` {#${id}}`});
    }
    if(n.type==='text') {
      let a=offset+n.position.start.offset,b=offset+n.position.end.offset;
      const s=raw.slice(a,b), ending=s.match(/\s*\{#[^}]+\}\s*$/);
      if(ending)b-=ending[0].length;
      add(a,b);return;
    }
    if(n.type==='html'||n.type==='jsx') {html(n);return;}
    if(['code','inlineCode','import','export','image','definition'].includes(n.type))return;
    (n.children||[]).forEach(visit);
  }
  visit(tree);
  edits.sort((a,b)=>a.start-b.start||a.end-b.end);
  for(let i=1;i<edits.length;i++)if(edits[i].start<edits[i-1].end)throw Error(`Overlap ${file}`);
  records.push({path:path.relative(path.join(root,'docs'),file).replace(/\\/g,'/'),raw,edits});
}
for(const f of walk(path.join(root,'docs')).filter(p=>/\.mdx?$/.test(p)))record(f);
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(records));
console.log(JSON.stringify({files:records.length,segments:records.reduce((s,r)=>s+r.edits.length,0),characters:records.reduce((s,r)=>s+r.edits.reduce((a,e)=>a+e.text.length,0),0)}));
