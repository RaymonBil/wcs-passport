// Compara señales públicas por meses. Node 24, node herramientas/vigilar-festivales.mjs data [--hoy AAAA-MM-DD] [--plan]
import { join } from "node:path";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { args, loadData, newOutDir, writeNew, isISODate, todayISO, addDays, fail } from "./_comun.mjs";
const {input,opts}=args({hoy:{type:"string"},plan:{type:"boolean"}},"node herramientas/vigilar-festivales.mjs data [--plan] [--hoy AAAA-MM-DD]");
const today=opts.hoy||todayISO();
if(!isISODate(today)) fail("Fecha inválida");
const {festivals,parseErrors}=loadData(input);
if(parseErrors.length) fail(parseErrors.join(", "));
const months=[0,1,3,6].map(offset=>{
  const d=new Date(today.slice(0,7)+"-01T12:00Z");
  d.setUTCMonth(d.getUTCMonth()+offset);
  return d.toISOString().slice(0,7);
});
const deadlines=JSON.parse(readFileSync(new URL("../marketing/plazos.json",import.meta.url)));
for(const d of deadlines){
  if(!festivals.some(f=>f.slug===d.slug)||!isISODate(d.fecha)||!d.fuente?.startsWith("https://")) fail("Revisa marketing/plazos.json");
}
const upcomingDeadlines = slug => deadlines.filter(d => d.slug === slug && d.fecha >= today && d.fecha <= addDays(today, 45));
const todo=festivals.filter(f=>!f.cancelled && f.end>=today && (months.includes(f.start.slice(0,7)) || f.start<=today ||
  upcomingDeadlines(f.slug).length > 0)).sort((a,b)=>a.start.localeCompare(b.start));
const root="salida", old={};
if(existsSync(root)){
  const prior=readdirSync(root).filter(n=>n.startsWith("vigilancia-") && n.slice(11,21)<=today).sort((a,b)=>a.localeCompare(b,"es",{numeric:true}));
  for(const name of prior){
    const file=join(root,name,"senales.json");
    if(existsSync(file)) for(const item of JSON.parse(readFileSync(file,"utf8"))) if(item.lines.length) old[item.slug]=item;
  }
}
const dir=newOutDir(root,(opts.plan?"plan-":"vigilancia-")+today);
const tags=/inscrip|registr|early.?bird|price|precio|tarifa|pass(es)?\b|teacher|profesor|instructor|line.?up|announc|deadline|sold out|waitlist|cancel|agotad|tarif|billet|2027|€|\beur\b/i;
async function review(f){
  const item={slug:f.slug,name:f.name,day:today,start:f.start,status:f.dateStatus,link:f.website||f.sources[0],lines:[],state:"Revisión manual"};
  if(opts.plan||!f.website||!/^https?:\/\//i.test(f.website)||/instagram\.com|facebook\.com/.test(f.website))return item;
  try {
    const url=new URL(f.website);
    const res=await fetch(url,{signal:AbortSignal.timeout(10500),headers:{Accept:"text/html"}});
    if(!res.ok||!res.headers.get("content-type")?.includes("text/html"))throw Error("HTTP "+res.status);
    let html="";
    const decoder=new TextDecoder();
    for await(const buf of res.body){html+=decoder.decode(buf,{stream:true});if(html.length>3000000)break;}
    const plain=html.replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi," ").replace(/<[^>]*>/g,"\n").replace(/&nbsp;|&#160;/g," ").replace(/&amp;/g,"&").replace(/&euro;/g,"€").replace(/\s*\n\s*/g,"\n");
    item.lines=[...new Set(plain.split("\n").map(x=>x.trim().replace(/\s+/g," ")).filter(x=>x.length<350 && tags.test(x)))].slice(0,90);
    if(!item.lines.length)return item;
    const prev=old[f.slug];
    item.state=prev ? (JSON.stringify(prev.lines)===JSON.stringify(item.lines)?"Sin variación detectada":"Cambio por verificar") : "Primera lectura";
    item.previous=prev?.day;
    item.added=item.lines.filter(line=>!prev?.lines.includes(line));
    item.removed=prev?.lines.filter(line=>!item.lines.includes(line));
  }catch(e){item.error=e.message;}
  return item;
}
const results=[];
for(let i=0;i<todo.length;i+=4) results.push(...await Promise.all(todo.slice(i,i+4).map(review)));
writeNew(join(dir,"senales.json"),JSON.stringify(results,null,2));
const report=["# Vigilancia del Passport · "+today,"","Meses "+months.join(" · ")+" y plazos conocidos en los próximos 45 días.","","Documento interno. Cada señal requiere verificar la edición y la fuente oficial. Las páginas dinámicas, redes y errores exigen lectura manual. Una primera lectura nunca acredita una apertura reciente.",""];
for(const x of results){
  const reminders = upcomingDeadlines(x.slug).map(d => `- ${d.fecha} · ${d.detalle} [Fuente](${d.fuente})`);
  report.push("## "+x.name+" · "+x.start+(x.status==="confirmed"?"":" (estimada)"),"",x.state+(x.previous?" · referencia "+x.previous:""),x.link||"Falta fuente",...reminders,...(x.added||[]).slice(0,6).map(t=>"- Visto · "+t),...(x.removed||[]).slice(0,3).map(t=>"- Ya no aparece · "+t),"");
}
writeNew(join(dir,"revision.md"),report.join("\n"));
console.log(dir,results.length,"seleccionados",results.filter(x=>x.lines.length).length,"con señales",results.filter(x=>x.state==="Cambio por verificar").length,"cambios por comprobar",results.filter(x=>!x.lines.length).length,"manuales");
