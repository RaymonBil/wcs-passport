// Cruza confirmaciones y estados actuales, sin enviar nada. node herramientas/segmento-passport.mjs make.json --lista estados.json
import { readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { args,fail,newOutDir,todayISO,writeNew } from "./_comun.mjs";
const {input,opts}=args({lista:{type:"string"}},"node herramientas/segmento-passport.mjs make.json --lista estados.json");
if(!opts.lista)fail("Faltan los estados actuales de Acumbamail.");
const rows=JSON.parse(readFileSync(input,"utf8"));
const current=JSON.parse(readFileSync(opts.lista,"utf8"));
if(!Array.isArray(rows)||!Array.isArray(current))fail("Se esperan listas JSON.");
const key=s=>String(s??"").trim().toLowerCase();
const valid=new Set(), excluded=new Set(), confirmed=new Map();
for(const row of current){
  if(!row.email||!row.estado)fail("Se necesitan email y estado en cada fila de la lista.");
  const email=key(row.email);
  if(["activo","active"].includes(key(row.estado)) && !row.baja && !row.rebote)valid.add(email);
  else excluded.add(email);
}
for(const row of rows){
  const r=row.data??row;
  const email=key(r.email);
  if(r.version!=="passport-2026-12" || ["ensayo","prueba"].includes(key(r.origen)) ||
     email==="info@wcslevante.es" || !/^\d{10}$/.test(String(r.confirmacion)) ||
     !valid.has(email) || excluded.has(email) || email.endsWith(".invalid") || !["es","en"].includes(r.idioma))continue;
  if((confirmed.get(email)?.time??0)>=Number(r.confirmacion))continue;
  const zona=r.pais!=="España"?"internacional":/^(03|30|46)\d{3}$/.test(r.cp)?"levante":"resto-es";
  confirmed.set(email,{email,idioma:r.idioma,zona,time:Number(r.confirmacion)});
}
const dir=newOutDir("salida","segmento-"+todayISO());
chmodSync(dir,0o700);
for(const lang of ["es","en"]){
  const records=[...confirmed.values()].filter(r=>r.idioma===lang).map(({email,zona})=>({email,zona}));
  const file=writeNew(join(dir,lang+".json"),JSON.stringify(records,null,2));
  chmodSync(file,0o600);
  console.log(lang,records.length,"destinatarios",records.filter(x=>x.zona==="levante").length,"de Levante");
}
console.log("Revisión local en",dir,"· Sin envío");
