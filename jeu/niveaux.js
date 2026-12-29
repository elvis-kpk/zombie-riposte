import {CORPS} from './corps.js';import {LIEUX} from './lieux.js';
// Mode Étoiles : 60 niveaux, six mondes de dix. Chaque niveau est plus dur que le précédent et finit par son propre boss.
export const MONDES=['La route perdue','Les lieux oubliés','Le bout du monde','Sous la terre','Les terres sauvages','La nuit rouge'];
const ZO=[[],[2],[2,3],[2,3,4],[2,3,5],[2,3,4,5]];
// boss : nom, genre de corps (anim.js), hauteur en mètres, vitesse, attaques, pouvoir, ce qui tombe ou coule (feu, venin, roc), couleur de l'aura. Son corps : boss/bNN.bin
const b=(nom,g,h,v,att,p='',f='feu',aura='')=>({nom,g,h,v,att:att.split(' '),p,f,aura});
export const CHEFS=[
 b('Le Pneu enragé','bip',2.9,2.1,'charge'),
 b('La Poubelle vorace','bip',3.1,2,'saut'),
 b('Le Grand Échalas','bip',4.4,2.1,'faux'),
 b('La Boule de zombies','boule',3.1,2.5,'charge saut'),
 b('Le Camion-mâchoire','roues',3.1,2.4,'charge cri','','roc'),
 b('Le Cerf de minuit','quad',3.7,2.5,'charge faux','','feu','#8ac8ff'),
 b('Le Cochon cuirassé','quad',2.6,2.4,'charge saut','','roc'),
 b('La Veuve au crâne','multi',2.7,2.5,'saut appel','','venin','#b48aff'),
 b('Le Grand Cône','multi',3,2.1,'toupie charge','','roc'),
 b('Le Roi du bitume','bip',4,2.2,'fissure charge saut','','roc','#ffb060'),
 b('La Pompe vivante','bip',3.4,2.1,'salve charge','trainee','feu','#ff8a2a'),
 b('Le Scaphandre','bip',3.5,2,'salve saut','bouclier','venin','#5ad8ff'),
 b('La Bougie hurlante','saute',3.8,2.3,'cri pluie','trainee','feu','#ffb82a'),
 b('La Grande Faucheuse','vole',3.8,2.4,'faux ombre','','feu','#8a7ad0'),
 b('Tête de scie','bip',3.7,2.3,'toupie faux','rage','roc'),
 b('Le Bonhomme de givre','bip',3.7,2,'salve pluie','bouclier','roc','#bfefff'),
 b('Le Coffre affamé','saute',2.9,2.4,'saut charge salve','','roc','#ffd23f'),
 b('Le Champignon furieux','bip',3.2,2.2,'pluie saut','trainee','venin','#ff9a7a'),
 b('L’Ombre','vole',3.7,2.6,'ombre faux charge','double','feu','#a05aff'),
 b('La Mante dorée','multi',3.7,2.6,'faux saut appel','horde','venin','#ffd23f'),
 b('Grosse Caisse','bip',3.6,2.2,'cri appel fissure','horde','feu','#ff2f8f'),
 b('Le Viking mort','bip',3.7,2.3,'faux charge fissure','rage','roc'),
 b('La Chauve-souris','ailes',3.4,2.8,'ombre salve cri','vite','venin','#b48aff'),
 b('Le Crabe de fer','multi',2.6,2.6,'charge toupie saut','bouclier','roc'),
 b('Le Corbeau de malheur','bip',3.7,2.6,'pluie ombre charge','vite','roc','#5a6ac0'),
 b('La Poupée cassée','bip',3.6,2.5,'toupie cri ombre','double','feu','#ff8ad0'),
 b('Le Pingouin-roi','bip',3.6,2.2,'charge salve fissure','bouclier','roc','#9fe4ff'),
 b('Le Porc-épic','quad',3,2.5,'salve charge toupie','rage','roc'),
 b('Le Cercueil ambulant','bip',3.6,2.2,'appel ombre cri','horde','venin','#8affc8'),
 b('Le Scorpion de braise','multi',3.3,2.6,'saut pluie fissure','trainee','feu','#ff6a1a'),
 b('La Pelleteuse','roues',3.5,2.5,'fissure charge faux','double','roc','#ffd020'),
 b('Le Robot soudeur','roues',3.7,2.6,'salve toupie charge','trainee','feu','#ffb82a'),
 b('La Pieuvre des égouts','multi',3.3,2.4,'pluie toupie cri','regen','venin','#5affb0'),
 b('Les Jumeaux cousus','bip',3.8,2.4,'faux charge saut salve','double','venin','#c8ff8a'),
 b('Le Minotaure','bip',4,2.5,'charge faux fissure','rage','roc','#ff8a4a'),
 b('Monsieur Citrouille','bip',3.9,2.4,'pluie appel faux salve','horde','feu','#ffa030'),
 b('La Dame de cristal','vole',4,2.5,'salve ombre pluie cri','bouclier','roc','#e08aff'),
 b('Le Ver de chantier','glisse',4,2.5,'fissure saut ombre','regen','roc','#ffc080'),
 b('Le Poisson-lanterne','bip',3.8,2.4,'ombre pluie charge salve','vite','venin','#5affe0'),
 b('Le Roi squelette','bip',4.1,2.4,'appel faux pluie fissure','horde','feu','#ff7a1a'),
 b('Le Bélier maudit','quad',3.2,2.8,'charge fissure cri saut','rage','roc','#fff0c0'),
 b('Le Colosse de pierre','bip',4.6,2.1,'fissure saut pluie cri','regen','roc','#5affe0'),
 b('Le Cavalier d’os','quad',4.2,2.8,'charge faux salve appel','double','feu','#ff5a3a'),
 b('La Plante carnivore','saute',4,2.4,'salve pluie faux appel','trainee','venin','#ff8ab8'),
 b('Le Cow-boy fantôme','vole',3.9,2.7,'salve ombre charge toupie','vite','roc','#8affd0'),
 b('L’Enclume','bip',3.9,2.3,'fissure saut faux pluie','trainee','feu','#ff6a1a'),
 b('Le Papillon de nuit','ailes',4,2.8,'cri salve pluie ombre','double','venin','#a0a0ff'),
 b('L’Arbre qui marche','bip',4.7,2.2,'fissure faux appel pluie','regen','venin','#a0ff6a'),
 b('Le Dragon bossu','quad',4.1,2.7,'salve charge pluie saut','trainee','feu','#ff8a2a'),
 b('Le Serpent-roi','glisse',4.2,2.7,'salve faux ombre fissure','regen','venin','#5affe0'),
 b('Le Bourreau','bip',4.3,2.6,'faux charge fissure saut','rage','feu','#ff3048'),
 b('Le Clown de minuit','bip',4.2,2.8,'toupie salve pluie ombre','double','venin','#ff5ab8'),
 b('Le Vampire','bip',4.2,2.8,'ombre faux salve appel cri','regen','feu','#ff3050'),
 b('La Mère des œufs','multi',4.1,2.7,'appel pluie saut toupie','horde','venin','#c8ff8a'),
 b('L’Hydre','quad',4.2,2.7,'salve pluie charge cri fissure','regen','venin','#8aff6a'),
 b('Le Grand Œil','vole',4.3,2.7,'salve cri ombre pluie toupie','bouclier','feu','#ffd060'),
 b('Le Cyclope','bip',4.8,2.6,'fissure faux charge saut pluie','rage','roc','#ffb060'),
 b('La Reine rouge','glisse',4.4,2.8,'faux cri ombre salve pluie','trainee','feu','#ff3a4a'),
 b('Le Titan d’acier','bip',4.9,2.6,'salve saut charge toupie fissure','bouclier','roc','#22e6ff'),
 b('Le Roi de la nuit rouge','bip',5.4,2.8,'pluie faux ombre cri appel salve fissure','roi','feu','#ff2030')];
CHEFS.forEach((c,i)=>{const[H,L]=CORPS[i];c.e=Math.min(c.h/H,(c.h*1.15+.4)/L);c.r=Math.round(Math.max(.75,Math.min(1.35,L*c.e*.27))*100)/100});
// une arme nouvelle presque à chaque niveau jusqu'au 48
const NEUF=['batte','boomerang','fusil','pistolet','pompe','mitraillette','lgrenade','arbalete','molotov','sabre','roquette','tronco','drone','glace','foudre','tourelle','gatling','flamme','mines','bulles','retrecir','lpasteque','czombie','disco','canard','trounoir','sifflet','ruche','poulets','piano','artifice'];
const RARE={32:'laser',35:'marteau',38:'corne',41:'sceptre',44:'satellite',47:'trident'};
const auto=(m,x,z,c)=>c?{m,x,z,rot:Math.PI/2,l:2.1,p:1}:{m,x,z,rot:0,l:1,p:2.1},tas=(x,z)=>({m:'caisses',x,z,rot:0,l:.7,p:1.42}),bus=(x,z)=>({m:'bus',x,z,rot:Math.PI/2,l:3.1,p:1.1,e:.7});
const V='voiture',X='taxi',PLANS=[()=>[auto(V,-2.7,-3.1,1),tas(3.1,1.2)],()=>[auto(V,-2.7,-3.1,1),tas(3.1,.3),auto(X,-3.6,3.6)],()=>[bus(0,-1.2)],()=>[tas(-2.6,-3.4),tas(2.6,-3.4),auto(X,0,2.6,1)],()=>[auto(V,-2.9,-3.4,1),auto(X,3.5,-1.6),tas(-3.2,2.6)],
 ()=>[auto(X,2.7,-3.2,1),tas(-3,.6)],()=>[tas(0,-3.6),auto(V,-3.4,.8),auto(X,3.4,.8)],()=>[bus(-1.6,-3.6),tas(2.9,1.6)],()=>[auto(V,0,-3.4,1),tas(-3.1,1.6),tas(3.1,1.6)],()=>[bus(1.4,1.2),tas(-2.8,-3.4)]];
const mn=s=>s<60?s+' secondes':s%60?`${s/60|0} min ${s%60} s`:`${s/60} minutes`,oui=f=>P=>f(P)?1:0;
// troisième étoile : un défi différent d'un niveau à l'autre
const DEFIS=[i=>{const n=3+(i>18)+(i>40);return['Toucher '+n+' zombies d’un coup',P=>P.stat.multi,n]},i=>{const n=2+(i>25)+(i>45);return[`Attraper ${n} objets au vol`,P=>P.stat.attrapes,n]},
 i=>['Ne perdre aucun cœur',oui(P=>!P.stat.perdus),1,P=>P.stat.perdus?'−'+P.stat.perdus:''],i=>{const s=Math.round((95+i*2.6)/10)*10;return[`Gagner en moins de ${mn(s)}`,oui(P=>P.t<=s),1,P=>mn(Math.ceil(P.t))]},
 i=>{const n=2+(i>12)+(i>34);return[`Prendre ${n} armes différentes`,P=>P.stat.prises.size,n]},()=>['Ne pas se laisser toucher par le boss',oui(P=>!P.stat.bt),1,P=>P.stat.bt?P.stat.bt+' fois':'']];
const FIXES=[['Frapper 4 zombies à la batte',P=>P.stat.batte,4],['Attraper 2 objets au vol',P=>P.stat.attrapes,2],['Toucher 3 zombies d’un coup',P=>P.stat.multi,3],['Renvoyer ou attraper 4 objets',P=>P.stat.attrapes+P.stat.renvoyes,4],['Prendre 2 armes différentes',P=>P.stat.prises.size,2]];
const COUT={m:1,c:1.35,g:2.3},SENS=['mmcm','mcmc','mmmg','cmcg','mmmm','ccmc','gmmg','mcgm'];
// budget de zombies d'une vague : monte à chaque niveau
function vague(i,k,nb){let r=(2.3+i*.135+k*(.7+i*.01));const S=SENS[(i*3+k)%SENS.length];let s=[],n=0;while(r>.5&&n<16){let c=S[n%S.length];if(i<2&&c==='g'||i<1)c='m';if(COUT[c]>r+.6)c='m';s.push(c);r-=COUT[c];n++}return s.join(' ')}
const DOUX={15:.85,18:.8,23:.8,33:.7,39:.8,44:.65,49:.55,50:.85,52:.82,54:.82,56:.62,58:.55,59:.65,60:.62};
export const NIVEAUX=LIEUX.map(({nom},i)=>{const mo=i/10|0,nb=2+(i>4)+(i>29),arme=NEUF[i]||RARE[i]||'',av=NEUF.slice(0,Math.min(i,31)).concat(Object.keys(RARE).filter(k=>+k<i).map(k=>RARE[k])),rec=av.slice(-9).filter(k=>k!=='drone'),au=j=>arme&&j%2===0?arme:rec.length?rec[(i*5+j*4)%rec.length]:'batte';
 const vagues=Array.from({length:nb},(_,k)=>vague(i,k,nb));vagues.push(i>7?'B '+vague(i>>1,0,1):'B');
 return{nom,num:i,lieu:LIEUX[i],monde:mo,zones:ZO[mo],dif:Math.min(12,i/4.9|0),amb:['jour','soir','nuit'][LIEUX[i].lum],arme,obst:PLANS[i<5?i:(i*3+mo)%10](),vagues,armes:vagues.map((_,j)=>au(j)),reserve:[arme,...rec.slice(-5)].filter(Boolean),pluie:i<2?['cone','cone','bouclier']:i<6?['cone','bouclier','baril']:['cone','bouclier','baril','grenade','chariot'],lance:vagues.map((_,j)=>Math.min(7,1+((i+j*2)/9|0)+(i>1))),
  dz:{pv:i>=52?2:i>=24?1:0,v:1+i*.0065},boss:Math.round((7+i*1.2+i*i*.017)*(DOUX[i+1]||1)),chef:CHEFS[i],defi:FIXES[i]||DEFIS[(i*5+mo)%6](i)}});
