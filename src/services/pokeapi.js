import {TOTAL} from '../data/pokemon.js';
const TYPES={normal:'Normal',fire:'Fuego',water:'Agua',electric:'Eléctrico',grass:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
export const art=id=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
export const nextVisible=(start,hidden={},deleted={})=>{let id=start;while(id<=TOTAL&&(hidden?.[id]===1||deleted?.[id]===1))id++;return id};
export const previousVisible=(start,hidden={},deleted={})=>{let id=start;while(id>=1&&(hidden?.[id]===1||deleted?.[id]===1))id--;return id>=1?id:start};
export const genIndex=id=>GENS.findIndex(([a,b])=>id>=a&&id<=b);
export const generation=id=>{const i=Math.max(0,genIndex(id));return {number:i+1,region:GENS[i][2]}};
const cache=new Map(),requestQueue=[];let activeRequests=0;const MAX_REQUESTS=6;
function requestJson(url){return new Promise((resolve,reject)=>{requestQueue.push(async()=>{activeRequests++;try{const response=await fetch(url);if(!response.ok)throw new Error(`HTTP ${response.status}`);resolve(await response.json())}catch(error){reject(error)}finally{activeRequests--;if(requestQueue.length)requestQueue.shift()()}});if(activeRequests<MAX_REQUESTS&&requestQueue.length)requestQueue.shift()()})}
export async function getPokemon(id){if(cache.has(id))return cache.get(id);const p=Promise.all([requestJson(`https://pokeapi.co/api/v2/pokemon-species/${id}`),requestJson(`https://pokeapi.co/api/v2/pokemon/${id}`)]).then(([s,p])=>({name:s.names.find(x=>x.language.name==='es')?.name||s.name,genus:s.genera.find(x=>x.language.name==='es')?.genus||'',types:p.types.map(x=>TYPES[x.type.name]||x.type.name)})).catch(()=>({name:`Pokémon #${id}`,genus:'',types:[]}));cache.set(id,p);return p}
