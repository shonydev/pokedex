export const TOTAL=1025;
export const KEY='pokemor-v1';
export const GENS=[[1,151,'Kanto'],[152,251,'Johto'],[252,386,'Hoenn'],[387,493,'Sinnoh'],[494,649,'Teselia'],[650,721,'Kalos'],[722,809,'Alola'],[810,905,'Galar'],[906,1025,'Paldea']];
export const art=id=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
export const nextVisible=(start,hidden={},deleted={},votes={})=>{let id=start;while(id<=TOTAL&&(hidden?.[id]===1||deleted?.[id]===1||votes?.[id]===1||votes?.[id]===0))id++;return id};
export const previousVisible=(start,hidden={},deleted={},votes={})=>{let id=start;while(id>=1&&(hidden?.[id]===1||deleted?.[id]===1||votes?.[id]===1||votes?.[id]===0))id--;return id>=1?id:start};
export const genIndex=id=>GENS.findIndex(([a,b])=>id>=a&&id<=b);
export const generation=id=>{const i=Math.max(0,genIndex(id));return {number:i+1,region:GENS[i][2]}};
export function readShared(){const m=location.hash.match(/coleccion=([A-Za-z0-9_-]+)/);if(!m)return null;try{const raw=atob(m[1].replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-m[1].length%4)%4));const h=raw.match(/^v2\|(all|1|0)\|(all|[0-8])\|/);if(!h)return null;const bits=raw.slice(h[0].length),ids=[];for(let i=0;i<TOTAL;i++)if(bits.charCodeAt(i>>3)&(1<<(i&7)))ids.push(i+1);return{ids,tab:h[1],gen:h[2]}}catch{return null}}
