// Classement en ligne. Sans serveur (page privée, hors connexion), le jeu marche et garde les records sur l'appareil.
import {memoire} from './memoire.js';
let moi=memoire.getItem('rends-joueur');if(!/^[0-9a-f]{32}$/.test(moi||'')){moi=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');memoire.setItem('rends-joueur',moi)}
export const jeton=()=>moi;
export const net={ok:false,jour:new Date().toISOString().slice(0,10)};
async function appel(ch,corps){const r=await fetch('api/'+ch,{method:corps?'POST':'GET',headers:corps?{'Content-Type':'application/json'}:{},body:corps?JSON.stringify({j:moi,...corps}):undefined,signal:AbortSignal.timeout(6000)});const d=await r.json();if(!r.ok)throw Error(d.erreur||'erreur');return d}
export async function verifier(){try{const d=await appel('etat');net.ok=d.ok===true;if(/^\d{4}-\d\d-\d\d$/.test(d.jour))net.jour=d.jour}catch{net.ok=false}return net.ok}
export const debut=mode=>appel('debut',{mode}),envoyer=d=>appel('fin',d),classement=d=>appel('classement',d),signaler=d=>appel('signaler',d);
export const PAYS='CI SN ML BF GN TG BJ NE GH NG CM GA CG CD MR GM GW SL LR CV MA DZ TN LY EG SD SS ET ER DJ SO KE UG RW BI TZ MG MU KM SC MZ ZM ZW MW AO NA BW ZA LS SZ TD CF GQ ST FR BE CH LU MC DE AT NL GB IE ES PT IT GR MT CY DK SE NO FI IS EE LV LT PL CZ SK HU RO BG HR SI RS BA ME MK AL XK MD UA BY RU GE AM AZ TR IL PS LB SY JO IQ IR KW SA AE QA BH OM YE KZ UZ TM KG TJ AF PK IN NP BT BD LK MV CN HK MO TW JP KR KP MN VN LA KH TH MM MY SG ID PH BN TL AU NZ PG FJ WS TO VU SB US CA MX GT BZ SV HN NI CR PA CU JM HT DO PR BS BB TT GY SR CO VE EC PE BO PY UY CL AR BR RE GP MQ GF YT NC PF'.split(' ');
const noms=(()=>{try{return new Intl.DisplayNames('fr',{type:'region'})}catch{return{of:x=>x}}})();export const nomPays=c=>noms.of(c)||c;
export const paysProbable=()=>{for(const l of navigator.languages||[]){const m=/-([A-Z]{2})$/.exec(l);if(m&&PAYS.includes(m[1]))return m[1]}return'CI'};
