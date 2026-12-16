import { create } from 'zustand';
import { KEY } from '../data/pokemon.js';
function readInitial(){try{return JSON.parse(localStorage.getItem(KEY))||{i:1,v:{},hidden:{},deleted:{},g:1}}catch{return {i:1,v:{},hidden:{},deleted:{},g:1}}}
export const usePokemonStore=create((set)=>({
 data:readInitial(),
 save:(next)=>set({data:typeof next==='function'?next(usePokemonStore.getState().data):next})
}));
usePokemonStore.subscribe(({data})=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(error){console.warn('No se pudo guardar el progreso local',error)}});
