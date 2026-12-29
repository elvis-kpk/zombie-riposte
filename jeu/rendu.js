// Image finale : éclat lumineux des lumières, étalonnage couleur, vignette.
import * as T from './three.module.js';
import { LEGER } from './modeles.js';

const VS = 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
export function creerImage(rendu) {
  if (LEGER) return { actif: false, fin: { uniforms: { expo: { value: 1.3 }, teinte: { value: new T.Vector3(1, 1, 1) } } }, taille() {}, dessine(scene, camera) { rendu.toneMappingExposure = .6 * this.fin.uniforms.expo.value * 1.05; rendu.render(scene, camera); return { triangles: rendu.info.render.triangles, appels: rendu.info.render.calls }; } };
  const cam = new T.Camera(), sc = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; sc.add(quad);
  const mat = (uniforms, fragmentShader, o = {}) => new T.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, ...o });
  const bas = mat({ m: { value: null }, e: { value: new T.Vector2() }, seuil: { value: 0 } }, `uniform sampler2D m; uniform vec2 e; uniform float seuil; varying vec2 u;
    vec3 l(vec2 o){ vec3 c=min(texture2D(m,u+o*e).rgb,vec3(14.)); if(seuil>0.){ float b=max(c.r,max(c.g,c.b)); c*=smoothstep(seuil,seuil*2.6,b); } return c; }
    void main(){ gl_FragColor=vec4((l(vec2(0.))*4.+l(vec2(-1.))+l(vec2(1.))+l(vec2(1.,-1.))+l(vec2(-1.,1.)))*.125,1.); }`);
  const haut = mat({ m: { value: null }, e: { value: new T.Vector2() } }, `uniform sampler2D m; uniform vec2 e; varying vec2 u; vec3 l(float x,float y){ return texture2D(m,u+vec2(x,y)*e).rgb; }
    void main(){ gl_FragColor=vec4((l(-2.,0.)+l(2.,0.)+l(0.,2.)+l(0.,-2.)+2.*(l(-1.,1.)+l(1.,1.)+l(1.,-1.)+l(-1.,-1.)))/12.,1.); }`, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, transparent: true });
  const fin = mat({ m: { value: null }, b: { value: null }, force: { value: .16 }, expo: { value: 1.3 }, teinte: { value: new T.Vector3(1, 1, 1) }, net: { value: LEGER ? .32 : 0 }, px: { value: new T.Vector2() }, t: { value: 0 } }, `uniform sampler2D m,b; uniform float force,expo,t,net; uniform vec2 px; uniform vec3 teinte; varying vec2 u;
    vec3 aces(vec3 x){ mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(B*x,0.,1.); }
    void main(){ vec3 c=texture2D(m,u).rgb; if(net>0.){ vec3 a=c, v=vec3(0.),lo=c,hi=c; vec2 o[4]; o[0]=vec2(1.,0.);o[1]=vec2(-1.,0.);o[2]=vec2(0.,1.);o[3]=vec2(0.,-1.); for(int i=0;i<4;i++){ vec3 q=texture2D(m,u+o[i]*px).rgb; v+=q; lo=min(lo,q); hi=max(hi,q); } c=clamp(a+(a-v*.25)*net*2.,lo*.9,hi*1.1); } c+=texture2D(b,u).rgb*force; vec2 d=u-.5; c*=1.-dot(d,d)*.55; c=aces(c*expo*teinte);
      float g=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(g),c,1.17); c+=mix(vec3(-.004,.006,.016),vec3(.020,.006,-.014),smoothstep(.12,.75,g));
      c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41667))-.055,step(.0031308,c)); c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t)*43758.5453)-.5)*.006; gl_FragColor=vec4(c,1.); }`);
  let S = null, M = [];
  const passe = (m, cible) => { quad.material = m; rendu.setRenderTarget(cible); rendu.render(sc, cam); };
  return {
    actif: true, fin,
    taille(w, h, ech) {
      S?.dispose(); M.forEach(m => m.dispose()); M = [];
      S = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: ech });
      fin.uniforms.px.value.set(1 / w, 1 / h); if (LEGER) { w >>= 1; h >>= 1; }
      for (let i = 0; i < (LEGER ? 5 : 6); i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); M.push(new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false })); }
    },
    dessine(scene, camera, t) {
      if (!this.actif) { rendu.setRenderTarget(null); rendu.render(scene, camera); return null; }
      rendu.setRenderTarget(S); rendu.clear(); rendu.render(scene, camera); const info = { triangles: rendu.info.render.triangles, appels: rendu.info.render.calls };
      let a = S; bas.uniforms.seuil.value = .75;
      for (const m of M) { bas.uniforms.m.value = a.texture; bas.uniforms.e.value.set(1 / a.width, 1 / a.height); passe(bas, m); bas.uniforms.seuil.value = 0; a = m; }
      rendu.autoClear = false;
      for (let i = M.length - 1; i > 0; i--) { haut.uniforms.m.value = M[i].texture; haut.uniforms.e.value.set(.75 / M[i].width, .75 / M[i].height); passe(haut, M[i - 1]); }
      rendu.autoClear = true;
      fin.uniforms.m.value = S.texture; fin.uniforms.b.value = M[0].texture; fin.uniforms.t.value = t % 10; passe(fin, null); return info;
    },
  };
}
