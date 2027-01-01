// Shared 3D materials: soft plush fur/skin with a gentle rim light, glossy eyes, and the "sticker" mouth that opens with the voice.
import * as THREE from "three";

/** Live scene values shared by every material (set once per frame by the stage). */
export const U = { rim: { value: new THREE.Color("#ffffff") }, rimAmt: { value: 0.35 }, time: { value: 0 }, wind: { value: 0.05 } };

const NOISE = `
float h31(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

/** Plush material: vertex colours + fine fuzz + rim light. fuzz 0 = smooth plastic, 1 = fluffy. */
export function plush({ fuzz = 0.7, rough = 0.82, scale = 1, color = "#ffffff", vertex = true, side = THREE.FrontSide as THREE.Side } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: vertex, color, roughness: rough, metalness: 0, side });
  m.onBeforeCompile = (s) => {
    s.uniforms.uRim = U.rim; s.uniforms.uRimAmt = U.rimAmt;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOp = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vOp; uniform vec3 uRim; uniform float uRimAmt;${NOISE}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        float fz = vn(vOp*vec3(${(95 * scale).toFixed(1)},${(38 * scale).toFixed(1)},${(95 * scale).toFixed(1)})); float fz2 = vn(vOp*${(19 * scale).toFixed(1)});
        diffuseColor.rgb *= 1. + (${(0.2 * fuzz).toFixed(3)})*(fz-.5) + ${(0.1 * fuzz).toFixed(3)}*(fz2-.5);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        normal = normalize(normal + ${(0.34 * fuzz).toFixed(3)}*(vec3(fz, vn(vOp*vec3(${(95 * scale).toFixed(1)},${(38 * scale).toFixed(1)},${(95 * scale).toFixed(1)})+7.3), fz2)-.5));`)
      .replace("#include <opaque_fragment>", `
        float fr = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 2.6);
        outgoingLight += fr * uRimAmt * uRim * (.35 + .65*diffuseColor.rgb) * (.45 + .55*saturate(normal.y*.7+.5));
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `plush${fuzz}|${scale}`;
  return m;
}

/** Eyeball in unit-sphere space, looking towards +z. */
export function eyeMaterial(iris = "#3a2012", rimCol = "#1b1310") {
  const u = { look: { value: new THREE.Vector2() }, pupil: { value: 1 }, iris: { value: new THREE.Color(iris) } };
  const m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.18, metalness: 0 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uLook: u.look, uPupil: u.pupil, uIris: u.iris });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOp = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOp; uniform vec2 uLook; uniform float uPupil; uniform vec3 uIris; float hl;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 q = vOp.xy - uLook*.3; float d = length(q); float aa = max(fwidth(d), .01);
        vec3 c = mix(vec3(.97,.97,1.), vec3(.72,.76,.86), smoothstep(.55,1.05,length(vOp.xy)));
        float R = .68*uPupil;
        vec3 ir = mix(uIris*2.4, uIris*.55, smoothstep(-.5,.55,q.y/R)); ir = mix(ir, uIris*.25, smoothstep(R*.8,R,d));
        ir = mix(vec3(.008,.006,.01), ir, smoothstep(R*.6-aa,R*.6+aa,d));
        c = mix(ir, c, smoothstep(R-aa,R+aa,d));
        hl = 1.-smoothstep(.17-aa,.17+aa,length((q-vec2(.2,.25))*vec2(1.,.92)));
        hl = max(hl, .75*(1.-smoothstep(.075-aa,.075+aa,length(q-vec2(-.2,-.22)))));
        diffuseColor.rgb = c;`)
      .replace("#include <opaque_fragment>", "outgoingLight = mix(outgoingLight, vec3(1.35), hl);\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => "eye";
  return { m, u, rimCol };
}

/** Mouth painted on a patch that follows the face: a smile line that opens into a real mouth. uv: x -1..1, y -1..1. */
export function mouthMaterial(line = "#3b1a12") {
  const u = { open: { value: 0 }, smile: { value: 0.7 }, wide: { value: 1 }, line: { value: new THREE.Color(line) } };
  const m = new THREE.MeshStandardMaterial({ roughness: 0.55, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uOpen: u.open, uSmile: u.smile, uWide: u.wide, uLine: u.line });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vUvM; attribute vec2 muv;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvUvM = muv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vUvM; uniform float uOpen,uSmile,uWide; uniform vec3 uLine;")
      .replace("#include <color_fragment>", `
        float w = .62*uWide; float t = clamp(vUvM.x/w,-1.,1.); float k = 1.-t*t;
        float mid = uSmile*.42*(t*t-.55) + .22; float up = mid + uOpen*.10*k; float lo = mid - uOpen*.95*pow(k,.62);
        float sl = 2.*uSmile*.42*t/w; float g = 1./sqrt(1.+sl*sl);
        float ex = max(0., abs(vUvM.x)-w);
        float dl = min(length(vec2(ex,(vUvM.y-up)*g)), length(vec2(ex,(vUvM.y-lo)*g*.8)));
        float aa = fwidth(vUvM.y)*1.2; float th = mix(.062,.04,uOpen);
        float line = 1.-smoothstep(th-aa,th+aa,dl);
        float ins = step(abs(vUvM.x),w)*smoothstep(-aa,aa,vUvM.y-lo)*smoothstep(-aa,aa,up-vUvM.y)*step(.02,uOpen);
        float depth = (vUvM.y-lo)/max(up-lo,.001);
        vec3 inside = mix(vec3(.30,.03,.035), vec3(.10,.008,.012), smoothstep(.3,1.,depth));
        float tg = length((vUvM-vec2(0.,lo+uOpen*.12))/vec2(w*.62,uOpen*.42+.001));
        inside = mix(vec3(.86,.22,.26), inside, smoothstep(.9,1.05,tg));
        float al = max(line, ins); if (al < .02) discard;
        diffuseColor = vec4(mix(inside, uLine, line*step(ins*.0+dl,th+aa)), al);`);
  };
  m.customProgramCacheKey = () => "mouth";
  return { m, u };
}
export const gloss = (color: string, rough = 0.3) => new THREE.MeshStandardMaterial({ color, roughness: rough });
