// Parties en équipe côté joueur : la liaison, la copie de la partie, et son propre personnage qui réagit sans attendre le serveur.
import * as R from './regles.js';import {lire,lisser} from './etat.js';import {jeton} from './reseau.js';
export const EQ={w:null,salle:null,moi:0,P:null,gel:0,coupe:0};export const SIGNES=['Par ici !','À l’aide !','Bravo !','Merci !'];
const maint=()=>performance.now();let sur={},dem=null,essais=0,voulu=0,seq=0,envoye='',dernier=0,acc=0,ex=0,ez=0,hist=[];const heures=new Map;
export const brancherEquipe=f=>{sur=f},dire=o=>{if(EQ.w?.readyState===1)EQ.w.send(JSON.stringify(o))};
export function entrer(d){quitterEquipe();dem=d;essais=0;voulu=1;ouvrir()}
export function quitterEquipe(){voulu=0;const w=EQ.w;EQ.w=null;if(w){if(w.readyState===1)w.send('{"c":"sort"}');w.close()}EQ.salle=EQ.P=null;EQ.gel=EQ.coupe=0}
function ouvrir(){const u=new URL('ws',location.href);u.protocol=u.protocol==='https:'?'wss:':'ws:';u.search=u.hash='';let w;try{w=EQ.w=new WebSocket(u)}catch{voulu=0;return sur.perdu('')}
 w.onopen=()=>w.send(JSON.stringify({c:'entre',j:jeton(),...dem}));w.onmessage=m=>{if(EQ.w===w)recu(JSON.parse(m.data))};
 w.onclose=()=>{if(EQ.w!==w)return;EQ.w=null;if(!voulu)return;if(EQ.salle&&essais<9){essais++;EQ.coupe=1;dem={...dem,mode:'code',code:EQ.salle.code};setTimeout(()=>voulu&&!EQ.w&&ouvrir(),Math.min(2500,350*essais))}else{voulu=0;EQ.salle=null;sur.perdu(essais?'La liaison est perdue.':'')}}}
function copie(e){const P=R.partie('equipe',[]);P.NS=[];P.O=[];P.sou=null;P.neuf=i=>{const s=EQ.salle?.joueurs.find(j=>j.i===i)?.soutien;return{x:0,z:0,r:0,vx:0,vz:0,pv:3,pvm:3,coup:-9,tir:-9,inv:0,o:null,lance:-9,attr:-9,i,f:{},loin:R.LOIN,evo:{},ni:{},sou:R.SOUTIENS[s]?{k:s,j:0,n:0}:null,tues:0}};lire(P,e,R.ouvrir,maint());for(const h of P.NS)if(h)h.loin=R.LOIN+(h.f.bras?1.3:0);hist=[];heures.clear();ex=ez=0;envoye='';R.tour(P,P.NS[EQ.moi]);return P}
function recu(d){const P=EQ.P;switch(d.c){
 case'salle':EQ.salle=d;EQ.moi=d.moi;essais=0;EQ.coupe=0;sur.salle(d);break;
 case'debut':EQ.gel=0;EQ.P=copie(d.e);sur.debut(EQ.P);break;
 case'd':if(!P)break;lire(P,d,R.ouvrir,maint());for(const h of P.NS)if(h)h.loin=R.LOIN+(h.f.bras?1.3:0);R.tour(P,P.NS[EQ.moi]);recaler(P.NS[EQ.moi]);if(d.ev)sur.evts(d.ev);break;
 case'choix':EQ.gel=1;if(P)sur.choix(d);break;case'suite':EQ.gel=0;hist=[];if(P)sur.suite();break;case'fin':EQ.gel=0;if(P)sur.fin(d);break;case'e':if(P)sur.signe(d);break;
 case'sorti':case'non':quitterEquipe();sur.perdu(d.m||'L’équipe est repartie sans toi.')}}
// où étais-je quand le serveur a pris cette photo ? L'écart est rattrapé en douceur.
function recaler(N){const s=heures.get(N?.seq);if(s==null||N.age==null||hist.length<2)return;const t=s+N.age;let i=hist.length-1;while(i>0&&hist[i].t>t)i--;const a=hist[i],b=hist[i+1]||a,u=b===a?0:Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t)));if(t<hist[0].t)return;const dx=N.X-(a.x+(b.x-a.x)*u),dz=N.W-(a.z+(b.z-a.z)*u),d=Math.hypot(dx,dz);EQ.ecart=d;if(d>3.2){decaler(N,dx,dz);ex=ez=0}else if(d<.05)ex=ez=0;else{ex=dx;ez=dz}}
const decaler=(N,x,z)=>{N.x+=x;N.z+=z;for(const h of hist){h.x+=x;h.z+=z}};
export function pasEquipe(dt,ix,iz,feu){const P=EQ.P,t=maint(),N=P.NS[EQ.moi],libre=R.vivant(N)&&!P.fin&&!EQ.gel;const av=P.NS.map(h=>h&&[h.x,h.z]);lisser(P,t,libre?N:null);
 for(const h of P.NS)if(h&&h!==N){const k=Math.min(1,dt*12),a=av[h.i];h.vx+=((h.x-a[0])/dt-h.vx)*k;h.vz+=((h.z-a[1])/dt-h.vz)*k}
 R.tour(P,N);if(libre){acc=Math.min(.1,acc+dt);while(acc>=1/60){acc-=1/60;R.bouger(P,N,1/60,ix,iz)}const k=Math.min(1,dt*9);decaler(N,ex*k,ez*k);ex-=ex*k;ez-=ez*k;hist.push({t,x:N.x,z:N.z});while(hist.length>2&&hist[0].t<t-1500)hist.shift()}else{hist=[];N.vx=N.vz=0;ix=iz=0}
 const x=Math.round(ix*100)/100,z=Math.round(iz*100)/100,c=[x,z,feu?1:0].join();if(c!==envoye&&t-dernier>22||t-dernier>60){envoye=c;dernier=t;heures.set(++seq,t);if(heures.size>120)heures.delete(heures.keys().next().value);dire({c:'i',s:seq,x,z,f:feu?1:0})}}
// un geste part toujours avec la direction du moment
export const geste=c=>{dernier=0;dire({c})};
