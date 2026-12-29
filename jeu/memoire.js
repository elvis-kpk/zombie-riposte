// Mémoire du navigateur, avec repli si elle est interdite.
const sur=n=>{let r={};try{const m=window[n];m.setItem('_','1');m.removeItem('_');return m}catch{return{getItem:k=>r[k]??null,setItem:(k,v)=>{r[k]=v},removeItem:k=>{delete r[k]}}}};
export const memoire=sur('localStorage'),passage=sur('sessionStorage');
