export const TOTAL=1025;
export const KEY='pokemor-v1';
export const GENS=[[1,151,'Kanto'],[152,251,'Johto'],[252,386,'Hoenn'],[387,493,'Sinnoh'],[494,649,'Teselia'],[650,721,'Kalos'],[722,809,'Alola'],[810,905,'Galar'],[906,1025,'Paldea']];
const TYPES={normal:'Normal',fire:'Fuego',water:'Agua',electric:'Eléctrico',grass:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
export const art=id=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
export const nextVisible=(start,hidden={},deleted={})=>{let id=start;while(id<=TOTAL&&(hidden?.[id]===1||deleted?.[id]===1))id++;return id};
export const previousVisible=(start,hidden={},deleted={})=>{let id=start;while(id>=1&&(hidden?.[id]===1||deleted?.[id]===1))id--;return id>=1?id:start};
export const genIndex=id=>GENS.findIndex(([a,b])=>id>=a&&id<=b);
export const generation=id=>{const i=Math.max(0,genIndex(id));return {number:i+1,region:GENS[i][2]}};
const cache=new Map(),requestQueue=[];let activeRequests=0;const MAX_REQUESTS=6;
function requestJson(url){return new Promise((resolve,reject)=>{requestQueue.push(async()=>{activeRequests++;try{const response=await fetch(url);if(!response.ok)throw new Error(`HTTP ${response.status}`);resolve(await response.json())}catch(error){reject(error)}finally{activeRequests--;if(requestQueue.length)requestQueue.shift()()}});if(activeRequests<MAX_REQUESTS&&requestQueue.length)requestQueue.shift()()})}
export async function getPokemon(id){if(cache.has(id))return cache.get(id);const p=Promise.all([requestJson(`https://pokeapi.co/api/v2/pokemon-species/${id}`),requestJson(`https://pokeapi.co/api/v2/pokemon/${id}`)]).then(([s,p])=>({name:s.names.find(x=>x.language.name==='es')?.name||s.name,genus:s.genera.find(x=>x.language.name==='es')?.genus||'',types:p.types.map(x=>TYPES[x.type.name]||x.type.name)})).catch(()=>({name:`Pokémon #${id}`,genus:'',types:[]}));cache.set(id,p);return p}
export function readShared(){const m=location.hash.match(/coleccion=([A-Za-z0-9_-]+)/);if(!m)return null;try{const raw=atob(m[1].replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-m[1].length%4)%4));const h=raw.match(/^v2\\|(all|1|0)\\|(all|[0-8])\\|/);if(!h)return null;const bits=raw.slice(h[0].length),ids=[];for(let i=0;i<TOTAL;i++)if(bits.charCodeAt(i>>3)&(1<<(i&7)))ids.push(i+1);return{ids,tab:h[1],gen:h[2]}}catch{return null}}
