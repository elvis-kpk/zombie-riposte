// Ce qui se vend et ce que rapportent les pubs. Tout est ici : prix, limites par jour, chances de la roue.
// Deux branchements à faire quand le jeu sera en ligne :
//  CAISSE.payer(offre)  -> ouvre le paiement et rend true quand LE SERVEUR a confirmé l'argent reçu
//  REGIE.montrer(place) -> passe la pub et rend true si elle a été vue en entier (branché sur AdMob dans l'application)
import {memoire} from './memoire.js';
// mode créateur : sept touches sur le numéro de version, dans l'Aide. Aucune vraie pub sur cet appareil (Google interdit de regarder les siennes).
export const createur=()=>memoire.getItem('rends-createur')==='1';
export const basculerCreateur=()=>{memoire.setItem('rends-createur',createur()?'0':'1');avis(createur()?'Mode créateur : pas de vraies pubs sur ce téléphone.':'Mode créateur coupé : les pubs sont de retour.')};
export const CAISSE={payer:null},REGIE={montrer:null};
export const PACKS=[{id:'p100',f:100,n:100},{id:'p250',f:250,n:275},{id:'p500',f:500,n:600},{id:'p1000',f:1000,n:1300,mot:'+30 %'},{id:'p2500',f:2500,n:3600},{id:'p6500',f:6500,n:10000,mot:'Le meilleur prix'}];
export const JOURS=30,PRIME=60,PREMIUM={prem:{id:'prem',nom:'Premium',f:1000,plus:['Plus aucune pub : tu te relèves, tu doubles et tu tournes la roue sans attendre',`${PRIME} pièces offertes chaque jour`]},premor:{id:'premor',nom:'Premium Or',f:1250,bon:1,plus:['Tout le Premium','Une tenue légendaire de ton choix, à garder pour toujours']}};
export const LIMITES={roue:3,double:5},RELEVE=80;   // pubs par jour ; prix en pièces pour se relever sans pub
export const ROUE=[{t:'or',n:20,p:30},{t:'or',n:100,p:12},{t:'or',n:40,p:22},{t:'trainee',p:9},{t:'or',n:60,p:16},{t:'tenue',p:4},{t:'or',n:200,p:6},{t:'leg',p:1}];
export const tirer=()=>{let r=Math.random()*100;for(let i=0;i<ROUE.length;i++)if((r-=ROUE[i].p)<0)return i;return 0};
export const TRAINEES=[{id:'menthe',nom:'Menthe',q:'#5fe3a0',prix:120},{id:'ocean',nom:'Océan',q:'#38a8ff',prix:150},{id:'rose',nom:'Rose',q:'#ff7ac0',prix:200},{id:'braise',nom:'Braise',q:'#ff6a20',prix:300},{id:'neon',nom:'Néon',q:'#c04aff',prix:400},{id:'arc',nom:'Arc-en-ciel',q:'arc',prix:600}];
export const fr=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
// montre une pub ; sans régie branchée, un écran d'essai de quatre secondes prend sa place
// dans l'application Android, PubAndroid (PubAndroid.java) passe la vraie pub puis répond par finPub(numéro, 'vue' | 'fermee' | 'vide')
const attente=new Map;let numero=0;
if(window.PubAndroid){window.finPub=(n,r)=>{attente.get(n)?.(r);attente.delete(n)};REGIE.montrer=place=>new Promise(ok=>{const n=++numero,h=setTimeout(()=>window.finPub(n,'vide'),12000);attente.set(n,r=>{clearTimeout(h);if(r==='vide')avis('Pas de pub disponible. Vérifie ta connexion et réessaie.');ok(r==='vue')});window.pubOuverte=k=>{if(k===n)clearTimeout(h)};window.PubAndroid.montrer(n,String(place))})}
function avis(t){document.querySelector('#avisPub')?.remove();const d=document.createElement('div');d.id='avisPub';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3200)}
export async function pub(place){if(REGIE.montrer&&!createur())try{return await REGIE.montrer(place)}catch{return false}
 return new Promise(ok=>{const d=document.createElement('div');d.id='pub';d.innerHTML='<p>Ton cadeau arrive</p><b>4</b><span>Pas de pub dans cette version : attends quelques secondes.</span><button>Passer sans cadeau</button>';document.body.append(d);let n=4;const fin=v=>{clearInterval(h);d.remove();ok(v)},h=setInterval(()=>{if(document.hidden)return;d.querySelector('b').textContent=--n;if(n<=0)fin(true)},1000);d.querySelector('button').onclick=()=>fin(false)})}
export async function payer(o){if(!CAISSE.payer)return null;try{return await CAISSE.payer(o)}catch{return false}}
