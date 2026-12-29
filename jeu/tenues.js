// Tenues de Nora : des couleurs et une coiffe, jamais de puissance. « prix » en pièces ; les légendaires coûtent 3 000 pièces.
import * as T from './three.module.js';
// rar : 0 commune, 1 rare, 2 épique, 3 légendaire (armure complète « lg », ailes ou disque « ai », mouvement « bat »)
export const RARETES=['Commune','Rare','Épique','Légendaire'];
export const TENUES=[
 {id:'phenix',nom:'Phénix',rar:3,prix:3000,bat:1,note:'Ailes de feu qui battent, traînée de flammes, danse',veste:'#d9341c',echarpe:'#ffc933',pantalon:'#6a1a1c',sac:'#ff8a1f',aura:['#ffe066','#ff8a2a','#ff4a1a'],sol:'#ff7a2a'},
 {id:'galaxie',nom:'Galaxie',rar:3,prix:3000,bat:2,orbite:['planete',3],note:'Casque de Saturne, étoiles qui tournent, trois planètes',veste:'#efeaff',echarpe:'#ffd23f',pantalon:'#3a2590',sac:'#8a4ae8',aura:['#ff7ae0','#7ad8ff','#fff3c0'],sol:'#c06aff'},
 {id:'dragon',nom:'Dragonne',rar:3,prix:3000,bat:1,note:'Ailes de dragon, queue, griffes et braises',veste:'#1f9e6b',echarpe:'#ff5a2a',pantalon:'#0d4b45',sac:'#0f6a58',aura:['#ff8a2a','#ffcf3a','#5affa0'],sol:'#35d08a'},
 {id:'soleil',nom:'Reine du soleil',rar:3,prix:3000,bat:2,note:'Haute couronne, grand collier, soleil d’or qui tourne',veste:'#ffbf2a',echarpe:'#12b5a8',pantalon:'#2a1c34',sac:'#d9941a',aura:['#ffe89a','#ffc62e','#ffffff'],sol:'#ffc62e'},
 {id:'ronin',nom:'Ronin néon',rar:3,prix:3000,bat:3,note:'Armure de néon, masque et deux sabres de lumière',veste:'#2a2450',echarpe:'#ff2f8f',pantalon:'#16152c',sac:'#241f4a',aura:['#22e6ff','#ff2f8f'],sol:'#22e6ff'},
 {id:'givre',nom:'Reine du givre',rar:3,prix:3000,bat:1,orbite:['eclat',5],note:'Couronne et ailes de cristal, neige autour d’elle',veste:'#bfe6fb',echarpe:'#ffffff',pantalon:'#4a86c8',sac:'#8cc8ee',aura:['#ffffff','#9fe4ff'],sol:'#7fdcff'},
 {id:'doree',nom:'Tout en or',rar:2,prix:2000,veste:'#f0b62c',echarpe:'#fff3c0',pantalon:'#b87f18',sac:'#ffd95a',coiffe:'couronne',trace:'#ffe066'},
 {id:'reine',nom:'Reine',rar:2,prix:1500,veste:'#8b46d8',echarpe:'#ffd23f',pantalon:'#4d2a86',sac:'#ffd23f',coiffe:'couronne',trace:'#ffd23f'},
 {id:'licorne',nom:'Licorne',rar:2,prix:1200,veste:'#ff8fd0',echarpe:'#7fdcff',pantalon:'#c9b3ff',sac:'#fff1b0',coiffe:'licorne',trace:'arc'},
 {id:'diable',nom:'Diablesse',rar:2,prix:1200,veste:'#b5121f',echarpe:'#ffb03a',pantalon:'#3a1424',sac:'#5a1020',coiffe:'cornes',trace:'#ff5a20'},
 {id:'robot',nom:'Robot',rar:2,prix:900,veste:'#d5dfee',echarpe:'#38d5ff',pantalon:'#6f7f9c',sac:'#ff8a2a',coiffe:'robot',trace:'#38d5ff'},
 {id:'viking',nom:'Viking',rar:1,prix:700,veste:'#7a8bab',echarpe:'#b5713a',pantalon:'#6b4a34',sac:'#c23a2c',coiffe:'viking'},
 {id:'cow',nom:'Far West',rar:1,prix:500,veste:'#c98a3f',echarpe:'#e8392c',pantalon:'#3f6ea8',sac:'#8a5528',coiffe:'cow'},
 {id:'ninja',nom:'Ninja',rar:1,prix:350,veste:'#30344c',echarpe:'#e8392c',pantalon:'#22253a',sac:'#5a6078',coiffe:'ninja'},
 {id:'supporter',nom:'Supporter',rar:1,prix:100,pays:1,coiffe:'casquette'},
 {id:'lagune',nom:'Lagune',rar:0,prix:150,veste:'#1f9fd0',echarpe:'#ffd23f',pantalon:'#e8eef7',sac:'#ff6a3d'},
 {id:'menthe',nom:'Menthe',rar:0,prix:150,veste:'#35c98a',echarpe:'#ff6fae',pantalon:'#4a3566',sac:'#f5f7ff'},
 {id:'base',nom:'Nora',rar:0,prix:0,veste:'#e8452c',echarpe:'#2fb5a6',pantalon:'#33427a',sac:'#f2b52a'}];
const EQUIPES={CI:['#ff8a1f','#f7f7f7','#1f9e57'],SN:['#1f9e57','#ffd23f','#d9292b'],ML:['#1f9e57','#ffd23f','#d9292b'],BF:['#d9292b','#ffd23f','#1f9e57'],GN:['#d9292b','#ffd23f','#1f9e57'],TG:['#1f9e57','#ffd23f','#d9292b'],BJ:['#1f9e57','#ffd23f','#d9292b'],NE:['#ff8a1f','#f7f7f7','#1f9e57'],GH:['#d9292b','#ffd23f','#1f7a47'],NG:['#1a9a50','#f7f7f7','#1a9a50'],CM:['#1f9e57','#ffd23f','#d9292b'],GA:['#1f9e57','#ffd23f','#2f6fd0'],CG:['#1f9e57','#ffd23f','#d9292b'],CD:['#2f8fe0','#ffd23f','#d9292b'],MA:['#c8242c','#1f7a47','#c8242c'],DZ:['#1f8a4c','#d9292b','#f7f7f7'],TN:['#d9292b','#f7f7f7','#d9292b'],EG:['#d9292b','#f7f7f7','#24242c'],ZA:['#1f8a5a','#ffd23f','#24242c'],FR:['#2347a8','#f7f7f7','#d9292b'],BE:['#24242c','#ffd23f','#d9292b'],CH:['#d9292b','#f7f7f7','#d9292b'],DE:['#24242c','#ffd23f','#d9292b'],IT:['#1f8a4c','#f7f7f7','#d9292b'],ES:['#d9292b','#ffd23f','#d9292b'],PT:['#1f7a47','#ffd23f','#d9292b'],GB:['#22407f','#f7f7f7','#d9292b'],US:['#2a3f86','#f7f7f7','#d9292b'],CA:['#d9292b','#f7f7f7','#d9292b'],BR:['#ffd23f','#2347a8','#1f9e57'],AR:['#7cc4ee','#f7f7f7','#2a3f86'],HT:['#2347a8','#f7f7f7','#d9292b']};
export function couleurs(t,pays){if(!t.pays)return t;const c=EQUIPES[pays]||['#38a0e8','#f7f7f7','#3a2b8c'];return{...t,veste:c[0],echarpe:c[1],pantalon:c[2],sac:c[1]}}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pal=(v,a,b)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},cache={};
// repeint la texture d'origine : on reconnaît chaque pièce à sa teinte et on garde les ombres peintes
export function teindre(origine,t,cle,taille){if(t.id==='base')return origine;if(cache[cle])return cache[cle];const c=document.createElement('canvas');c.width=c.height=taille;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(origine.image,0,0,taille,taille);const im=g.getImageData(0,0,taille,taille),d=im.data,V=rgb(t.veste),E=rgb(t.echarpe),P=rgb(t.pantalon),S=rgb(t.sac);
 for(let i=0;i<d.length;i+=4){const r=d[i],v=d[i+1],b=d[i+2],m=Math.max(r,v,b),n=Math.min(r,v,b),k=m-n;if(m<14||k<10)continue;const s=k/m,h=m===r?((v-b)/k*60+360)%360:m===v?(b-r)/k*60+120:(r-v)/k*60+240;let q=null,w=0,ref=1;
  if((h<21||h>352)&&s>.66){w=pal(m,128,165);q=V;ref=232}else if(h>158&&h<192&&s>.4){w=1;q=E;ref=182}else if(h>=203&&h<250&&s>.28){w=1;q=P;ref=104}else if(h>=30&&h<54&&s>.62){w=pal(m,120,165);q=S;ref=240}
  if(!w)continue;const l=Math.min(1.35,m/ref);d[i]+=(Math.min(255,q[0]*l)-r)*w;d[i+1]+=(Math.min(255,q[1]*l)-v)*w;d[i+2]+=(Math.min(255,q[2]*l)-b)*w}
 g.putImageData(im,0,0);const x=new T.CanvasTexture(c);x.colorSpace=origine.colorSpace;x.anisotropy=origine.anisotropy;x.flipY=origine.flipY;return cache[cle]=x}
