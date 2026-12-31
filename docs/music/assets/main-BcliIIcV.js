import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as ee,Y as w,Z as te,_ as ne,a as T,at as re,b as E,c as ie,d as ae,et as oe,g as se,h as ce,i as le,it as ue,j as D,k as de,l as fe,m as pe,n as me,nt as he,p as ge,q as _e,r as O,rt as ve,s as ye,t as be,tt as k,u as xe,v as Se,w as Ce,x as we,y as Te,z as Ee}from"./CoxeterMatrix-C1XgNdTY.js";var A=re(ve(),1),De=re(he(),1),j=null,M=[],N=[],Oe=10,ke=3,Ae=e=>{if(j=e.getExtension(`EXT_disjoint_timer_query_webgl2`),N.length=0,M=[],j)for(let t=0;t<ke;t++)M.push({query:e.createQuery(),state:`free`})},je=()=>{if(!N.length)return null;let e=0;for(let t=0;t<N.length;t++)e+=N[t];return e/N.length},Me=e=>{if(!j)return;let t=!1;j.GPU_DISJOINT_EXT!==void 0&&(t=e.getParameter(j.GPU_DISJOINT_EXT));for(let n=0;n<M.length;n++){let r=M[n];r.state===`ended`&&e.getQueryParameter(r.query,e.QUERY_RESULT_AVAILABLE)&&(t||(N.push(e.getQueryParameter(r.query,e.QUERY_RESULT)/1e6),N.length>Oe&&N.shift()),r.state=`free`)}},Ne=e=>{if(j){Me(e);for(let t=0;t<M.length;t++){let n=M[t];if(n.state===`free`){e.beginQuery(j.TIME_ELAPSED_EXT,n.query),n.state=`begun`;return}}}},Pe=e=>{if(j)for(let t=0;t<M.length;t++){let n=M[t];if(n.state===`begun`){e.endQuery(j.TIME_ELAPSED_EXT),n.state=`ended`;return}}},Fe=re(ue(((e,t,n)=>{(function(n,r){typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):n.Stats=r()})(n,function(){var e=function(){function t(e){return i.appendChild(e.dom),e}function n(e){for(var t=0;t<i.children.length;t++)i.children[t].style.display=t===e?`block`:`none`;r=e}var r=0,i=document.createElement(`div`);i.style.cssText=`position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000`,i.addEventListener(`click`,function(e){e.preventDefault(),n(++r%i.children.length)},!1);var a=(performance||Date).now(),o=a,s=0,c=t(new e.Panel(`FPS`,`#0ff`,`#002`)),l=t(new e.Panel(`MS`,`#0f0`,`#020`));if(self.performance&&self.performance.memory)var u=t(new e.Panel(`MB`,`#f08`,`#201`));return n(0),{REVISION:16,dom:i,addPanel:t,showPanel:n,begin:function(){a=(performance||Date).now()},end:function(){s++;var e=(performance||Date).now();if(l.update(e-a,200),e>o+1e3&&(c.update(1e3*s/(e-o),100),o=e,s=0,u)){var t=performance.memory;u.update(t.usedJSHeapSize/1048576,t.jsHeapSizeLimit/1048576)}return e},update:function(){a=this.end()},domElement:i,setMode:n}};return e.Panel=function(e,t,n){var r=1/0,i=0,a=Math.round,o=a(window.devicePixelRatio||1),s=80*o,c=48*o,l=3*o,u=2*o,d=3*o,f=15*o,p=74*o,m=30*o,h=document.createElement(`canvas`);h.width=s,h.height=c,h.style.cssText=`width:80px;height:48px`;var g=h.getContext(`2d`);return g.font=`bold `+9*o+`px Helvetica,Arial,sans-serif`,g.textBaseline=`top`,g.fillStyle=n,g.fillRect(0,0,s,c),g.fillStyle=t,g.fillText(e,l,u),g.fillRect(d,f,p,m),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(d,f,p,m),{dom:h,update:function(c,_){r=Math.min(r,c),i=Math.max(i,c),g.fillStyle=n,g.globalAlpha=1,g.fillRect(0,0,s,f),g.fillStyle=t,g.fillText(a(c)+` `+e+` (`+a(r)+`-`+a(i)+`)`,l,u),g.drawImage(h,d+o,f,p-o,m,d,f,p-o,m),g.fillRect(d+p-o,f,o,m),g.fillStyle=n,g.globalAlpha=.9,g.fillRect(d+p-o,f,o,a((1-c/_)*m))}}},e})}))(),1),Ie=(e,t,n)=>(n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e),P=(e,t,n)=>{let r,i,a;if(t===0)r=i=a=n;else{let o=n<.5?n*(1+t):n+t-n*t,s=2*n-o;r=Ie(s,o,e+1/3),i=Ie(s,o,e),a=Ie(s,o,e-1/3)}return[r,i,a]},Le=[[10/360,.56,.91],[0,.59,.88],[316/360,.72,.86],[267/360,.84,.81],[343/360,.81,.75],[350/360,.65,.77],[23/360,.92,.75],[41/360,.86,.83],[115/360,.54,.76],[170/360,.57,.73],[189/360,.71,.73],[199/360,.76,.69],[217/360,.92,.76],[232/360,.97,.85]],Re={background:[0,0,0,1],glow:!1,shading:`ads`,diffuse:`lambert`,specular:!1,shininess:32,opacity:1,ambient:.2,metalness:.2,roughness:.85,gouraud:!1,fresnel:3,transparency:`oit`,color:({word:e})=>P(e.length*.03%1,.75,.7)},F=Object.fromEntries(Object.entries({neon:{background:[0,0,0,1],glow:{exposure:1.75,strength:2,offset:{up:2,down:2},steps:3,pow:2},shading:!1,face:{opacity:.025},transparency:`blend`,color:({word:e,dual:t})=>P((e.length*.17-(t?.43:0))%1,.5,.6)},disco:{background:[0,0,0,1],glow:{exposure:1.5,strength:2,offset:{up:2,down:2},steps:4,pow:2},face:{gouraud:!0,diffuse:!1,metalness:0,opacity:.4},transparency:`blend`,color:({word:e})=>P(...Le[e.length%Le.length])},cathedral:{background:[.6,.6,.6,1],glow:{exposure:1.5,strength:2,offset:{up:2,down:2},steps:4,pow:2},shading:!1,face:{opacity:.9},transparency:`oit`,color:({word:e,subShape:t,type:n})=>n===`face`?P((t*.23+e.length*.07)%1,1,.58):[0,0,0]},lights:{background:[.6,.6,.6,1],glow:{exposure:1.5,strength:2,offset:{up:2,down:2},steps:4,pow:2},envmap:`lights`,metalness:1,color:()=>[0,0,0]},synthwave:{background:[...P(.77,.6,.04),1],glow:{exposure:1.5,strength:3,offset:{up:3,down:3},steps:3,pow:2},shading:!1,face:{opacity:.015},afterImage:.7,transparency:`blend`,color:({word:e})=>P((.5-e.length*.05%.5+.65)%1,.4,.6)},colorful:{background:[1,1,1,1],diffuse:`oren-nayar`,specular:`cook-torrance`,shininess:32,opacity:1,ambient:.2,gouraud:!1,face:{diffuse:!1,gouraud:!0,opacity:.999,metalness:0,specular:!1},transparency:`oit`,color:({word:e,dual:t})=>P(e.length*.03%1-(t?.25:0),1,.8)},shiny:{background:[0,0,0,1],diffuse:`lambert`,specular:`blinn-phong`,shininess:32,opacity:1,ambient:.2,gouraud:!1,envmap:`home`,metalness:1,skybox:`home`,color:()=>[0,0,0]},flare:{background:[1,1,1,1],transparency:`blend`,diffuse:`cel`,face:{opacity:.6,fresnel:!1,metalness:1,gouraud:!1},color:({word:e})=>P(e.length*.09%1,1,.8)},shape:{background:[1,1,1,1],transparency:`oit`,face:{gouraud:!0,opacity:.9,diffuse:!1,metalness:.1},color:({subShape:e,type:t})=>t===`vertex`?[1,1,1]:P(e*.21%1,1,.8)},reflection:{background:[1,1,1,1],transparency:`blend`,diffuse:`cel`,face:{opacity:.6,fresnel:!1,gouraud:!1},color:({word:e,type:t,dimensions:n,hidden:r})=>P((e.length?o(e[e.length-1])/n:0)%1,1,t===`face`?.6:r.includes(`face`)?.8:0)},harlequin:{background:[...P(240/360,.23,.09),1],face:{opacity:.9,metalness:.6},transparency:`oit`,tesselation:`full`,color:({word:e,faceIndex:t})=>{let n=[...Le[e.split(``).map(e=>o(e)).reduce((e,t)=>e+t,0)%Le.length]];return t%2==e.length%2&&(n[2]*=.5),P(...n)}},pure:{background:[0,0,0,1],color:({word:e})=>P(e.length*.03%1,.75,.7)},fabric:{background:[1,1,1,1],texture:`fabric`,ambient:.4,tint:!0,color:({word:e,type:t,hidden:n})=>P(e.length*.06%1,1,t===`face`?.6:n.includes(`face`)?.8:.05)},bricks:{background:[1,1,1,1],glow:!1,texture:`bricks`,ambient:.4,diffuse:`oren-nayar`,specular:`cook-torrance`,color:()=>[1,1,1]},facets:{background:[0,0,0,1],color:({faceIndex:e,faceSize:t})=>P((e||0)/(t||1),.75,.7)},bubbles:{background:[0,0,0,1],envmap:`window`,skybox:`window`,diffuse:!1,metalness:1,face:{fresnel:2,metalness:0,opacity:.9,shading:`gravity`},transparency:`oit`,color:({word:e})=>P(e.length*.03%1,.5,.5)},monochrome:{background:[.12,.12,.12,1],diffuse:`reverse`,ambient:0,face:{opacity:.1},transparency:`oit`,color:()=>[1,1,1]},glass:{background:[0,0,0,1],transparency:`blend`,opacity:.1,ambient:0,diffuse:!1,specular:`blinn-phong`,face:{shininess:16,diffuse:!1},color:({subShape:e,word:t,type:n})=>n===`vertex`?[1,1,1]:P((e*.21+t.length*.03)%1,1,.8)},checkerboard:{background:[1,1,1,1],diffuse:`oren-nayar`,specular:`cook-torrance`,ambient:.3,shininess:32,reversed:!0,tesselation:`full`,color:({parity:e})=>e?[0,0,0]:[1,1,1]},plain:{extended:!0,background:[1,1,1,1],shading:!1,color:({word:e,type:t,hidden:n})=>P(e.length*.06%1,1,t===`face`?.6:n.includes(`face`)?.5:.05)},plainblack:{extended:!0,background:[1,1,1,1],shading:!1,color:({word:e,type:t})=>t===`face`?[,,,].fill(1-x(.9,e.length+1)):[0,0,0]},normals:{extended:!0,background:[1,1,1,1],shading:`normal`,ambient:.6,color:()=>[0,0,0]},uvs:{extended:!0,background:[1,1,1,1],shading:`uv`,ambient:.6,color:()=>[0,0,0]},instance:{extended:!0,background:[1,1,1,1],shading:`instance`,ambient:.6,color:()=>[0,0,0]},vertex:{extended:!0,background:[1,1,1,1],shading:`vertex`,ambient:.6,color:()=>[0,0,0]}}).map(([e,t])=>[e,{...Re,...t,transparent:{}}])),I=(e,t)=>t===`env`?`https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/${e}.jpg`:`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/4k/${e}/${e}_${t}_4k.jpg`,ze={fabric:{albedo:I(`fabric_pattern_07`,`col_1`),normal:I(`fabric_pattern_07`,`nor_gl`),arm:I(`fabric_pattern_07`,`arm`)},rag:{albedo:I(`fabric_pattern_05`,`col_01`),normal:I(`fabric_pattern_05`,`nor_gl`),arm:I(`fabric_pattern_05`,`arm`)},bricks:{albedo:I(`random_bricks_thick`,`diff`),normal:I(`random_bricks_thick`,`nor_gl`),displacement:I(`random_bricks_thick`,`disp`),arm:I(`random_bricks_thick`,`arm`)},denim:{albedo:I(`denmin_fabric_02`,`diff`),normal:I(`denmin_fabric_02`,`nor_gl`),arm:I(`denmin_fabric_02`,`arm`)},plank:{albedo:I(`brown_planks_07`,`diff`),normal:I(`brown_planks_07`,`nor_gl`),displacement:I(`brown_planks_07`,`disp`),arm:I(`brown_planks_07`,`arm`)},rock:{albedo:I(`aerial_rocks_02`,`diff`),normal:I(`aerial_rocks_02`,`nor_gl`),displacement:I(`aerial_rocks_02`,`disp`),arm:I(`aerial_rocks_02`,`arm`)},wood:{albedo:I(`wood_cabinet_worn_long`,`diff`),normal:I(`wood_cabinet_worn_long`,`nor_gl`),displacement:I(`wood_cabinet_worn_long`,`disp`),arm:I(`wood_cabinet_worn_long`,`arm`)},leather:{albedo:I(`brown_leather`,`albedo`),normal:I(`brown_leather`,`nor_gl`),displacement:I(`brown_leather`,`disp`),arm:I(`brown_leather`,`arm`)},pebbles:{albedo:I(`ganges_river_pebbles`,`diff`),normal:I(`ganges_river_pebbles`,`nor_gl`),displacement:I(`ganges_river_pebbles`,`disp`),arm:I(`ganges_river_pebbles`,`arm`)},metal:{albedo:I(`metal_plate`,`diff`),normal:I(`metal_plate`,`nor_gl`),displacement:I(`metal_plate`,`disp`),arm:I(`metal_plate`,`arm`)}},Be={bay:I(`golden_bay`,`env`),circus:I(`circus_arena`,`env`),corridor:I(`large_corridor`,`env`),garden:I(`studio_garden`,`env`),home:I(`cayley_interior`,`env`),lights:I(`studio_small_02`,`env`),lounge:I(`aft_lounge`,`env`),night:I(`moonless_golf`,`env`),pool:I(`pool`,`env`),room:I(`small_empty_room_1`,`env`),shell:I(`acoustical_shell`,`env`),sky:I(`kloofendal_48d_partly_cloudy_puresky`,`env`),studio:I(`neon_photostudio`,`env`),teufelsberg:I(`teufelsberg_roof`,`env`),umbrellas:I(`outdoor_umbrellas`,`env`),window:I(`old_room`,`env`)},Ve={globals:`#version 300 es
precision highp float;

uniform mat4 viewProjection;
uniform vec3 eye;
uniform float time;

#include config

// Constants
const float PI = 3.14159265358979323846264338327950288;
const float TAU = 2. * PI;
const float ETA = PI / 2.;
const float LN2 = 0.693147180559945309417232121458176568;
const float LN10 = 2.302585092994045684017991454684364208;
const vec3 NOISE = vec3(.000003, -.000002, .000017);
const float NaN = intBitsToFloat(-1);
const float SCALE = TAU;
const float curvature = float(CURVATURE);
const float DT = curvature == 0. ? .05 : .001;
`,dimensions:`// Global vertex uniforms

#if DIMENSIONS >= 4
uniform float fov4;
#endif
#if DIMENSIONS >= 5
uniform float fov5;
#endif
#if DIMENSIONS >= 6
uniform float fov6;
#endif
#if DIMENSIONS >= 7
uniform float fov7;
#endif
#if DIMENSIONS >= 8
uniform float fov8;
#endif
#if DIMENSIONS >= 9
uniform float fov9;
#endif
uniform float zoom;

// Structures for >4 vec and mat
#if DIMENSIONS >= 5
struct vec5 {
  vec4 v;
  float u;
};
#endif
#if DIMENSIONS >= 6
struct vec6 {
  vec4 v;
  vec2 u;
};
#endif
#if DIMENSIONS >= 7
struct vec7 {
  vec4 v;
  vec3 u;
};
#endif
#if DIMENSIONS >= 8
struct vec8 {
  vec4 v;
  vec4 u;
};
#endif
#if DIMENSIONS >= 9
struct vec9 {
  vec4 v;
  vec4 u;
  float t;
};
#endif

#if DIMENSIONS == 5
struct mat5 {
  vec5 c1, c2, c3, c4, c5;
};
#elif DIMENSIONS == 6
struct mat6 {
  vec6 c1, c2, c3, c4, c5, c6;
};
#elif DIMENSIONS == 7
struct mat7 {
  vec7 c1, c2, c3, c4, c5, c6, c7;
};
#elif DIMENSIONS == 8
struct mat8 {
  vec8 c1, c2, c3, c4, c5, c6, c7, c8;
};
#elif DIMENSIONS == 9
struct mat9 {
  vec9 c1, c2, c3, c4, c5, c6, c7, c8, c9;
};
#endif

bool nan(in float v) {
  return isnan(v);
}
bool nan(in vec2 v) {
  return isnan(v.x) || isnan(v.y);
}

bool nan(in vec3 v) {
  return nan(v.xy) || isnan(v.z);
}

bool nan(in vec4 v) {
  return nan(v.xyz) || isnan(v.w);
}

#if DIMENSIONS >= 5
bool nan(in vec5 v) {
  return nan(v.v) || isnan(v.u);
}
#endif

#if DIMENSIONS >= 6
bool nan(in vec6 v) {
  return nan(v.v) || nan(v.u);
}
#endif

#if DIMENSIONS >= 7
bool nan(in vec7 v) {
  return nan(v.v) || nan(v.u);
}
#endif

#if DIMENSIONS >= 8
bool nan(in vec8 v) {
  return nan(v.v) || nan(v.u);
}
#endif

#if DIMENSIONS >= 9
bool nan(in vec9 v) {
  return nan(v.v) || nan(v.u) || isnan(v.t);
}
#endif

float ndot(in float v, in float w) {
  return v * w;
}
float nadd(in float v, in float w) {
  return v + w;
}
float nsub(in float v, in float w) {
  return v - w;
}
float nmul(in float v, in float s) {
  return v * s;
}
float nonlast(in float v) {
  return v;
}
#if DIMENSIONS >= 2
float ndot(in vec2 v, in vec2 w) {
  return dot(v, w);
}
vec2 nadd(in vec2 v, in vec2 w) {
  return v + w;
}
vec2 nsub(in vec2 v, in vec2 w) {
  return v - w;
}
vec2 nmul(in vec2 v, in float s) {
  return v * s;
}
float nonlast(in vec2 v) {
  return v.x;
}
#endif
#if DIMENSIONS >= 3
float ndot(in vec3 v, in vec3 w) {
  return dot(v, w);
}
vec3 nadd(in vec3 v, in vec3 w) {
  return v + w;
}
vec3 nsub(in vec3 v, in vec3 w) {
  return v - w;
}
vec3 nmul(in vec3 v, in float s) {
  return v * s;
}
vec2 nonlast(in vec3 v) {
  return v.xy;
}
#endif
#if DIMENSIONS >= 4
float ndot(in vec4 v, in vec4 w) {
  return dot(v, w);
}
vec4 nadd(in vec4 v, in vec4 w) {
  return v + w;
}
vec4 nsub(in vec4 v, in vec4 w) {
  return v - w;
}
vec4 nmul(in vec4 v, in float s) {
  return v * s;
}
vec3 nonlast(in vec4 v) {
  return v.xyz;
}
#endif
#if DIMENSIONS >= 5
float ndot(in vec5 v, in vec5 w) {
  return dot(v.v, w.v) + v.u * w.u;
}
vec5 nadd(in vec5 v, in vec5 w) {
  return vec5(v.v + w.v, v.u + w.u);
}
vec5 nsub(in vec5 v, in vec5 w) {
  return vec5(v.v - w.v, v.u - w.u);
}
vec5 nmul(in vec5 v, in float s) {
  return vec5(v.v * s, v.u * s);
}
vec4 nonlast(in vec5 v) {
  return v.v;
}
#endif
#if DIMENSIONS >= 6
float ndot(in vec6 v, in vec6 w) {
  return dot(v.v, w.v) + dot(v.u, w.u);
}
vec6 nadd(in vec6 v, in vec6 w) {
  return vec6(v.v + w.v, v.u + w.u);
}
vec6 nsub(in vec6 v, in vec6 w) {
  return vec6(v.v - w.v, v.u - w.u);
}
vec6 nmul(in vec6 v, in float s) {
  return vec6(v.v * s, v.u * s);
}
vec5 nonlast(in vec6 v) {
  return vec5(v.v, v.u.x);
}
#endif
#if DIMENSIONS >= 7
float ndot(in vec7 v, in vec7 w) {
  return dot(v.v, w.v) + dot(v.u, w.u);
}
vec7 nadd(in vec7 v, in vec7 w) {
  return vec7(v.v + w.v, v.u + w.u);
}
vec7 nsub(in vec7 v, in vec7 w) {
  return vec7(v.v - w.v, v.u - w.u);
}
vec7 nmul(in vec7 v, in float s) {
  return vec7(v.v * s, v.u * s);
}
vec6 nonlast(in vec7 v) {
  return vec6(v.v, v.u.xy);
}
#endif
#if DIMENSIONS >= 8
float ndot(in vec8 v, in vec8 w) {
  return dot(v.v, w.v) + dot(v.u, w.u);
}
vec8 nadd(in vec8 v, in vec8 w) {
  return vec8(v.v + w.v, v.u + w.u);
}
vec8 nsub(in vec8 v, in vec8 w) {
  return vec8(v.v - w.v, v.u - w.u);
}
vec8 nmul(in vec8 v, in float s) {
  return vec8(v.v * s, v.u * s);
}
vec7 nonlast(in vec8 v) {
  return vec7(v.v, v.u.xyz);
}
#endif
#if DIMENSIONS >= 9
float ndot(in vec9 v, in vec9 w) {
  return dot(v.v, w.v) + dot(v.u, w.u) + v.t * w.t;
}
vec9 nadd(in vec9 v, in vec9 w) {
  return vec9(v.v + w.v, v.u + w.u, v.t + w.t);
}
vec9 nsub(in vec9 v, in vec9 w) {
  return vec9(v.v - w.v, v.u - w.u, v.t - w.t);
}
vec9 nmul(in vec9 v, in float s) {
  return vec9(v.v * s, v.u * s, v.t * s);
}
vec8 nonlast(in vec9 v) {
  return vec8(v.v, v.u);
}
#endif

float adapt(in float m) {
  return m;
}
vec2 adapt(in vec2 m) {
  return m;
}
#if DIMENSIONS == 3
vec3 adapt(in vec3 m) {
  return m;
}
#elif DIMENSIONS == 4
vec4 adapt(in vec4 m) {
  return m;
}
#elif DIMENSIONS == 5
vec5 adapt(in mat3 m) {
  return vec5(vec4(m[0], m[1][0]), m[1][1]);
}
#elif DIMENSIONS == 6
vec6 adapt(in mat3 m) {
  return vec6(vec4(m[0], m[1][0]), vec2(m[1][1], m[1][2]));
}
#elif DIMENSIONS == 7
vec7 adapt(in mat3 m) {
  return vec7(vec4(m[0], m[1][0]), vec3(m[1][1], m[1][2], m[2][0]));
}
#elif DIMENSIONS == 8
vec8 adapt(in mat3 m) {
  return vec8(vec4(m[0], m[1][0]), vec4(m[1][1], m[1][2], m[2][0], m[2][1]));
}
#elif DIMENSIONS == 9
vec9 adapt(in mat3 m) {
  return vec9(vec4(m[0], m[1][0]), vec4(m[1][1], m[1][2], m[2][0], m[2][1]), m[2][2]);
}
#endif

#if DIMENSIONS == 0
float multiplyMatrix(float m, float v) {
  return m * v;
}
#elif DIMENSIONS == 1
float multiplyMatrix(float m, float v) {
  return m * v;
}
#elif DIMENSIONS == 2
vec2 multiplyMatrix(mat2 m, vec2 v) {
  return m * v;
}
#elif DIMENSIONS == 3
vec3 multiplyMatrix(mat3 m, vec3 v) {
  return m * v;
}
#elif DIMENSIONS == 4
vec4 multiplyMatrix(mat4 m, vec4 v) {
  return m * v;
}
#elif DIMENSIONS == 5
vec5 multiplyMatrix(mat5 m, vec5 v) {
  return vec5(vec4(ndot(m.c1, v), ndot(m.c2, v), ndot(m.c3, v), ndot(m.c4, v)), ndot(m.c5, v));
}
#elif DIMENSIONS == 6
vec6 multiplyMatrix(mat6 m, vec6 v) {
  return vec6(vec4(ndot(m.c1, v), ndot(m.c2, v), ndot(m.c3, v), ndot(m.c4, v)), vec2(ndot(m.c5, v), ndot(m.c6, v)));
}
#elif DIMENSIONS == 7
vec7 multiplyMatrix(mat7 m, vec7 v) {
  return vec7(vec4(ndot(m.c1, v), ndot(m.c2, v), ndot(m.c3, v), ndot(m.c4, v)), vec3(ndot(m.c5, v), ndot(m.c6, v), ndot(m.c7, v)));
}
#elif DIMENSIONS == 8
vec8 multiplyMatrix(mat8 m, vec8 v) {
  return vec8(vec4(ndot(m.c1, v), ndot(m.c2, v), ndot(m.c3, v), ndot(m.c4, v)), vec4(ndot(m.c5, v), ndot(m.c6, v), ndot(m.c7, v), ndot(m.c8, v)));
}
#elif DIMENSIONS == 9
vec9 multiplyMatrix(mat9 m, vec9 v) {
  return vec9(vec4(ndot(m.c1, v), ndot(m.c2, v), ndot(m.c3, v), ndot(m.c4, v)), vec4(ndot(m.c5, v), ndot(m.c6, v), ndot(m.c7, v), ndot(m.c8, v)), ndot(m.c9, v));
}
#endif

float nget(in float v, in int i) {
  return v;
}
float nget(in vec2 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  return v[i];
}
#if DIMENSIONS >= 3
float nget(in vec3 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  return v[i];
}
#endif
#if DIMENSIONS >= 4
float nget(in vec4 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  return v[i];
}
#endif
#if DIMENSIONS >= 5
float nget(in vec5 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    return v.v[i];
  } else {
    return v.u;
  }
}
#endif
#if DIMENSIONS >= 6
float nget(in vec6 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    return v.v[i];
  } else {
    return v.u[i - 4];
  }
}
#endif
#if DIMENSIONS >= 7
float nget(in vec7 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    return v.v[i];
  } else {
    return v.u[i - 4];
  }
}
#endif
#if DIMENSIONS >= 8
float nget(in vec8 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    return v.v[i];
  } else {
    return v.u[i - 4];
  }
}
#endif
#if DIMENSIONS >= 9
float nget(in vec9 v, in int i) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    return v.v[i];
  } else if(i < 8) {
    return v.u[i - 4];
  } else {
    return v.t;
  }
}
#endif

void nset(inout float v, in int i, in float x) {
  v = x;
}
void nset(inout vec2 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  v[i] = x;
}
#if DIMENSIONS >= 3
void nset(inout vec3 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  v[i] = x;
}
#endif
#if DIMENSIONS >= 4
void nset(inout vec4 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  v[i] = x;
}
#endif
#if DIMENSIONS >= 5
void nset(inout vec5 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    v.v[i] = x;
  } else {
    v.u = x;
  }
}
#endif
#if DIMENSIONS >= 6
void nset(inout vec6 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    v.v[i] = x;
  } else {
    v.u[i - 4] = x;
  }
}
#endif
#if DIMENSIONS >= 7
void nset(inout vec7 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    v.v[i] = x;
  } else {
    v.u[i - 4] = x;
  }
}
#endif
#if DIMENSIONS >= 8
void nset(inout vec8 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    v.v[i] = x;
  } else {
    v.u[i - 4] = x;
  }
}
#endif
#if DIMENSIONS >= 9
void nset(inout vec9 v, in int i, in float x) {
  i = (i + DIMENSIONS) % DIMENSIONS;
  if(i < 4) {
    v.v[i] = x;
  } else if(i < 8) {
    v.u[i - 4] = x;
  } else {
    v.t = x;
  }
}
#endif

vecN vecNFromVec3(in vec3 v) {
  vecN r;
  nset(r, 0, v.x);
  nset(r, 1, v.y);
  nset(r, 2, v.z);
  return r;
}

vec3 vec3FromVecN(in vecN v) {
  return vec3(nget(v, 0), nget(v, 1), nget(v, 2));
}
`,project:`#include helpers
#include complex

#if DIMENSIONS >= 3
vec3 project(in vec3 v, in float k) {
  float nr = 1. / (v.z + k);
  if(nr < 1e-9 || nr > 4e2) {
    nr = NaN;
  }
  return vec3(v.xy * nr, 0.);
}
#endif
#if DIMENSIONS >= 4
// Duplicate to avoid useless function call
vec3 project(in vec4 v, in float k) {
  float nr = fov4 / (v.w + k);
  if(nr < 1e-9 || nr > 4e2) {
    nr = NaN;
  }
  return vec3(v.xyz * nr);
}
#endif

#loopN5
vecN_1 project(in vecN v, in float k) {
  float nr = fovN / (nget(v, -1) + k);
  if(nr < 1e-9 || nr > 4e2) {
    nr = NaN;
  }
  return nmul(nonlast(v), nr);
}
#endloopN

vec4 viewProject(vec3 position) {
  return viewProjection * vec4(position, 1.);
}

vec3 xproject(in float v) {
  return vec3(v, 0., 0.);
}

vec3 xproject(in vec2 v) {
  return vec3(v, 0.);
}

vec3 pureproject(in float v) {
  return vec3(v, 1., 1.);
}

vec3 pureproject(in vec2 v) {
  return vec3(v, 1.);
}

#if DIMENSIONS >= 3
vec3 xproject(in vec3 v) {
  #if PROJECTION3 == 0 // STEREOGRAPHIC
  return project(v, 1.);
  #elif PROJECTION3 == 1 // ORTHOGRAPHIC
  return vec3(v.xy, 0.);
  #elif PROJECTION3 == 2 // KLEIN
  return project(v, 0.);
  #elif PROJECTION3 == 3 // INVERTED
  return project(v, -1.);
  #elif PROJECTION3 == 4 // SCALE
  return SCALE * project(v, SCALE);
  #elif PROJECTION3 == 5 // JOUKOWSKY
  vec2 z = project(v, 1.).xy;
  return vec3(.5 * (z + cinv(z)), 0.);
  #elif PROJECTION3 == 6 // HALF
  vec2 z = halfv(v);
  if(len(z) > 24.) {
    return vec3(NaN);
  }
  return xproject(z);
  #elif PROJECTION3 == 7 // UPPERHALF
  vec2 z = halfv(v);
  if(len(z) > 24.) {
    return vec3(NaN);
  }
  nset(z, -1, nget(z, -1) - zoom); // Lower the plane for better perspectize
  return xproject(z);
  #elif PROJECTION3 == 8 // HALFSPHERE
  v = halff(v, -1.);
  if(len(v.xy) > 24.) {
    return vec3(NaN);
  }
  v.y -= 1.;
  return v * .5;

  #elif PROJECTION3 >= 9 // Transforms
  vec2 z = project(v, 1.).xy;

  #if PROJECTION3 == 9 // BAND
  return vec3((2. / PI) * ((clog(cone + z)) - clog(cone - z)), 0.);
  #elif PROJECTION3 == 10 // CROSS
  // Sum of angles
  // float o = -.5 * PI;
  // vec2 a = vec2(cos(o), sin(o));
  return vec3((2. / PI) * .5 * (clog(cone + z) - clog(cone - z) + cmul(ci, clog(cone - cmul(ci, z))) + cmul(-ci, clog(cone - cmul(-ci, z)))), 0.);
  #elif PROJECTION3 == 11 // HEART
  return vec3(-z.y * z.x + z.x, -.5 * (z.y * z.y - z.x * z.x - 2. * z.y - 0.75), 0.);
  #elif PROJECTION3 == 12 // TEARDROP
  return vec3(sign(z.x) *
    sqrt((sqrt((1. - z.y) * (1. - z.y) + z.x * z.x) - (1. - z.y)) / 2.), -(sqrt((sqrt((1. - z.y) * (1. - z.y) + z.x * z.x) + (1. - z.y)) / 2.) - 0.75), 0.);
  #elif PROJECTION3 == 13 // SQUARE
  float Ke = 1.854;
  z = cmul(conei / sqrt(2.), z);
  z = cacos(z);
  vec2 w = ellipticFi(z, .5);
  if(z.x > PI / 2.) {
    w.x = 2. * Ke - w.x;
  }
  w = cmul(vec2(1., -1.) / -Ke, w) + vec2(1., -1.);
  return vec3(w, 0.);
  #elif PROJECTION3 == 14 // RING
  z = (2. / PI) * ((clog(cone + z)) - clog(cone - z));
  float k = 4.;
  float P = 1.1393;
  return vec3(cexp(TAU * cmul(ci, (z.xy + ci)) / (k * P)), 0.);
  #elif PROJECTION3 == 15 // SINUSOIDAL
  return vec3(csin(1.5 * z), 0.);
  #elif PROJECTION3 == 16 // SPIRAL
  z = ((clog(cone + z)) - clog(cone - z));
  z = cmul(z, conei);
  return vec3(cexp(z), 0.);
  #elif PROJECTION3 >= 17 // TRIANGLE

  #if PROJECTION3 == 17
  z = cmul(z, cexp(-ci * PI / 2.));
  #elif PROJECTION3 == 18
  z = cmul(z, cexp(-ci * PI / 4.));
  #elif PROJECTION3 == 19
  z = cmul(z, cexp(-ci * PI / 10.));
  #endif

  vec2 w = sc(z, PROJECTION3 - 14);

  #if PROJECTION3 == 17
  w = cmul(w, cexp(ci * PI / 2.));
  #elif PROJECTION3 == 18
  w = cmul(w, cexp(ci * PI / 4.));
  #elif PROJECTION3 == 19
  w = cmul(w, cexp(ci * PI / 10.));
  #endif

  return vec3(w, 0.);

  #endif

  // LAMBERT
  // float nr = sqrt(2. / (1. + v.z));
  // return vec3(v.xy * nr, 0.);
  #else
  return v;
  #endif
}

vec3 pureproject(in vec3 v) {
  #if PROJECTION3 == 0 // STEREOGRAPHIC
  return project(v, 1.);
  #elif PROJECTION3 == 1 // ORTHOGRAPHIC
  return vec3(v.xy, 0.);
  #elif PROJECTION3 == 2 // KLEIN
  return project(v, 0.);
  #elif PROJECTION3 == 3 // INVERTED
  return project(v, -1.);
  #elif PROJECTION3 == 4 // SCALE
  return SCALE * project(v, SCALE);
  #elif PROJECTION3 == 8 // HALFSPHERE
  return halff(v, 0.);
  #elif PROJECTION3 != -1
  return project(v, 1.);
  #else
  return v;
  #endif
}
#endif

#loopN4
vec3 xproject(in vecN v) {
  #if PROJECTION_N == 0 // STEREOGRAPHIC
  return xproject(project(v, 1.));
  #elif PROJECTION_N == 1 // ORTHOGRAPHIC
  return xproject(nmul(nonlast(v), fovN));
  #elif PROJECTION_N == 2 // KLEIN
  return xproject(project(v, 0.));
  #elif PROJECTION_N == 3 // INVERTED
  return xproject(project(v, -1.));
  #elif PROJECTION_N == 4 // SCALE
  return xproject(nmul(project(v, SCALE), SCALE));
  #elif PROJECTION_N == 5 // JOUKOWSKY
  vecN_1 z = project(v, 1.);
  float r = len(z);
  float nr = 1. / (r * r);
  float k = (_Nf_ - 2.) / (_Nf_ - 1.);
  nset(z, 1, nget(z, 1) * (nr - r) / (r / (_Nf_ - 2.) + nr));
  z = nmul(z, k * (r / (_Nf_ - 2.) + nr));
  return xproject(z);
  #elif PROJECTION_N == 6 // HALF
  return xproject(halfv(v));
  #elif PROJECTION_N == 7 // UPPERHALF
  vecN_1 z = halfv(v);
  nset(z, -1, nget(z, -1) - 1.); // Lower the plane for better perspectize
  for(int i = 1; i < _N_ / 2; i++) {
    float temp = nget(z, -i);
    nset(z, -i, nget(z, i));
    nset(z, i, temp);
  }
  return xproject(z);
  #else
  return xproject(project(v, zoom));
  #endif
}
vec3 pureproject(in vecN v) {
  #if PROJECTION_N == 0 // STEREOGRAPHIC
  return pureproject(project(v, 1.));
  #elif PROJECTION_N == 1 // ORTHOGRAPHIC
  return pureproject(nmul(nonlast(v), fovN));
  #elif PROJECTION_N == 2 // KLEIN
  return pureproject(project(v, 0.));
  #elif PROJECTION_N == 3 // INVERTED
  return pureproject(project(v, -1.));
  #elif PROJECTION_N == 4 // SCALE
  return pureproject(nmul(project(v, SCALE), SCALE));
  #elif PROJECTION_N != -1
  return pureproject(project(v, 1.));
  #else
  return pureproject(project(v, zoom));
  #endif
}
#endloopN

vec3 inflate(in vec3 point, in vecN pos, in vec3 norm, in float size) {
  // Removing 3d length in perspective computation
  #if DIMENSIONS >= 2
  #if DIMENSIONS < 5
  pos.xy = vec2(1.);
  #if DIMENSIONS >= 3 && PROJECTION3 == -1
  pos.z = 1.;
  #endif
  #else
  pos.v.xyz = vec3(1.);
  #endif
  #else
  pos = 1.;
  #endif
  vec3 inv = clamp(abs(pureproject(pos)), 0.01, 16.);
  size = size * .01;
  size = size * size * size;
  return size * norm * inv + point;
}
`,helpers:`float len(in float v) {
  return 1.;
}

#loopN2
float len(in vecN v) {
  return sqrt(ndot(v, v));
}
#endloopN

float xdot(in vecN v) {
  return ndot(multiplyMatrix(metric, v), v);
}

vecN xnormalize(in vecN v) {
  float x = xdot(v);
  if(x == 0.) {
    return v;
  }
  float n = 1. / sqrt(curvature * xdot(v));
  return nmul(v, n);
}

#loopN3
vecN halff(in vecN v, in float k) {
  nset(v, -1, 1. / nget(v, -1)); // Invert last

  float nr = nget(v, -1);
  for(int i = 0; i < _N_ - 1; i++) { // Normalize by last
    nset(v, i, nget(v, i) * nr);
  }

  nr = 2. / (1. + k * nget(v, 1));
  for(int i = 0; i < _N_; i++) {
    nset(v, i, nget(v, i) * nr);

  }

  float temp = nget(v, 1);
  for(int i = 1; i < _N_ - 1; i++) {
    nset(v, i, nget(v, i + 1));
  }
  nset(v, -1, temp);
  return v;
}
vecN_1 halfv(in vecN v) {
  return nonlast(halff(v, 1.));
}
#endloopN

float easeInOut(in float t, in float order) {
  return t < 0.5 ? .5 * pow(2. * t, order) : 1. - .5 * pow(2. * (1. - t), order);
}
float getOrder(in float len) {
  return floor(log(len) / LN10);
}
const float idealBound = 1e6;

vecN nmix(in vecN a, in vecN b, in float t) {
  #if CURVATURE < 0
  // When a point is ideal we can't be linear in intrapolation
  float lena = len(a);
  float lenb = len(b);
  float order = getOrder(max(lena, lenb));

  if(lena > idealBound && lenb > idealBound) {
    t = easeInOut(t, order);
    return nadd(nmul(a, (1. - t)), nmul(b, t));
  }
  if(lena > idealBound) {
    t = 1. - pow(t, order + 4.);
    // WTF, without this useless line it does not work
    return nadd(nmul(a, (1. - t)), nmul(b, t));
  }
  if(lenb > idealBound) {
    t = pow(t, order + 4.);
    return nadd(nmul(a, (1. - t)), nmul(b, t));
  }
  #endif
  return nadd(nmul(a, (1. - t)), nmul(b, t));
}

vecN trix(in vecN a, in vecN b, in vecN c, in vec2 t) {
  #if CURVATURE < 0
  float lena = len(a);
  float lenb = len(b);
  float lenc = len(c);
  if(lena > idealBound && lenb < idealBound) {
    // a, b, c -> b, c, a
    vecN tmp = a;
    a = b;
    b = c;
    c = tmp;

  } else if(lena > idealBound && lenc < idealBound) {
    // a, b, c -> c, a, b
    vecN tmp = a;
    a = c;
    c = b;
    b = tmp;
  }
  float lenmax = max(max(lena, lenb), lenc);
  float order = getOrder(lenmax);

  if(lenmax > idealBound) {
    t.x = easeInOut(t.x, order);
    t.y = easeInOut(t.y, order);
  }
  #endif

  vecN ab = nsub(b, a);
  vecN ac = nsub(c, a);
  return nadd(a, nadd(nmul(ab, t.x), nmul(ac, t.y)));
}
`,complex:`const vec2 cone = vec2(1., 0);
const vec2 ci = vec2(0., 1.);
const vec2 conei = vec2(1., 1.);

vec2 cmul(vec2 z, vec2 w) {
  return vec2(z.x * w.x - z.y * w.y, z.x * w.y + z.y * w.x);
}

vec2 cinv(vec2 z) {
  return z * vec2(1, -1) / dot(z, z);
}

vec2 cdiv(in vec2 z0, in vec2 z1) {
  return cmul(z0, cinv(z1));
}

vec2 expi(in float x) {
  return vec2(cos(x), sin(x));
}

vec2 cexp(in vec2 z) {
  return exp(z.x) * expi(z.y);
}

vec2 csqrt(in vec2 z) {
  float r = length(z);
  return vec2(sqrt(0.5 * (r + z.x)), sign(z.y) * sqrt(0.5 * (r - z.x)));
}

vec2 clog(in vec2 z) {
  return vec2(log(length(z)), atan(z.y, z.x));
}

vec2 csin(in vec2 z) {
  return cdiv(cexp(vec2(-z.y, z.x)) - cexp(vec2(z.y, -z.x)), vec2(0, 2.0));
}

vec2 cpow(in vec2 z, in float k) {
  return cexp(k * clog(z));
}

vec2 cacos(in vec2 z) {
  return -cmul(ci, clog(z + cmul(ci, csqrt(cone - cmul(z, z)))));
}

void sncndn(
  float u,
  float k2,
  out float sn,
  out float cn,
  out float dn
) {
  float emc = 1.0 - k2;
  float a, b, c;
  const int N = 4;
  float em[N], en[N];
  a = 1.0;
  dn = 1.0;
  for(int i = 0; i < N; i++) {
    em[i] = a;
    emc = sqrt(emc);
    en[i] = emc;
    c = 0.5 * (a + emc);
    emc = a * emc;
    a = c;
  }
  // Nothing up to here depends on u, so
  // could be precalculated.
  u = c * u;
  sn = sin(u);
  cn = cos(u);
  if(sn != 0.0) {
    a = cn / sn;
    c = a * c;
    for(int i = N - 1; i >= 0; i--) {
      b = em[i];
      a = c * a;
      c = dn * c;
      dn = (en[i] + a) / (b + a);
      a = c / b;
    }
    a = 1.0 / sqrt(c * c + 1.0);
    if(sn < 0.0)
      sn = -a;
    else
      sn = a;
    cn = c * sn;
  }
}

vec2 sn(vec2 z, float k2) {
  float snu, cnu, dnu, snv, cnv, dnv;
  sncndn(z.x, k2, snu, cnu, dnu);
  sncndn(z.y, 1.0 - k2, snv, cnv, dnv);
  float a = 1.0 / (1.0 - dnu * dnu * snv * snv);
  return a * vec2(snu * dnv, cnu * dnu * snv * cnv);
}

vec2 cn(vec2 z, float k2) {
  float snu, cnu, dnu, snv, cnv, dnv;
  sncndn(z.x, k2, snu, cnu, dnu);
  sncndn(z.y, 1.0 - k2, snv, cnv, dnv);
  float a = 1.0 / (1.0 - dnu * dnu * snv * snv);
  return a * vec2(cnu * cnv, -snu * dnu * snv * dnv);
}

vec2 dn(vec2 z, float k2) {
  float snu, cnu, dnu, snv, cnv, dnv;
  sncndn(z.x, k2, snu, cnu, dnu);
  sncndn(z.y, 1.0 - k2, snv, cnv, dnv);
  float a = 1.0 / (1.0 - dnu * dnu * snv * snv);
  return a * vec2(dnu * cnv * dnv, -k2 * snu * cnu * snv);
}
const float P[11] = float[](1.37982864606273237150E-4, 2.28025724005875567385E-3, 7.97404013220415179367E-3, 9.85821379021226008714E-3, 6.87489687449949877925E-3, 6.18901033637687613229E-3, 8.79078273952743772254E-3, 1.49380448916805252718E-2, 3.08851465246711995998E-2, 9.65735902811690126535E-2, 1.38629436111989062502E0);
const float Q[11] = float[](2.94078955048598507511E-5, 9.14184723865917226571E-4, 5.94058303753167793257E-3, 1.54850516649762399335E-2, 2.39089602715924892727E-2, 3.01204715227604046988E-2, 3.73774314173823228969E-2, 4.88280347570998239232E-2, 7.03124996963957469739E-2, 1.24999999999870820058E-1, 4.99999999999999999821E-1);

float polevl(float x, float[11] coef) {
  float ans = coef[0];

  for(int i = 0; i < 11; i++) {
    ans = ans * x + coef[i];
  }
  return ans;
}

float ellpk(in float x) {
  if(x > 0.) {
    return (polevl(x, P) - log(x) * polevl(x, Q));
  } else {
    return (1.3862943611198906188E0 - 0.5 * log(x));
  }
}

float ellik(in float phi, in float m) {
  float a = 1.;
  float b = sqrt(1. - m);
  float c = sqrt(m);
  float d = 1.;
  for(int i = 0; abs(c) > 1e-6; i++) {
    if(mod(phi, PI) != 0.) {
      float dPhi = atan((b * tan(phi)), a);
      if(dPhi < 0.) {
        dPhi += PI;
      }
      phi += dPhi + floor(phi / PI) * PI;
    } else {
      phi += phi;
    }
    c = (a + b) / 2.;
    b = sqrt(a * b);
    a = c;
    c = (a - b) / 2.;
    d += d;
  }
  return phi / (d * a);
}

float ellipticF(in float phi, in float m) {
  float b = sqrt(1. - m);
  float t = tan(phi);

  if(abs(t) > 10.) {
    float e = 1.0 / (b * t);
    phi = atan(e);
    return ellpk(1. - m) - ellik(phi, m);
  }
  return ellik(phi, m);
}

vec2 ellipticFi(in vec2 z, in float m) {
  float r = abs(z.x);
  float i = abs(z.y);
  if(r == 0.) {
    return vec2(0., ellipticF(0., 1. - m) * sign(z.y));
  }
  if(abs(r - ETA) < .001) {
    r = ETA - .001;
  }

  float sinhPsi2 = pow(sinh(i), 2.);
  float cscPhi2 = 1. / (sin(r) * sin(r));
  float cotPhi2 = 1. / (tan(r) * tan(r));
  float b = -(cotPhi2 + m * (sinhPsi2 * cscPhi2) - 1. + m);
  float c = (m - 1.) * cotPhi2;
  float cotLambda2 = (-b + sqrt(max(0., b * b - 4. * c))) / 2.;
  r = ellipticF(atan(1. / sqrt(max(0., cotLambda2))), m) * sign(z.x);
  i = ellipticF(atan(sqrt(max(0., (cotLambda2 / cotPhi2 - 1.) / m))), 1. - m) * sign(z.y);
  return vec2(r, i);
}
float gamma(float z) {
  const float[8] p = float[](676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7);
  z -= 1.0;
  float x = 0.99999999999980993; // Unnecessary precision
  for(int i = 0; i < 8; i++) {
    float pval = p[i];
    x += pval / (z + float(i + 1));
  }
  float t = z + 8.0 - 0.5;
  return sqrt(2.0 * PI) * pow(t, z + 0.5) * exp(-t) * x;
}
float B(float a, float b) {
  return (gamma(a) * gamma(b)) / gamma(a + b);
}

float binomial(float a, int n) {
  float s = 1.0;
  for(int i = n; i >= 1; i--, a--) {
    s *= float(a) / float(i);
  }
  return s;
}

vec2 sc(vec2 w, int K) {
  // https://fr.scribd.com/document/480603019/circletopolygon 2.14
  vec2 sum = vec2(0.);
  for(int n = 0; n < 10; n++) {
    sum += binomial(float(n) - 1.0 + 2.0 / float(K), n) / float(1 + n * K) * cpow(w, float(n * K));
  }
  return cmul(w, sum);
}

vec2 sc2(vec2 w, int K) {
  // https://fr.scribd.com/document/480603019/circletopolygon A
  float Kinv = 1. / float(K);
  float k = 0.;
  vec2 zk = (1. - Kinv) * B(1. + Kinv, 1. - 2. * Kinv) * cexp(TAU * k * Kinv * ci);

  vec2 sum = vec2(0.);
  for(int n = 0; n <= 6; n++) {
    sum += binomial(float(n) - 1.0 * Kinv, n) / float(1 + n - 2 / K) * cpow(cone - cpow(w, float(K)), 1. + float(n) - 2. * Kinv);
  }
  return cmul(zk, 1. - (1. / B(1. - 2. * Kinv, Kinv)) * sum);
}
`,fragment:`#ifdef OIT
layout(location = 0) out vec4 accumColor;
layout(location = 1) out float accumAlpha;

float weight(float z, float a) {
  float b = min(1.0, a * 10.0) + 0.01;
  float c = 1.0 - z * 0.9;
  return clamp(b * b * b * 1e8 * c * c * c, 1e-2, 3e3);
}

#else
out vec4 outColor;
#endif

#ifdef SHADING
  #if SHADING == 5
flat in float vId;
  #elif SHADING == 6
flat in float vId;
  #endif
#endif

#if defined(SHADING) && !defined(GOURAUD)
#include lighting
in vec3 vNormal;
in vec3 vPosition;
in vec2 vUv;
#endif

#if defined(GOURAUD)
in vec4 vColor;
#else
flat in vec3 vColor;
#endif

void main() {
  #ifdef GOURAUD
  vec4 color = vColor;
  #elif !defined(SHADING)
  vec4 color = vec4(vColor, OPACITY);
  #else
  vec4 color = light(vPosition, vNormal, vColor, vUv);
  #endif

  #ifdef OIT
  float w = weight(gl_FragCoord.z, color.a);
  accumColor = vec4(color.rgb * color.a * w, color.a);
  accumAlpha = color.a * w;
  #else
  outColor = color;
  #endif
}
`,vertexouthead:`#ifdef TEXTURE
uniform sampler2D displacementMap;
#endif

#ifdef SHADING
#ifdef GOURAUD
#include lighting
#endif

out vec3 vPosition;
out vec3 vNormal;
out vec2 vUv;
#endif

#if defined(GOURAUD)
out vec4 vColor;
#else
flat out vec3 vColor;
#endif

#ifdef SHADING
  #if SHADING == 5
flat out float vId;
  #elif SHADING == 6
flat out float vId;
  #endif
#endif
`,lighting:`#ifdef ENVMAP
uniform samplerCube envMap;
#endif

#ifdef TEXTURE
uniform sampler2D albedoMap;
uniform sampler2D normalMap;
uniform sampler2D armMap;
#endif

const float ambient = AMBIENT;
const float shininess = SHININESS;
const float opacity = OPACITY;

vec3 rgbToHsl(vec3 c) {
  vec4 K = vec4(0., -1. / 3., 2. / 3., -1.);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));

  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6. * d + e)), d / (q.x + e), (q.x + q.y) * .5);
}

vec3 hslToRgb(vec3 c) {
  vec3 rgb = clamp(abs(mod(c.x * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  return c.z + c.y * (rgb - .5) * (1. - abs(2. * c.z - 1.));
}

vec3 hueRotate(vec3 color, float hue) {
  vec3 hsl = rgbToHsl(color);
  hsl.x += hue;
  return hslToRgb(hsl);
}

#ifdef TEXTURE
mat3 getTangentFrame(vec3 eye_pos, vec3 normal, vec2 uv) {
	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180
  vec3 q0 = dFdx(eye_pos);
  vec3 q1 = dFdy(eye_pos);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);

  vec3 N = normal;

  vec3 q1perp = cross(q1, N);
  vec3 q0perp = cross(N, q0);

  vec3 T = q1perp * st0.x + q0perp * st1.x;
  vec3 B = q1perp * st0.y + q0perp * st1.y;

  float det = max(dot(T, T), dot(B, B));
  float scale = (det == 0.0) ? 0.0 : inversesqrt(det);

  return mat3(T * scale, B * scale, N);
}
#endif

#ifdef DIFFUSE
float getDiffuse(in vec3 normal, in vec2 uv, in vec3 lightDirection, in vec3 eyeDirection) {
  // Diffuse
  #if DIFFUSE == 0
  // Lambert
  return abs(dot(normal, lightDirection));
  #elif DIFFUSE == 1
  // Oren-Nayar

  const float albedo = 1.;

  float LdotV = abs(dot(lightDirection, eyeDirection));
  float NdotL = abs(dot(lightDirection, normal));
  float NdotV = abs(dot(normal, eyeDirection));

  float s = LdotV - NdotL * NdotV;
  float t = mix(1.0, max(NdotL, NdotV), step(0.0, s));
    #ifdef TEXTURE
  float roughness = texture(armMap, uv).g;
    #else
  float roughness = ROUGHNESS;
    #endif
  float sigma2 = roughness * roughness;
  float A = 1.0 + sigma2 * (albedo / (sigma2 + 0.13) + 0.5 / (sigma2 + 0.33));
  float B = 0.45 * sigma2 / (sigma2 + 0.09);

  return albedo * max(0.0, NdotL) * (A + B * s / t) / 3.1415926535897932384626433832795;
  #elif DIFFUSE == 2
  // Minnaert
  float diffuse = abs(dot(normal, lightDirection));
  return diffuse * diffuse;
  #elif DIFFUSE == 3
  // Cel
  float diffuse = abs(dot(normal, lightDirection));
  return floor(diffuse * 4.) / 4.;
  #elif DIFFUSE == 4
  // Reverse
  float diffuse = abs(dot(normal, lightDirection));
  float p = 1. - diffuse;
  return p * p;
  #endif
}
#endif

#ifdef SPECULAR
float getSpecular(in vec3 normal, in vec2 uv, in vec3 lightDirection, in vec3 eyeDirection) {
  #if SPECULAR == 0
  // Phong
  vec3 reflectDirection = reflect(-lightDirection, normal);
  return pow(max(dot(eyeDirection, reflectDirection), 0.), shininess * .25);

  #elif SPECULAR == 1
  // Blinn-phong
  vec3 halfVector = normalize(lightDirection + eyeDirection);
  return pow(abs(dot(normal, halfVector)), shininess);

  #elif SPECULAR == 2
  // Cook-Torrance
  vec3 halfVector = normalize(lightDirection + eyeDirection);
  const float fresnel = 1.;

  float NdotL = dot(normal, lightDirection);
  float NdotV = dot(normal, eyeDirection);
  float NdotH = dot(normal, halfVector);
  float VdotH = dot(eyeDirection, halfVector);

  #ifdef TEXTURE
  float roughness = texture(armMap, uv).g;
  #else
  float roughness = ROUGHNESS;
  #endif
  float sigma2 = roughness * roughness;

  float cos2alpha = NdotH * NdotH;
  float D = exp((cos2alpha - 1.) / (cos2alpha * sigma2)) / (PI * sigma2 * cos2alpha * cos2alpha);

  float F = fresnel + (1. - fresnel) * pow(1. - NdotV, 5.);
  float G = min(1., min(2. * NdotH * NdotV / VdotH, 2. * NdotH * NdotL / VdotH));
  return D * F * G / (4. * NdotV * NdotL);

  #elif SPECULAR == 3
  // Ward anisotropic
  // TODO

  #endif
}
#endif
//iq noise fn
float hash(float n) {
  return fract(sin(n) * 43758.5453);
}
float noise(in vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);

  f = f * f * (3.0 - 2.0 * f);
  float n = p.x + p.y * 57.0 + 113.0 * p.z;
  return mix(mix(mix(hash(n + 0.0), hash(n + 1.0), f.x), mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y), mix(mix(hash(n + 113.0), hash(n + 114.0), f.x), mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
}

#if defined(SHADING) && SHADING == 1
vec3 thinFilmInterference(float g) {
  // Approximate thin film interference
  // https://www.shadertoy.com/view/fsGfz3
  vec3 lambda = vec3(612.0, 535.0, 465.0);
  vec3 omega = g / lambda;
  vec3 col = vec3(cos(omega * 20000.0) * 0.5 + 0.5);
  col = mix(vec3(0.25), col, exp(-omega * 1000.0));
  return pow(col, vec3(1.0 / 2.2));
}
#endif

vec4 light(vec3 position, vec3 normal, vec3 rgb, vec2 uv) {

  #if SHADING == 0 // Input colors
  vec3 albedo = rgb;
  #elif SHADING == 1 // Gravity colors
  // Approximate thin film interference
  float noisedHeight = -position.y * .5 + noise(rgb + normal * 2.5 + vec3(time * .5));
  // vec3 albedo = hslToRgb(vec3(10. * (atan(noisedHeight) + ETA) / PI, .5, .5));
  vec3 albedo = thinFilmInterference((atan(noisedHeight) + ETA) / PI);
  #elif SHADING == 2 // Normal colors
  vec3 albedo = normal * .5 + .5;
  #elif SHADING == 3 // Position colors
  vec3 albedo = position * .5 + .5;
  #elif SHADING == 4 // Uv colors
  vec3 albedo = vec3(uv.xy, 0.);
  #elif SHADING == 5 // Instance colors
  vec3 albedo = hslToRgb(vec3(vId * .02, .5, .6));
  #elif SHADING == 6 // Vertex colors
  vec3 albedo = hslToRgb(vec3(vId * .02, .5, .6));
  #else
  vec3 albedo = rgb;
  #endif

  vec3 eyeDirection = eye - position;
  eyeDirection = normalize(eyeDirection);

  #ifdef REVERSED
  if(dot(eyeDirection, normal) < 0.) {
    albedo = 1. - albedo;
  }
  #endif

  #ifdef TEXTURE
  vec3 texAlbedo = texture(albedoMap, uv).rgb;

  // Get albedo hue
    #ifdef TINT
  vec3 hsl = rgbToHsl(albedo);
  // Apply albedo hue to texture albedo
  vec3 texHsl = rgbToHsl(texAlbedo);
  texHsl.r = hsl.r;
  albedo = hslToRgb(texHsl);
    #else
  albedo = texAlbedo;
    #endif

  mat3 tbn = getTangentFrame(eyeDirection, normal, uv);
  vec3 map = texture(normalMap, uv).xyz * 2. - 1.;
  normal = normalize(tbn * map);

  #endif

  vec3 lightDirection = eyeDirection;

  // ADS Ambient, Diffuse, Specular
  float diffuse = 1.;
  #ifdef DIFFUSE
  diffuse = getDiffuse(normal, uv, lightDirection, eyeDirection);
  #endif

  float specular = 0.;
  #ifdef SPECULAR
  specular = getSpecular(normal, uv, lightDirection, eyeDirection);
  #endif

  #ifdef TEXTURE
  float metalness = texture(armMap, uv).b;
  #else
  float metalness = METALNESS;
  #endif

  #ifdef FRESNEL
  // Fresnel
  vec3 halfVector = normalize(lightDirection + eyeDirection);
  float p = 1. - abs(dot(normal, halfVector));
  float f0 = mix(0.04, diffuse, metalness); // 1 -> 1.5

  float fresnel = mix(f0, 1., pow(p, FRESNEL));
  float reflectance = fresnel;
  float alpha = opacity * reflectance + specular; // For glass effect
  #else
  float reflectance = metalness;
  float alpha = opacity;
  #endif

  #ifdef ENVMAP
  vec3 envAlbedo = texture(envMap, reflect(-eyeDirection, normal)).rgb;
  // alpha = clamp(alpha + pow(length(envAlbedo), 2.) * .25, 0., 1.);
  albedo = mix(albedo, envAlbedo, reflectance);
  #endif

  float k = ambient + diffuse + specular;
  // Ambient occlusion
  #ifdef TEXTURE
  vec4 arm = texture(armMap, uv);
  k *= arm.r;
  #endif

  // TONE MAPPING
  // #ifdef TONEMAP
  // albedo = pow(albedo, vec3(1. / 2.2));
  // #endif

  vec4 color = vec4(k * albedo, alpha);

  return color;
}
`,vertexout:`#ifdef SHADING
vPosition = proj;
vNormal = norm;
vUv = uv;

#if (defined(TEXTURE) || (defined(SHADING) && SHADING > 0)) && DIMENSIONS >= 2
#ifdef EDGE
if(thickness < 45.) {
float repeat = 45. - thickness;
vUv.y = (2. * abs(vUv.y * repeat - floor(vUv.y * repeat + .5)));
}
#endif

#ifdef FACE
vec2 thetas = TAU * triangulation;
vec2 u = vec2(cos(thetas.x), sin(thetas.x));
vec2 v = vec2(cos(thetas.y), sin(thetas.y));

#if TESSELATION == 1
// We have right triangles so we need to adjust the u and v vectors
float f = cos(thetas.y - thetas.x);
if(gl_InstanceID % 2 == (sign(thetas.y - thetas.x) > 0. ? 1 : 0)) {
u *= f;
} else {
v *= f;
}
#endif

vec2 p = vUv.x * u + vUv.y * v;
vUv = .5 * (p + 1.);
#endif

#endif

#ifdef FACE
#ifdef TEXTURE
vPosition += vNormal * texture(displacementMap, vUv).r * .05;
#endif
#endif

gl_Position = viewProject(vPosition);
#else 
gl_Position = viewProject(proj);
#endif

#if defined(SHADING) && defined(GOURAUD)
vColor = light(vPosition, vNormal, color, vUv);
#else
vColor = color;
#endif

#ifdef SHADING 
  #if SHADING == 5
vId = float(gl_InstanceID);
  #elif SHADING == 6
vId = float(gl_VertexID);
  #endif
#endif
`},He=(e,t,n)=>{t=n?1:t||1,t=Math.max(0,t);let r=n?n.width:e.clientWidth*t|0,i=n?n.height:e.clientHeight*t|0;return e.width!==r||e.height!==i?(e.width=r,e.height=i,!0):!!n},Ue=(e,t)=>e.replace(/\bvecN\b/g,`vec${t}`).replace(/\bmatN\b/g,`mat${t}`).replace(/\bfovN\b/g,`fov${t}`).replace(/\bvecN_1\b/g,`vec${t-1}`).replace(/\bvec1\b/g,`float`).replace(/\b_N_\b/g,`${t}`).replace(/\b_Nf_\b/g,`${t}.`).replace(/\PROJECTION_N\b/g,`PROJECTION${t}`).replace(/\bvec[01]\b/g,`float`).replace(/\bmat[01]\b/g,`float`),We=(e,t)=>Ue(e.replace(/#loopN(\d)(.+?)#endloopN/gs,(e,n,r)=>{let i=[];for(let e=n;e<=t;e++)i.push(Ue(r.replace(/#ifN(\d)(.+?)(#elseN(.+?)):?#endifN/gs,(t,n,r,i,a)=>n===`${e}`?Ue(r,e):a||``),e));return i.join(`
`)}),t),Ge=(t,n,r,i)=>{let a=F[t.ambiance],o=``,s=e=>e.toString().includes(`.`)?e:`${e}.`;Object.entries({shading:e=>te.indexOf(e),diffuse:e=>u.indexOf(e),specular:t=>e.indexOf(t),ambient:e=>s(e),shininess:e=>s(e),metalness:e=>s(e),roughness:e=>s(e),opacity:e=>s(e),gouraud:e=>``,envmap:e=>e?!0:null,texture:e=>e?!0:null,reversed:e=>e?!0:null,tint:e=>e?!0:null,fresnel:e=>e?s(e):null,tesselation:e=>+(e===`full`)}).forEach(([e,t])=>{let n=Object.keys(a).includes(i)&&Object.keys(a[i]).includes(e)?a[i][e]:a[e];if(n!==!1){let r=t(n);r===!0&&(r=``),r!==null&&(o+=`#define ${e.toUpperCase()} ${r}\n`)}e===`opacity`&&n<1&&(a.transparent[i]=!0,o+=`#define TRANSPARENT
`,a.transparency===`oit`&&(o+=`#define OIT
`))}),o+=`#define DIMENSIONS ${t.dimensions}\n`;for(let e=3;e<=t.dimensions;e++)o+=`#define PROJECTION${e} ${ee.indexOf(t[`projection${e}`])-1}\n`;return o+=`#define CURVATURE ${t.space?.curvature||0}\n`,t.curve&&(o+=`#define SEGMENTS
`),Object.entries({...Ve,config:o}).forEach(([e,t])=>{n=n.replace(`#include ${e}`,t),r=r.replace(`#include ${e}`,t)}),[n,r].map(e=>We(e,t.dimensions))},Ke=(e,t,n,r,i)=>{if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let a=e.getShaderInfoLog(i),o=r,s=a.match(/ERROR: \d+:(\d+):/)?.[1];if(s){let e=parseInt(s),t=r.split(`
`),n=S(0,e-5),i=c(t.length,e+5);o=t.slice(n,i).map((e,t)=>(t===4?`=>`:`  `)+e).join(`
`)}return console.error(`An error occurred compiling the ${t}->${n} shader: ${a}`,o),a}},qe=(e,t,n)=>{if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){let r=e.getProgramInfoLog(n);return console.error(`Unable to initialize the ${t} shader program: ${r}`),r}},Je=(e,t,n,r,i=[])=>{let{gl:a}=e,o=a.createProgram(),s=a.createShader(a.VERTEX_SHADER),c=a.createShader(a.FRAGMENT_SHADER);if(Ke(a,t,`vertex`,n,s)||Ke(a,t,`fragment`,r,c)||(a.attachShader(o,s),a.attachShader(o,c),qe(a,t,o)))return;let l={program:o,vertexShader:s,fragmentShader:c,uniformsDef:i,recompile(e,n,r,i=null){Ke(a,t,`vertex`,n,this.vertexShader)||Ke(a,t,`fragment`,r,this.fragmentShader)||qe(a,t,this.program)||(i&&(this.uniformsDef=i),this.bindUniforms(e))},bindUniforms(e){this.uniforms={},this.uniformsDef.forEach(({name:t,type:n,value:r})=>{this.uniforms[t]=Ze(e,this.program,t,n),this.uniforms[t].update(r)})}};return l.bindUniforms(e),l},Ye=(e,t,n,r,i,a=null,o=null)=>{let{gl:s}=e;o||=s.FLOAT;let c=o===s.FLOAT?4:2,l={name:n,mesh:t,indices:Xe,instances:a,data:i,size:r,type:o,update(e=null,t=null,n=null){this.location!==-1&&(s.bindVertexArray(this.mesh.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),e===null&&t===null&&n===null?s.bufferData(s.ARRAY_BUFFER,this.data,s.STATIC_DRAW):(this.data.set(e,t*this.size),s.bufferSubData(s.ARRAY_BUFFER,t*this.size*c,this.data,t*this.size,n*this.size)))},extend(e,t,n=!1){if(s.bindVertexArray(this.mesh.vao),this.size=e,t&&(n&&t.length>=this.data.length&&t.set(this.data),this.data=t),this.location=s.getAttribLocation(this.mesh.program,this.name),this.location===-1)return;s.bindBuffer(s.ARRAY_BUFFER,this.buffer);let r=e>4?3:1;for(let e=0;e<r;e++)s.enableVertexAttribArray(this.location+e);for(let t=0;t<r;t++)s.vertexAttribPointer(this.location+t,e/r,this.type,!1,e*c,e/r*t*c);for(let e=0;e<r;e++)s.vertexAttribDivisor(this.location+e,this.instances||0);this.update()},refresh(){this.extend(this.size,this.data)},get(){s.bindVertexArray(this.mesh.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer);let e=new Float32Array(this.data.length);return s.getBufferSubData(s.ARRAY_BUFFER,0,e),e}};return l.buffer=s.createBuffer(),l.extend(r),l},Xe=(e,t,n)=>{let{gl:r}=e;r.bindVertexArray(t);let i=r.createBuffer();return r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,i),r.bufferData(r.ELEMENT_ARRAY_BUFFER,n,r.STATIC_DRAW),{buffer:i,vao:t,indices:n,count:n.length,update(e){r.bindVertexArray(this.vao),this.indices=e,this.count=e.length,r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.buffer),r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)}}},Ze=(e,t,n,r)=>{let{gl:i}=e;return{program:t,update(e){if(i.useProgram(this.program),!r.startsWith(`m0`)){if(r.startsWith(`m1`)&&(r=r.replace(`m`,``)),r.startsWith(`m`)){let a=parseInt(r.slice(1,2));if(a>4)for(let r=0;r<a;r++){let o=i.getUniformLocation(t,`${n}.c${r+1}.v`);if(o!==null&&i.uniform4fv(o,e[r][0]),a-4==1){let a=i.getUniformLocation(t,`${n}.c${r+1}.u`);a!==null&&i.uniform1f(a,e[r][1])}else if(a-4>1){let o=i.getUniformLocation(t,`${n}.c${r+1}.u`);if(o!==null&&i[`uniform${c(a-4,4)}fv`](o,e[r][1]),a-8==1){let a=i.getUniformLocation(t,`${n}.c${r+1}.t`);a!==null&&i.uniform1f(a,e[r][2])}}}else{let a=i.getUniformLocation(t,n);a!==null&&i[`uniformMatrix${r.slice(1)}`](a,!1,e)}}else{let a=i.getUniformLocation(t,n);a!==null&&i[`uniform${r}`](a,e)}}},get(){i.useProgram(this.program);let e=i.getUniformLocation(t,n);if(e!==null)return i.getUniform(this.program,e)}}},L=(e,t,n=null)=>{let{gl:r}=e,i=n?~~(n*r.drawingBufferWidth):r.drawingBufferWidth,a=n?~~(n*r.drawingBufferHeight):r.drawingBufferHeight,o=r.createTexture();return r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,n?r.LINEAR:r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,n?r.LINEAR:r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texStorage2D(r.TEXTURE_2D,1,t,i,a),{texture:o,width:i,height:a}},R={},Qe=[`albedo`,`normal`,`arm`,`displacement`],$e=(e,t,n)=>{let{gl:r}=e,i={width:4096,height:4096,listeners:[],index:n};for(let n=0;n<Qe.length;n++){let a=Qe[n];r.activeTexture(r.TEXTURE0+i.index+n);let o=ze[t][a];i[a]=r.createTexture(),r.bindTexture(r.TEXTURE_2D,i[a]);let s=o&&R[o]||null;if(r.texImage2D(r.TEXTURE_2D,0,r.RGBA,i.width,i.height,0,r.RGBA,r.UNSIGNED_BYTE,s?.src&&s?.complete?s:null),r.generateMipmap(r.TEXTURE_2D),!o)return i;if(s||(s=new Image,s.crossOrigin=`anonymous`,R[o]=s),!s.src||!s.complete){let t=()=>{i.listeners.splice(i.listeners.findIndex(([e])=>e===s),1),R[o]=s,r.activeTexture(r.TEXTURE0+i.index+n),r.bindTexture(r.TEXTURE_2D,i[a]),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.generateMipmap(r.TEXTURE_2D),B(e)};s.addEventListener(`load`,t),s.src=o,i.listeners.push([s,t])}}return i},et=(e,t)=>{let{gl:n}=e;for(let e=0;e<Qe.length;e++){let r=Qe[e];n.deleteTexture(t[r])}},tt=(e,t,n)=>{let{gl:r}=e,i={texture:r.createTexture(),width:2048,height:2048,index:n,listeners:[]},a=Be[t];r.activeTexture(r.TEXTURE0+i.index),r.bindTexture(r.TEXTURE_CUBE_MAP,i.texture);for(let e=0;e<6;e++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,r.RGBA,i.width,i.height,0,r.RGBA,r.UNSIGNED_BYTE,null);let o=R[a];if(o?.src&&o?.complete&&(it(e.gl,o,i),r.bindTexture(r.TEXTURE_CUBE_MAP,i.texture),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.generateMipmap(r.TEXTURE_CUBE_MAP)),R[a]||(o=new Image,o.crossOrigin=`anonymous`,R[a]=o),!o.src||!o.complete){let t=()=>{i.listeners.splice(i.listeners.findIndex(([e])=>e===o),1),r.activeTexture(r.TEXTURE0+i.index),r.bindTexture(r.TEXTURE_CUBE_MAP,i.texture),it(e.gl,o,i),r.activeTexture(r.TEXTURE0+i.index),r.bindTexture(r.TEXTURE_CUBE_MAP,i.texture),r.generateMipmap(r.TEXTURE_CUBE_MAP),R[a]=o,B(e)};o.addEventListener(`load`,t),o.src=a,i.listeners.push([o,t])}return i},nt=e=>{e.listeners.forEach(([e,t])=>{e.removeEventListener(`load`,t)}),e.listeners=[]},rt=(e,t,n,r,i=[])=>{let a={name:t,vertex:n,fragment:r,...Je(e,t,n,r,i),recompileProgram(e){this.recompile(e,this.vertex,this.fragment,i)}};return{[t]:a}},it=(e,t,n)=>{let r=e.createFramebuffer(),i={width:t.width,height:t.height};e.bindFramebuffer(e.FRAMEBUFFER,r);let a=e.getParameter(e.MAX_TEXTURE_SIZE);if(a<S(i.width,i.height)){let n=document.createElement(`canvas`);i.width>i.height?(n.width=e.getParameter(e.MAX_TEXTURE_SIZE),n.height=a/i.width*i.height):(n.height=e.getParameter(e.MAX_TEXTURE_SIZE),n.width=a/i.height*i.width),i.width=n.width,i.height=n.height;let r=n.getContext(`2d`);r.drawImage(t,0,0,n.width,n.height),t=r.getImageData(0,0,n.width,n.height)}let o=e.createTexture();e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,i.width,i.height,0,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D);let s=e.createProgram(),c=e.createShader(e.VERTEX_SHADER),l=e.createShader(e.FRAGMENT_SHADER);if(!Ke(e,`hdritocube`,`vertex`,`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,c)&&!Ke(e,`hdritocube`,`fragment`,`#version 300 es
precision highp float;

uniform sampler2D hdri;
uniform int part;

in vec2 uv;
out vec4 fragColor;
const float PI = 3.14159265359;

vec3 uvToXYZ(int face, vec2 uv) {
  if(face == 0)
    return vec3(1., uv.y, -uv.x);

  else if(face == 1)
    return vec3(-1., uv.y, uv.x);

  else if(face == 2)
    return vec3(+uv.x, -1., +uv.y);

  else if(face == 3)
    return vec3(+uv.x, 1., -uv.y);

  else if(face == 4)
    return vec3(+uv.x, uv.y, 1.);

  else //if(face == 5)
  {
    return vec3(-uv.x, +uv.y, -1.);
  }
}
vec2 dirToUV(vec3 dir) {
  return vec2(0.5 + 0.5 * atan(dir.z, dir.x) / PI, 1. - acos(dir.y) / PI);
}

void main() {
  vec3 scan = uvToXYZ(part, uv * 2. - 1.);
  vec3 direction = normalize(scan);
  vec2 src = dirToUV(direction);

  fragColor = vec4(texture(hdri, src).rgb, 1.);
}
`,l)){e.attachShader(s,c),e.attachShader(s,l),qe(e,`hdritocube`,s),e.useProgram(s),e.uniform1i(e.getUniformLocation(s,`hdri`),7),e.uniform1i(e.getUniformLocation(s,`part`),0),e.viewport(0,0,n.width,n.height),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE);for(let t=0;t<6;t++)e.uniform1i(e.getUniformLocation(s,`part`),t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n.texture,0),e.uniform1i(e.getUniformLocation(s,`face`),t),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3);e.deleteTexture(o),e.deleteFramebuffer(r),e.viewport(0,0,e.canvas.width,e.canvas.height),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null)}},at=(e,t,n,r)=>{let{gl:i}=e;i.bindRenderbuffer(i.RENDERBUFFER,t),r?i.renderbufferStorageMultisample(i.RENDERBUFFER,r,n,i.drawingBufferWidth,i.drawingBufferHeight):i.renderbufferStorage(i.RENDERBUFFER,n,i.drawingBufferWidth,i.drawingBufferHeight),i.bindRenderbuffer(i.RENDERBUFFER,null)},ot=({radius:e=1,widthSegments:t=16,segments:n=16}={})=>{let r=[],i=[],a=[],o=[],s=0,c=[];for(let r=0;r<=n;r++){let l=[],u=r/n,d=0;r===0?d=.5/t:r===n&&(d=-.5/t);for(let n=0;n<=t;n++){let r=n/t,c=[-e*f(r*m)*C(u*p),e*f(u*p),e*C(r*m)*C(u*p)];i.push(...c);let h=(c[0]**2+c[1]**2+c[2]**2)**-.5;a.push(...c.map(e=>e*h)),o.push(r+d,1-u),l.push(s++)}c.push(l)}for(let e=0;e<n;e++)for(let i=0;i<t;i++){let t=c[e][i+1],a=c[e][i],o=c[e+1][i],s=c[e+1][i+1];e!==0&&r.push(t,a,s),e!==n-1&&r.push(a,o,s)}return{vertices:i,normals:a,uvs:o,indices:r}},st=({radius:e=null,radiusTop:t=1,radiusBottom:n=1,height:r=1,radialSegments:i=8,segments:a=1}={})=>{let o=[],s=[],c=[],l=[];e!==null&&(t=e,n=e);let u=0,d=[],p=r/2,h=(n-t)/r;for(let e=0;e<=a;e++){let o=[],g=e/a,_=g*(n-t)+t;for(let e=0;e<=i;e++){let t=e/i,n=t*m,a=C(n),d=f(n),v=[_*a,-g*r+p,_*d];s.push(...v);let y=[a,h,d],b=(y[0]**2+y[1]**2+y[2]**2)**-.5;c.push(...y.map(e=>e*b)),l.push(t,1-g),o.push(u++)}d.push(o)}for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=d[t][e],r=d[t+1][e],i=d[t+1][e+1],a=d[t][e+1];o.push(n,r,a),o.push(r,i,a)}return{vertices:s,normals:c,uvs:l,indices:o}},ct=({segments:e=3}={})=>{let t=[],n=[],r=[],i=[],a=1/e;for(let t=0;t<e+1;t++)for(let e=0;e<t+1;e++)n.push((2*e-t)*a/2,t*a,0),r.push(0,0,1),i.push(a*(t-e),a*e);for(let n=1;n<e+1;n++)for(let r=0;r<n;r++){let i=n*(n+1)/2+r,a=n*(n-1)/2+r;if(t.push(i,a,i+1),n<e){let e=(n+1)*(n+2)/2+r;t.push(e+1,i,i+1)}}return{vertices:n,normals:r,uvs:i,indices:t}},lt=`#include globals
#include fragment
`,ut=`#include globals
#include dimensions
#define EDGE
#define EDGE_METHOD 0

uniform float thickness;
uniform matN metric;
uniform matN matrix;

in vec2 uv;
in vec3 normal;
in vec3 color;

#if DIMENSIONS < 2
in float position;
in float target;
#elif DIMENSIONS == 2
in vec2 position;
in vec2 target;
#elif DIMENSIONS == 3
in vec3 position;
in vec3 target;
#elif DIMENSIONS == 4
in vec4 position;
in vec4 target;
#elif DIMENSIONS >= 5
in mat3 position;
in mat3 target;
#endif

#include vertexouthead
#include project

void main() {
  vecN positionN = multiplyMatrix(matrix, adapt(position));
  vecN targetN = multiplyMatrix(matrix, adapt(target));

  vecN pos = nmix(positionN, targetN, uv.y);
  vecN next = nmix(positionN, targetN, uv.y + DT);
  // Position segments on hypersurface

  #if defined(SEGMENTS) && CURVATURE != 0 && DIMENSIONS >= 2
  pos = xnormalize(pos);
  next = xnormalize(next);
  #endif

  vec3 proj = xproject(pos);
  vec3 nextProj = xproject(next);
  vec3 tangent = proj - nextProj;
  if(length(tangent) < 1e-6) {
    tangent = xproject(positionN) - xproject(targetN);
  }
  tangent = normalize(tangent);

  #if DIMENSIONS < 3 || (PROJECTION3 != -1 && PROJECTION3 != 8)
  vec3 norm = vec3(0, 0, -1);
  #elif EDGE_METHOD == 0
  vec3 norm = cross(nextProj + NOISE, proj);
  #else
  // Find a stable norm for the whole tube
  vecN mid = nmix(positionN, targetN, .5);

  vec3 start = xproject(positionN);
  vec3 end = xproject(targetN);
  #if defined(SEGMENTS) && CURVATURE != 0
  mid = xnormalize(mid);
  #endif
  vec3 middle = xproject(mid);
  vec3 norm = cross(end - start, middle - start);

  // If there is no curvature the tube will be straight:
  if(length(norm) < 1e-4) {
    middle += NOISE;
    norm = cross(end - start, middle - start);
  }
  #endif

  // Rodrigues' rotation formula: rotate norm around tangent by angle r:
  float r = uv.x * TAU;
  norm = normalize(norm * cos(r) + cross(tangent, norm) * sin(r));

  float size = thickness;
  #ifdef TEXTURE
  if(thickness > 45.) {
    size += texture(displacementMap, uv).r;
  }
  #endif
  proj = inflate(proj, pos, norm, size);
  #include vertexout
}
`,dt=`#include globals
#include fragment
`,ft=`#include globals
#include dimensions
#define FACE

uniform matN metric;
uniform matN matrix;

in vec2 uv;
in vec3 normal;
in vec3 color;
in vec2 triangulation;

#if DIMENSIONS < 2
in float position;
in float target;
in float center;
#elif DIMENSIONS == 2
in vec2 position;
in vec2 target;
in vec2 center;
#elif DIMENSIONS == 3
in vec3 position;
in vec3 target;
in vec3 center;
#elif DIMENSIONS == 4
in vec4 position;
in vec4 target;
in vec4 center;
#elif DIMENSIONS >= 5
in mat3 position;
in mat3 target;
in mat3 center;
#endif

#include vertexouthead
#include project

void main() {
  vecN positionN = multiplyMatrix(matrix, adapt(position));
  vecN targetN = multiplyMatrix(matrix, adapt(target));
  vecN centerN = multiplyMatrix(matrix, adapt(center));

  vecN pos = trix(centerN, positionN, targetN, uv);
  vecN next = trix(centerN, positionN, targetN, uv - vec2(NOISE.x, DT));
  vecN other = trix(centerN, positionN, targetN, uv - vec2(DT, NOISE.z));

  #if defined(SEGMENTS) && CURVATURE != 0
  if(ndot(pos, pos) > 1e-6) {
    pos = xnormalize(pos);
  }
  next = xnormalize(next);
  other = xnormalize(other);
  #endif

  vec3 proj = xproject(pos);
  #if DIMENSIONS < 3
  vec3 norm = vec3(0, 0, -1);
  #else
  vec3 drdx = xproject(next) - proj;
  vec3 drdy = xproject(other) - proj;

  vec3 norm = normalize(cross(drdx, drdy));
  #endif
  #include vertexout
}
`,pt=`#include globals
#include fragment
`,mt=`#include globals
#include dimensions
#define VERTEX

uniform float thickness;
uniform matN metric;
uniform matN matrix;

in vec2 uv;
in vec3 normal;
in vec3 color;

#if DIMENSIONS < 2
in float position;
#elif DIMENSIONS == 2
in vec2 position;
#elif DIMENSIONS == 3
in vec3 position;
#elif DIMENSIONS == 4
in vec4 position;
#elif DIMENSIONS >= 5
in mat3 position;
#endif

#include vertexouthead
#include project

void main() {
  vecN pos = multiplyMatrix(matrix, adapt(position));

  #if defined(SEGMENTS) && CURVATURE != 0 && DIMENSIONS >= 2
    // Normalization is done mainly to remove OOD points
  pos = xnormalize(pos);
  #endif

  vec3 proj = xproject(pos);
  vec3 norm = normal;
  #if (defined(TEXTURE) || (defined(SHADING) && SHADING == 3)) && DIMENSIONS >= 2
  vecN normN = multiplyMatrix(matrix, vecNFromVec3(normal));
  norm = normalize(pureproject(normN));
  #endif
  float size = thickness;
  #ifdef TEXTURE
  size += texture(displacementMap, uv).r;
  #endif
  proj = inflate(proj, pos, norm, size);
  #include vertexout
}
`,ht=e=>e>4?9:e<1?1:e,gt=new Map,_t=(e,t)=>{let n=gt.get(e);return n===void 0&&(n=t(),gt.set(e,n)),n},vt={vertex:(e,t)=>{let n=t||`medium`;return _t(`vertex:${n}`,()=>ot({lowest:{widthSegments:6,segments:2},lower:{widthSegments:8,segments:4},low:{widthSegments:8,segments:8},lowish:{widthSegments:12,segments:8},medium:{widthSegments:16,segments:16},highish:{widthSegments:32,segments:16},high:{widthSegments:32,segments:32},higher:{widthSegments:64,segments:32},ultra:{widthSegments:128,segments:64}}[n]))},edge:(e,t)=>{let n=t||`medium`;return _t(`edge:${e}:${n}`,()=>st({lowest:{segments:e?4:1,radialSegments:4},lower:{segments:e?8:1,radialSegments:5},low:{segments:e?12:1,radialSegments:6},lowish:{segments:e?14:1,radialSegments:7},medium:{segments:e?16:1,radialSegments:8},highish:{segments:e?24:1,radialSegments:10},high:{segments:e?32:1,radialSegments:12},higher:{segments:e?64:1,radialSegments:16},ultra:{segments:e?128:1,radialSegments:32}}[n]))},face:(e,t)=>{let n=t||`medium`;return _t(`face:${e}:${n}`,()=>ct({lowest:{segments:e?4:1},lower:{segments:e?8:1},low:{segments:e?12:1},lowish:{segments:e?14:1},medium:{segments:e?16:1},highish:{segments:e?24:1},high:{segments:e?32:1},higher:{segments:e?64:1},ultra:{segments:e?128:1}}[n]))}},yt=(e,t,n,i,a,o,s,c=[`position`])=>{let{gl:l}=e,u=a(e.curve,e.detail),d=e=>[{name:`viewProjection`,type:`m4fv`,value:E(r(4))},{name:`matrix`,type:`m${e.dimensions}fv`,value:E(e.matrix)},{name:`eye`,type:`3fv`,value:[0,0,0]},{name:`metric`,type:`m${e.dimensions}fv`,value:E(r(e.dimensions))},{name:`time`,type:`1f`,value:0},{name:`zoom`,type:`1f`,value:1},{name:`envMap`,type:`1i`,value:1},{name:`albedoMap`,type:`1i`,value:2},{name:`normalMap`,type:`1i`,value:3},{name:`armMap`,type:`1i`,value:4},{name:`displacementMap`,type:`1i`,value:5},...[`vertex`,`edge`].includes(t)?[{name:`thickness`,type:`1f`,value:0}]:[],...D(3,e.dimensions+1,1,!0).map(t=>({name:`fov${t}`,type:`1f`,value:e[`fov${t}`]}))];s=ht(s);let f={attributes:{},varying:c,vertex:n,type:t,fragment:i,...Je(e,t,...Ge(e,n,i,t),d(e)),recompileProgram(e){let[t,n]=Ge(e,this.vertex,this.fragment,this.type);this.recompile(e,t,n,d(e)),Object.entries(this.attributes).forEach(([e,t])=>{t.refresh()})},changeArity(e){e=ht(e),this.arity!==e&&(this.arity=e,this.extendAttributes(this.instances))},extendAttributes(e){this.instances=e,c.forEach(t=>{this.attributes[t].extend(this.arity,new Float32Array(e*this.arity),!0)}),this.attributes.color.extend(3,new Float32Array(e*3),!0),this.attributes.triangulation?.extend(2,new Float32Array(e*2),!0)},updateGeometry(e){let t=a(e.curve,e.detail);this.indices.update(new Uint16Array(t.indices)),this.attributes.vertex.extend(3,new Float32Array(t.vertices)),this.attributes.uv.extend(2,new Float32Array(t.uvs)),this.attributes.normal.extend(3,new Float32Array(t.normals))},fillGeometry(e,t){if(t.arity===this.arity){this.count=t.start+t.size,this.instances<this.count&&this.extendAttributes(this.count);for(let n=0;n<this.varying.length;n++){let r=this.varying[n];this.attributes[r].update(e[n],t.start,t.size)}}},fillColor(e,t){t.arity===this.arity&&(this.count=t.start+t.size,this.instances<this.count&&this.extendAttributes(this.count),this.attributes.color.update(e,t.start,t.size))},fillTriangulation(e,t){t.arity===this.arity&&(this.count=t.start+t.size,this.instances<this.count&&this.extendAttributes(this.count),this.attributes.triangulation.update(e,t.start,t.size))},render(e){if(!this.count)return;let{gl:t}=e;t.useProgram(this.program),t.bindVertexArray(this.vao),t.drawElementsInstanced(t.TRIANGLES,this.indices.count,t.UNSIGNED_SHORT,0,this.count)}};return f.vao=l.createVertexArray(),f.indices=Xe(e,f.vao,new Uint16Array(u.indices)),f.attributes.vertex=Ye(e,f,`vertex`,3,new Float32Array(u.vertices)),f.attributes.uv=Ye(e,f,`uv`,2,new Float32Array(u.uvs)),f.attributes.normal=Ye(e,f,`normal`,3,new Float32Array(u.normals)),f.attributes.color=Ye(e,f,`color`,3,new Float32Array(o*3),1),t===`face`&&(f.attributes.triangulation=Ye(e,f,`triangulation`,2,new Float32Array(o*2),1)),c.forEach(t=>{f.attributes[t]=Ye(e,f,t,s,new Float32Array(o*s),1)}),f.type=t,f.arity=s,f.instances=o,f.count=0,{[t]:f}};function bt(e){return{meshes:k.slice(0,3),...yt(e,`vertex`,mt,pt,vt.vertex,1024,e.dimensions),...yt(e,`edge`,ut,lt,vt.edge,1024,e.dimensions,[`position`,`target`]),...yt(e,`face`,ft,dt,vt.face,1024,e.dimensions,[`position`,`target`,`center`]),reset(){for(let e=0;e<this.meshes.length;e++)this[this.meshes[e]].count=0},changeArity(e){for(let t=0;t<this.meshes.length;t++)this[this.meshes[t]].changeArity(e)},updateGeometries(e){for(let t=0;t<this.meshes.length;t++)this[this.meshes[t]].updateGeometry(e)},recompilePrograms(e){for(let t=0;t<this.meshes.length;t++)this[this.meshes[t]].recompileProgram(e)},updateUniforms(e,t=!1,n=null){for(let r=0;r<this.meshes.length;r++){let i=this.meshes[r],a=this[i];if(!t){a.uniforms.metric.update(E(e.space.metric)),a.uniforms.matrix.update(E(e.matrix));for(let t=4;t<=e.dimensions;t++)a.uniforms[`fov${t}`].update(1/d(p*e[`fov${t}`]*.5/180));i===`vertex`?a.uniforms.thickness.update(e.sizeVertex):i===`edge`&&a.uniforms.thickness.update(e.sizeEdge)}a.uniforms.viewProjection.update(e.camera.viewProjection),a.uniforms.zoom.update(t?n:e.zoom),a.uniforms.eye.update(e.camera.eye),a.uniforms.time.update(performance.now()/1e3)}},fillGeometry(e){for(let t=0;t<this.meshes.length;t++){let n=this.meshes[t],r=this[n];e.data[t]&&r.fillGeometry(e.data[t],e.infos[t])}},fillColor(e){for(let t=0;t<this.meshes.length;t++){let n=this.meshes[t],r=this[n];e.data[t]&&r.fillColor(e.data[t],e.infos[t]),e.infos[t].nextIsTri&&(r.fillTriangulation(e.data[t+1],e.infos[t]),t++)}}}}var z={afterImage:0,sizePulse:1},xt=`#version 300 es
precision highp float;

uniform sampler2D screen;
uniform sampler2D afterImage;
uniform float strength;

in vec2 uv;
out vec4 fragColor;

void main() {
  vec3 color = texture(screen, uv).rgb;
  vec3 prevColor = texture(afterImage, uv).rgb;
  prevColor *= max(sign(prevColor - 0.02f), 0.f);
  fragColor = vec4(max(color, prevColor * strength), 1.f);
}
`,St=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,Ct=`#version 300 es
precision highp float;

uniform sampler2D screen;
uniform sampler2D bloom;
uniform float exposure;
uniform float strength;

in vec2 uv;
out vec4 fragColor;
void main() {
  vec3 color = texture(screen, uv).rgb;
  vec3 blooming = texture(bloom, uv).rgb;
  color = color + blooming * strength;
  // color = vec3(1.f) - exp(-color);
  color /= color + vec3(1.f);
  color *= exposure;
  fragColor = vec4(color, 1.f);
}
`,wt=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,Tt=`#version 300 es
precision highp float;

uniform float offset;
uniform sampler2D screen;

in vec2 uv;
out vec4 fragColor;

void main() {
  vec2 halfpixel = offset * .5f / vec2(textureSize(screen, 0));
  vec4 sum = texture(screen, uv) * 4.0f;
  sum += texture(screen, uv - halfpixel);
  sum += texture(screen, uv + halfpixel);
  sum += texture(screen, uv + vec2(halfpixel.x, -halfpixel.y));
  sum += texture(screen, uv - vec2(halfpixel.x, -halfpixel.y));
  fragColor = sum / 8.0f;
}
`,Et=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,Dt=`#version 300 es
precision highp float;

uniform sampler2D accumTexture;
uniform sampler2D revealageTexture;

in vec2 uv;
out vec4 fragColor;

void main() {
  vec4 accum = texture(accumTexture, uv);
  float r = accum.a;
  accum.a = texture(revealageTexture, uv).r;
  fragColor = vec4(accum.rgb / clamp(accum.a, 1e-4f, 5e4f), r);
}
`,Ot=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`,kt=`#version 300 es
precision highp float;

uniform samplerCube cubeMap;
uniform mat4 viewProjectionInverse;

in vec2 uv;
out vec4 fragColor;

void main() {
  vec4 position = vec4(2.0 * uv - 1.0, 1.0, 1.0);
  vec4 t = viewProjectionInverse * position;
  vec3 dir = normalize(t.xyz / t.w);
  fragColor = texture(cubeMap, dir);
}
`,At=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 1.0, 1.0);
}
`,jt=`#version 300 es
precision highp float;

uniform float offset;
uniform sampler2D screen;

in vec2 uv;
out vec4 fragColor;

void main() {
  vec2 halfpixel = offset * .5f / vec2(textureSize(screen, 0));
  vec4 sum = texture(screen, uv + vec2(-halfpixel.x * 2.0f, 0.0f));
  sum += texture(screen, uv + vec2(-halfpixel.x, halfpixel.y)) * 2.0f;
  sum += texture(screen, uv + vec2(0.0f, halfpixel.y * 2.0f));
  sum += texture(screen, uv + vec2(halfpixel.x, halfpixel.y)) * 2.0f;
  sum += texture(screen, uv + vec2(halfpixel.x * 2.0f, 0.0f));
  sum += texture(screen, uv + vec2(halfpixel.x, -halfpixel.y)) * 2.0f;
  sum += texture(screen, uv + vec2(0.0f, -halfpixel.y * 2.0f));
  sum += texture(screen, uv + vec2(-halfpixel.x, -halfpixel.y)) * 2.0f;
  fragColor = sum / 12.0f;
}
`,Mt=`#version 300 es

out vec2 uv;

void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}
`;function Nt(e){return{...rt(e,`oit`,Ot,Dt,[{name:`accumTexture`,type:`1i`,value:0},{name:`revealageTexture`,type:`1i`,value:1}]),...rt(e,`down`,Et,Tt,[{name:`screen`,type:`1i`,value:0},{name:`offset`,type:`1f`,value:0}]),...rt(e,`up`,Mt,jt,[{name:`screen`,type:`1i`,value:0},{name:`offset`,type:`1f`,value:0}]),...rt(e,`afterImage`,St,xt,[{name:`screen`,type:`1i`,value:0},{name:`afterImage`,type:`1i`,value:1},{name:`strength`,type:`1f`,value:1}]),...rt(e,`bloom`,wt,Ct,[{name:`screen`,type:`1i`,value:0},{name:`bloom`,type:`1i`,value:1},{name:`exposure`,type:`1f`,value:1},{name:`strength`,type:`1f`,value:1}]),...rt(e,`skybox`,At,kt,[{name:`cubeMap`,type:`1i`,value:0},{name:`viewProjectionInverse`,type:`m4fv`,value:E(r(4))}]),updateUniforms(e){this.skybox.uniforms.viewProjectionInverse.update(e.camera.viewProjectionInverse)}}}var Pt=e=>{let{gl:t}=e;e.texturesFor=e.ambiance;let n=F[e.ambiance],r=e.msaa?c(e.msaaSamples,e.gl.getParameter(e.gl.MAX_SAMPLES)):0;if(t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,e.fb.base),at(e,e.rb.base,t.RGBA8,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,e.rb.base),at(e,e.rb.depth,t.DEPTH_COMPONENT24,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e.rb.depth),e.fb.oit&&(t.deleteFramebuffer(e.fb.oit),e.fb.oit=null),e.textures.oitAccum&&(t.deleteTexture(e.textures.oitAccum.texture),e.textures.oitAccum=null),e.textures.oitReveal&&(t.deleteTexture(e.textures.oitReveal.texture),e.textures.oitReveal=null),e.rb.depth_copy&&t.deleteRenderbuffer(e.rb.depth_copy),n.transparency===`oit`&&(e.fb.oit=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,e.fb.oit),r?(e.rb.depth_copy=t.createRenderbuffer(),at(e,e.rb.depth_copy,t.DEPTH_COMPONENT24),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e.rb.depth_copy)):t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e.rb.depth),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),e.textures.oitAccum=L(e,t.RGBA16F),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.textures.oitAccum.texture,0),e.textures.oitReveal=L(e,t.R16F),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,e.textures.oitReveal.texture,0)),e.fb.afterImage&&(t.deleteFramebuffer(e.fb.afterImage),e.fb.afterImage=null),e.textures.afterImageLastScreen&&(t.deleteTexture(e.textures.afterImageLastScreen.texture),e.textures.afterImageLastScreen=null),e.textures.afterImageScreen&&(t.deleteTexture(e.textures.afterImageScreen.texture),e.textures.afterImageScreen=null),e.textures.afterImageOutScreen&&(t.deleteTexture(e.textures.afterImageOutScreen.texture),e.textures.afterImageOutScreen=null),(n.afterImage||z.afterImage>0)&&(e.fb.afterImage=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,e.fb.afterImage),e.textures.afterImageLastScreen=L(e,t.RGBA8),e.textures.afterImageScreen=L(e,t.RGBA8),e.textures.afterImageOutScreen=L(e,t.RGBA8)),e.fb.kawase&&(t.deleteFramebuffer(e.fb.kawase),e.fb.kawase=null),e.fb.bloom&&(t.deleteFramebuffer(e.fb.bloom),e.fb.bloom=null),e.textures.kawase){for(let n=0;n<e.textures.kawase.length;n++)t.deleteTexture(e.textures.kawase[n].texture);e.textures.kawase=null}if(e.textures.blur&&(t.deleteTexture(e.textures.blur.texture),e.textures.blur=null),e.textures.bloom&&(t.deleteTexture(e.textures.bloom.texture),e.textures.bloom=null),n.glow){e.fb.kawase=t.createFramebuffer(),e.fb.bloom=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,e.fb.kawase),e.textures.kawase=[];for(let r=0;r<n.glow.steps;r++)e.textures.kawase[r]=L(e,t.RGBA8,n.glow.pow**-r);e.textures.blur=L(e,t.RGBA8),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.textures.blur.texture,0),t.bindFramebuffer(t.FRAMEBUFFER,e.fb.bloom),e.textures.bloom=L(e,t.RGBA8),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.textures.bloom.texture,0)}},Ft=e=>{let{gl:t}=e,n=F[e.ambiance];e.textures.skybox&&(t.deleteTexture(e.textures.skybox.texture),nt(e.textures.skybox),e.textures.skybox=null),n.skybox&&e.skybox!==`none`&&(e.textures.skybox=tt(e,e.skybox||n.skybox,0)),e.textures.envmap&&(t.deleteTexture(e.textures.envmap.texture),nt(e.textures.envmap),e.textures.envmap=null),n.envmap&&e.envmap!==`none`&&(e.textures.envmap=tt(e,e.envmap||n.envmap,1))},It=e=>{let t=F[e.ambiance];e.textures.mesh&&(nt(e.textures.mesh),et(e,e.textures.mesh),e.textures.mesh=null),t.texture&&e.texture!==`none`&&(e.textures.mesh=$e(e,e.texture||t.texture,2))},Lt=window.location.search.includes(`stats`),Rt;Lt&&(Rt=new Fe.default,Rt.dom.id=`stats`,document.body.appendChild(Rt.dom));var zt=0,Bt=(e,t,n)=>{let r=document.getElementById(`webgl2`);r||(r=document.createElement(`canvas`),r.id=`webgl2`,document.body.insertBefore(r,document.body.firstChild));let i=r.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!0,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});if(i||=r.getContext(`webgl2`),r.addEventListener(`webglcontextlost`,t,!1),r.addEventListener(`webglcontextrestored`,n,!1),e={...e,gl:i},!i){console.error(`Unable to initialize WebGL. Your browser may not support it.`);return}i.getExtension(`EXT_color_buffer_float`),i.enable(i.DEPTH_TEST),Ae(i);let o={zoom:e.zoom,fov:p/3,eye:[0,0,0],rotation:Se(0,Math.PI),near:.01,far:1e3,update(e){let t=Te(0,0,this.zoom),n=[0,0,this.zoom,0];this.eye=a(this.rotation,n).slice(0,3);let r=Ce(b(this.rotation,t));this.aspect=e?e.fullWidth/e.fullHeight:i.canvas.clientWidth/i.canvas.clientHeight;let o=c(this.aspect,1),s={left:0,right:0,top:0,bottom:0,near:this.near,far:this.far};s.top=this.near*d(this.fov/2)/o;let l=2*s.top,u=this.aspect*l;s.left=-.5*u,e&&(s.left+=e.x*u/e.fullWidth,s.top-=e.y*l/e.fullHeight,u*=e.width/e.fullWidth,l*=e.height/e.fullHeight),s.bottom=s.top-l,s.right=s.left+u;let f=y(s),p=b(f,r);this.viewProjection=E(p),this.viewProjectionInverse=E(Ce(p))},center(){this.eye=[0,0,0],this.rotation=Se(0,Math.PI),this.update()}};o.update();let s=Nt(e),l=bt(e),u={base:i.createRenderbuffer(),depth:i.createRenderbuffer()},f={base:i.createFramebuffer()},m={};return{...e,gl:i,camera:o,meshes:l,passes:s,rb:u,fb:f,textures:m}},Vt=(e,t=null)=>{e.camera.fov=e.fov3?p*e.fov3/180:1,t!==null&&(e.camera.zoom=t===null?e.zoom:t),e.camera.update(),e.meshes.updateUniforms(e,!0,t),e.passes.updateUniforms(e)},Ht=e=>{let t=F[e.ambiance];e.gl.clearColor(...t.background),t.glow&&(e.passes.bloom.uniforms.exposure.update(t.glow.exposure),e.passes.bloom.uniforms.strength.update(t.glow.strength),e.passes.down.uniforms.offset.update(t.glow.offset.down),e.passes.up.uniforms.offset.update(t.glow.offset.up)),t.afterImage&&e.passes.afterImage.uniforms.strength.update(t.afterImage)},B=(e,t)=>{if(!e.gl)return;let n=performance.now(),r=zt>0?c((n-zt)/1e3,.1):1/60;zt=n,Lt&&Rt.update();let{gl:i}=e;Ne(i);let a=e.msaa?c(e.msaaSamples,e.gl.getParameter(e.gl.MAX_SAMPLES)):0,o=F[e.ambiance];He(i.canvas,e.subsampling,t)&&(i.viewport(0,0,i.canvas.width,i.canvas.height),Pt(e),e.camera.update(t),e.meshes.updateUniforms(e,!0,e.zoom),e.passes.updateUniforms(e)),e.ambiance!==e.texturesFor&&(Ht(e),Pt(e),e.camera.update(t),e.meshes.updateUniforms(e,!0,e.zoom),e.passes.updateUniforms(e)),z.afterImage>0&&!e.fb.afterImage&&(Pt(e),e.camera.update(t),e.meshes.updateUniforms(e,!0,e.zoom),e.passes.updateUniforms(e)),z.sizePulse!==1&&(e.meshes.vertex.uniforms.thickness.update(e.sizeVertex*z.sizePulse),e.meshes.edge.uniforms.thickness.update(e.sizeEdge*z.sizePulse)),i.disable(i.BLEND),i.enable(i.DEPTH_TEST),o.culling&&i.enable(i.CULL_FACE),i.depthMask(!0),i.depthFunc(i.LESS),i.bindFramebuffer(i.FRAMEBUFFER,e.fb.base),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),o.skybox&&(i.useProgram(e.passes.skybox.program),i.enable(i.DEPTH_TEST),i.depthMask(!0),i.depthFunc(i.LEQUAL),i.drawArrays(i.TRIANGLES,0,3)),o.transparent.vertex||e.meshes.vertex.render(e),o.transparent.edge||e.meshes.edge.render(e),o.transparent.face||e.meshes.face.render(e),(!e.hidden.includes(`vertex`)&&o.transparent.vertex||!e.hidden.includes(`edge`)&&o.transparent.edge||!e.hidden.includes(`face`)&&o.transparent.face)&&(o.transparency===`oit`?(a&&(i.bindFramebuffer(i.READ_FRAMEBUFFER,e.fb.base),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,e.fb.oit),i.blitFramebuffer(0,0,i.drawingBufferWidth,i.drawingBufferHeight,0,0,i.drawingBufferWidth,i.drawingBufferHeight,i.DEPTH_BUFFER_BIT,i.NEAREST)),i.enable(i.BLEND),o.culling&&i.disable(i.CULL_FACE),i.depthMask(!1),i.blendFuncSeparate(i.ONE,i.ONE,i.ZERO,i.ONE_MINUS_SRC_ALPHA),i.bindFramebuffer(i.FRAMEBUFFER,e.fb.oit),i.clear(i.COLOR_BUFFER_BIT),o.transparent.vertex&&e.meshes.vertex.render(e),o.transparent.edge&&e.meshes.edge.render(e),o.transparent.face&&e.meshes.face.render(e),i.depthMask(!0),i.depthFunc(i.ALWAYS),i.blendFunc(i.ONE_MINUS_SRC_ALPHA,i.SRC_ALPHA),i.bindFramebuffer(i.FRAMEBUFFER,e.fb.base),i.useProgram(e.passes.oit.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e.textures.oitAccum.texture),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.textures.oitReveal.texture),i.drawArrays(i.TRIANGLES,0,3)):o.transparency===`blend`&&(i.enable(i.BLEND),o.culling&&i.disable(i.CULL_FACE),i.depthMask(!1),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),o.transparent.vertex&&e.meshes.vertex.render(e),o.transparent.edge&&e.meshes.edge.render(e),o.transparent.face&&e.meshes.face.render(e)));let s=z.afterImage,l=e.fb.afterImage&&(o.afterImage||s>0);if(l){let t=s>0?s:o.afterImage;e.passes.afterImage.uniforms.strength.update(x(t,r*60))}let u=l?e.fb.afterImage:o.glow?e.fb.bloom:null;i.bindFramebuffer(i.READ_FRAMEBUFFER,e.fb.base),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,u),l&&i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e.textures.afterImageScreen.texture,0),i.blitFramebuffer(0,0,i.drawingBufferWidth,i.drawingBufferHeight,0,0,i.drawingBufferWidth,i.drawingBufferHeight,i.COLOR_BUFFER_BIT,i.NEAREST);let d=e.textures.bloom;if(l&&(i.bindFramebuffer(i.FRAMEBUFFER,e.fb.afterImage),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e.textures.afterImageOutScreen.texture,0),i.disable(i.BLEND),i.useProgram(e.passes.afterImage.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e.textures.afterImageScreen.texture),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.textures.afterImageLastScreen.texture),i.drawArrays(i.TRIANGLES,0,3),o.glow?d=e.textures.afterImageOutScreen:(i.bindFramebuffer(i.READ_FRAMEBUFFER,e.fb.afterImage),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e.textures.afterImageOutScreen.texture,0),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.blitFramebuffer(0,0,i.drawingBufferWidth,i.drawingBufferHeight,0,0,i.drawingBufferWidth,i.drawingBufferHeight,i.COLOR_BUFFER_BIT,i.NEAREST)),[e.textures.afterImageOutScreen,e.textures.afterImageLastScreen]=[e.textures.afterImageLastScreen,e.textures.afterImageOutScreen]),o.glow){i.disable(i.BLEND),o.culling&&i.enable(i.CULL_FACE),i.enable(i.DEPTH_TEST),i.depthMask(!0),i.depthFunc(i.LESS),i.bindFramebuffer(i.FRAMEBUFFER,e.fb.kawase),i.useProgram(e.passes.down.program);for(let t=0;t<o.glow.steps;t++){let n=t===0?d:e.textures.kawase[t-1],r=e.textures.kawase[t];i.viewport(0,0,r.width,r.height),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,n.texture),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.texture,0),i.drawArrays(i.TRIANGLES,0,3)}i.useProgram(e.passes.up.program);for(let t=o.glow.steps-1;t>=0;t--){let n=e.textures.kawase[t],r=t===0?e.textures.blur:e.textures.kawase[t-1];i.viewport(0,0,r.width,r.height),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,n.texture),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.texture,0),i.drawArrays(i.TRIANGLES,0,3)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.useProgram(e.passes.bloom.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d.texture),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.textures.blur.texture),i.drawArrays(i.TRIANGLES,0,3)}Pe(i)};window.render=B;var Ut=500,Wt=300,Gt=120,Kt=1e3/60,qt=34,Jt=.4,Yt=1500,Xt=800,Zt=(e,t,n)=>{let r=(0,A.useRef)({previous:null,anteprevious:null,start:null,stable:!1}),i=(0,A.useRef)(e.detail);i.current=e.detail;let a=(0,A.useRef)([]),o=(0,A.useRef)(0),s=(0,A.useRef)(0);(0,A.useEffect)(()=>{r.current.previous=null,r.current.anteprevious=null,r.current.stable=!1,a.current.length=0;let e=n?.current?.animation?.current;s.current=e?.searching?performance.now():0},[e.space,e.shaper,e.ambiance]),(0,A.useEffect)(()=>{if(!e.adaptative)return;let l=null,u=null,d=[],f=e=>{if(s.current===0)return!1;let t=e-s.current,n=o.current?e-o.current:t;return t>Yt&&n>Xt},p=e=>{if(u===null){r.current.start===null&&(r.current.start=e),u=e,l=requestAnimationFrame(p);return}let m=e-u;if(u=e,d.push(m),d.length>Gt&&d.shift(),e-zt>Ut){a.current.length=0;let t=n?.current,r=t?.animation?.current;r&&!r.searching&&!f(e)&&(r.searching=!0,s.current=e,t.startLoop()),l=requestAnimationFrame(p);return}let h=a.current;if(h.push(m),h.length>S(20,10)&&h.shift(),e-o.current<Wt){l=requestAnimationFrame(p);return}let g=1e3/60;if(d.length){let e=c(...d);g=S(c(e,qt),Kt)}let _=_e.indexOf(i.current);if(h.length>=10){let n=h.slice(-10).reduce((e,t)=>e+t,0)/10;if(n>(r.current.stable?2.01:1.51)*g&&_>1){let a=je();if(a===null||a>=Jt*n){h.length=0,r.current.stable=!1,r.current.anteprevious=r.current.previous,r.current.previous=i.current,o.current=e;let n=_e[_-1];t(e=>({...e,detail:n}))}}}if(h.length>=20&&h.slice(-20).reduce((e,t)=>e+t,0)/20<(r.current.stable?1.001:1.01)*g&&_<_e.length-2){let n=_e[_+1];n===r.current.previous&&i.current===r.current.anteprevious&&e-r.current.start>1e3?(r.current.stable=!0,h.length=0):(h.length=0,r.current.stable=!1,r.current.anteprevious=r.current.previous,r.current.previous=i.current,o.current=e,t(e=>({...e,detail:n})))}let v=n?.current?.animation?.current;v?.searching&&f(e)&&(v.searching=!1),l=requestAnimationFrame(p)};return l=requestAnimationFrame(p),()=>{cancelAnimationFrame(l);let e=n?.current?.animation?.current;e?.searching&&(e.searching=!1)}},[e.adaptative,t])},Qt=class extends A.Component{constructor(e){super(e),this.state={error:!1}}static getDerivedStateFromError(e){return{error:!0}}static getDerivedStateFromProps(e){return{error:e.error}}componentDidCatch(e,t){this.props.onError(e,t)}render(){return this.state.error?null:this.props.children}},$t=.9,en=.95,tn=10,nn=(e,t,n,r,a,o,c,l)=>{if(a<2)return[[],[]];if(n.camera)return i(l.rotation,b(l.rotation,Se(e[1],e[0]))),[[n.combinations.length+1],[n.combinations.length]];let{combinations:u}=n,d=[[],[]],f=(e,t)=>{i(r,b(ne(e,t,a,o,s(c)),r))},p=2*t+1>u.length-1?[t*2]:[t*2+1,t*2];for(let e=0;e<p.length;e++){let t=p[e];if(d[e].push(t),n.lock&&u[t][0]>=0&&u[t][1]>=0)for(let n=0;n<u.length;n++)u[n][0]<0||u[n][1]<0||u[t].some(e=>u[n].includes(e))||e>0&&n===p[1-e]||d[e].push(n)}for(let t=0;t<d.length;t++){let n=d[t];for(let r=0;r<n.length;r++){let i=n[r];f(e[t],u[i])}}return d},rn=(e,t,n,r,i,a,o,s)=>{let{code:c}=e,l=.1;if(e.altKey||e.ctrlKey||e.metaKey)return;let u=(e,a,c)=>nn([e,a],r<3?0:c,t,n,r,i,o,s);if(c===`ArrowLeft`||c===`KeyA`)u(l,0,0);else if(c===`ArrowRight`||c===`KeyD`)u(-.1,0,0);else if(c===`ArrowUp`||c===`KeyW`)u(0,l,0);else if(c===`ArrowDown`||c===`KeyS`)u(0,-.1,0);else if(c===`PageUp`||c===`KeyQ`)u(l,0,1);else if(c===`PageDown`||c===`KeyE`)u(-.1,0,1);else if(c===`Digit1`)u(0,l,1);else if(c===`Digit3`)u(0,-.1,1);else if(c===`KeyZ`)u(l,0,2);else if(c===`KeyC`)u(-.1,0,2);else if(c===`ControlLeft`)a(`shift`,(t.shift+1)%t.maxShift);else return;return!0},an=(e,t,r,a,o)=>{let s=(0,A.useRef)(null),l=(0,A.useRef)({pause:new Set,speed:null,zoom:null,t:null,searching:!1}),u=(0,A.useRef)({matrix:e.matrix,zoom:e.zoom,pointers:new Map});(0,A.useEffect)(()=>{u.current.matrix=e.matrix},[e.matrix]),(0,A.useEffect)(()=>{u.current.zoom=e.zoom,l.current.zoom=null},[e.zoom]);let d=(0,A.useCallback)(({matrix:t,zoom:n,camera:r}={matrix:!0,zoom:!0,camera:!0})=>{for(let t=0;t<e.meshes.meshes.length;t++)e.meshes[e.meshes.meshes[t]].uniforms.time.update(performance.now()/1e3);if(!e.matrix._reset){if(t)for(let t=0;t<e.meshes.meshes.length;t++)e.meshes[e.meshes.meshes[t]].uniforms.matrix.update(E(u.current.matrix));(n||r)&&Vt(e,u.current.zoom)}},[e.ambiance,e.camera,e.centered,e.coxeter,e.curve,e.crosssection,e.dimensions,e.error,e.fov3,e.fov4,e.fov5,e.fov6,e.fov7,e.fov8,e.fov9,e.hidden,e.msaa,e.msaaSamples,e.projection3,e.projection4,e.projection5,e.projection6,e.projection7,e.projection8,e.projection9,e.section,e.space,e.stellation,e.subsampling,e.zoom,t.camera]);(0,A.useEffect)(()=>{l.current.speed=Array(t.combinations.length+2).fill(0)},[t.combinations.length]),(0,A.useEffect)(()=>{e.matrix._reset&&(delete e.matrix._reset,l.current.speed=Array(t.combinations.length+2).fill(0))},[t.combinations.length,e.matrix]);let f=(0,A.useCallback)(()=>{let{pause:r,speed:o,zoom:p}=l.current;l.current.t||(l.current.t=performance.now());let m=performance.now()-l.current.t,h=!1,_=!1,v=!1,y=e.space&&e.space.metric,C=e.dimensions,ee=y&&y.length===C,w=ee&&y.some((e,t)=>y[t][t]<0);for(let n=0;n<o.length;n++)if(o[n]!==0&&(t.auto===`damp`&&(o[n]*=en,g(o[n])<1e-6&&(o[n]=0)),n>=t.combinations.length?_=!0:h=!0,!r.has(n))){let r=S(c(o[n]*m,.5),-.5);if(n>=t.combinations.length){let a=[0,0];a[n-t.combinations.length]=r,i(e.camera.rotation,b(e.camera.rotation,Se(...a)))}else{let[e,a]=t.combinations[n];ee&&g(e)<C&&g(a)<C&&(e>=0&&a>=0||w)&&i(u.current.matrix,b(ne(r,t.combinations[n],C,y,l.current.zoom||u.current.zoom),u.current.matrix))}}if(p){let e=n(u.current.zoom)/n($t),t=n(p)/n($t);u.current.zoom*=x($t,(t-e)*c(1,m*.001*2)),g(p-u.current.zoom)<p*.001&&(u.current.zoom=p,l.current.zoom=null),v=!0}d({matrix:h,camera:_,zoom:v}),o.reduce((e,t)=>g(e)+g(t),0)===0&&l.current.zoom===null&&!e.matrix._reset&&!l.current.searching?(a({matrix:u.current.matrix,zoom:u.current.zoom}),s.current=null,l.current.t=null):((h||_||v||l.current.searching)&&B(e),l.current.t=performance.now(),s.current=requestAnimationFrame(f))},[d,t.auto,t.combinations,e.dimensions,e.camera,e.space]),m=(0,A.useRef)(f);m.current=f;let h=(0,A.useCallback)(()=>{s.current||=requestAnimationFrame(()=>m.current())},[]);(0,A.useEffect)(()=>{o&&(o.current={animation:l,local:u,startLoop:h})},[o,h]),(0,A.useEffect)(()=>{l.current.speed.reduce((e,t)=>g(e)+g(t),0)>0&&(s.current=requestAnimationFrame(f));let n=null,r=null,i=[],a=()=>{let e=u.current.pointers.values(),t=e.next().value,n=e.next().value;return v(t[0]-n[0],t[1]-n[1])},o=e=>{e.button===0&&e.target.tagName===`CANVAS`&&(t.auto&&(r=performance.now(),u.current.pointers.size===1?(l.current.pause.delete(t.shift*2),l.current.pause.delete(t.shift*2+1)):(l.current.pause.add(t.shift*2),l.current.pause.add(t.shift*2+1))),u.current.pointers.set(e.pointerId,[e.clientX,e.clientY]))},m=o=>{if(!u.current.pointers.has(o.pointerId)||!t.combinations.length)return;let m=u.current.pointers.get(o.pointerId),h=[(o.clientX-m[0])/window.innerHeight,-(o.clientY-m[1])/window.innerHeight];if(t.camera||(h[0]*=-1),u.current.pointers.set(o.pointerId,[o.clientX,o.clientY]),u.current.pointers.size>1){if(n===null){n=a(),l.current.zoom=u.current.zoom;return}let t=a();u.current.zoom*=n/t,n=t,Vt(e,u.current.zoom),l.current.zoom=null,B(e);return}let g=t.shift;!g&&o.shiftKey?g=1:!g&&o.altKey?g=2:!g&&o.ctrKey?g=3:!g&&o.metaKey&&(g=4);let _=nn([p*h[0],p*h[1]],g,t,u.current.matrix,e.dimensions,e.space.metric,l.current.zoom||u.current.zoom,e.camera);if(t.auto){let e=c(50,performance.now()-r);r=performance.now(),i.push([h[0]*1.5/e,h[1]*1.5/e]),i.length>tn&&i.shift();let t=i.reduce((e,t)=>[e[0]+t[0],e[1]+t[1]],[0,0]);for(let e=0;e<2;e++)for(let n=0;n<_[e].length;n++)l.current.speed[_[e][n]]=t[e]/i.length;s.current||=requestAnimationFrame(f)}d({matrix:!0})},h=e=>{u.current.pointers.clear(),t.auto&&(i.length=0,r=null,l.current.pause.delete(t.shift*2),l.current.pause.delete(t.shift*2+1)),n=null};document.addEventListener(`pointerdown`,o),document.addEventListener(`pointermove`,m),document.addEventListener(`pointerup`,h);let _=l.current;return()=>{document.removeEventListener(`pointerdown`,o),document.removeEventListener(`pointermove`,m),document.removeEventListener(`pointerup`,h),s.current&&(cancelAnimationFrame(s.current),s.current=null,_.t=null)}},[t,e.dimensions,e.space,e.camera,f,d]),(0,A.useEffect)(()=>{let n=n=>{n.target===document.body&&rn(n,t,u.current.matrix,e.dimensions,e.space.metric,r,l.current.zoom||u.current.zoom,e.camera)&&(d({matrix:!0}),B(e))};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)},[d,t,e.space,e.dimensions,e.camera,r]),(0,A.useEffect)(()=>{let e=e=>{if(e.target.tagName!==`CANVAS`)return;let t=l.current.zoom===null?u.current.zoom:l.current.zoom;l.current.zoom=t*(e.deltaY<0?$t:1/$t),s.current||=requestAnimationFrame(f)};return document.addEventListener(`wheel`,e),()=>{document.removeEventListener(`wheel`,e)}},[f]),(0,A.useEffect)(()=>{let e=e=>{if(e.button!==0||e.target.tagName!==`CANVAS`)return;let t=l.current.zoom===null?u.current.zoom:l.current.zoom,n=t<.5?5:t<2?.25:1;l.current.zoom=n,s.current||=requestAnimationFrame(f)};return document.addEventListener(`dblclick`,e),()=>{document.removeEventListener(`dblclick`,e)}},[f])};function on({runtime:e,rotations:t,updateRotations:n,updateParams:r,interactRef:i}){return an(e,t,n,r,i),null}function sn(e){return new Worker(new URL(`shape.worker-BXHgPZbv.js`,import.meta.url).href,{name:e?.name})}var cn=1e6,ln=e=>{if(!e||!e.facets)return 0;let t=0;for(let n=0;n<e.facets.length;n++){let r=e.facets[n];r&&(t+=r.count||0)}return t},un=(e,t)=>{(0,A.useEffect)(()=>{t(e=>{e.meshes.reset();let t=xe(e.coxeter,e.stellation),n=pe(t),{vertices:r,normals:i}=ae(n,e.centered),o=e.mirrors.every(e=>!e)?e.mirrors.map(()=>1):e.mirrors.map(e=>fe(e));return n.rootVertex=ce(a(r,o),n.metric),n.rootVertices=r,n.rootNormals=i,n.boundnesses=h(r).map(e=>we(a(n.metric,e),e)).map(e=>g(e)<1e-9?`ideal`:n.curvature*e<-1e-9?`ultraideal`:`inside`),{...e,space:n,error:null}})},[e.dimensions,e.coxeter,e.mirrors,e.stellation,e.centered,t]),(0,A.useEffect)(()=>{t(e=>{let t={...e,iteration:-1,paused:!1,done:!1,capped:!1};return(e.processing||e.error)&&(e.shaper?.terminate(),t.shaper=new sn),t})},[e.crosssection,e.space,e.extrarels,e.reciprocation,t]),(0,A.useEffect)(()=>{t(e=>{let t={...e};return e.polytope?.size>e.limit&&(t.paused=!0),t})},[e.polytope,e.limit,t]),(0,A.useEffect)(()=>{t(e=>({...e,paused:!1}))},[e.limit,t]),(0,A.useEffect)(()=>{t(e=>e.iteration===0?e:(e.shaper.postMessage({type:`iterate`,space:e.space,dimensions:e.dimensions,coxeter:e.coxeter,stellation:e.stellation,mirrors:e.mirrors,ambiance:e.ambiance,batch:e.iteration===-1?S(1,~~(e.batch/10)):e.batch,hidden:e.hidden,reciprocation:e.reciprocation,extrarels:e.extrarels,section:e.crosssection?e.section:null,iteration:e.iteration}),{...e,iteration:e.iteration===-1?0:e.iteration,processing:!0}))},[e.crosssection,e.iteration,e.limit,e.extrarels,e.batch,e.shaper,e.space,e.reciprocation,t]),(0,A.useEffect)(()=>{t(e=>e.iteration<0?e:(e.shaper.postMessage({type:`tesselate`,section:e.crosssection?e.section:null,ambiance:e.ambiance,hidden:e.hidden}),{...e,processing:!0}))},[F[e.ambiance].tesselation,e.crosssection?e.section:null,t]),(0,A.useEffect)(()=>{t(e=>e.iteration<0?e:(e.shaper.postMessage({type:`paint`,ambiance:e.ambiance,hidden:e.hidden}),{...e,processing:!0}))},[e.ambiance,t]),(0,A.useEffect)(()=>{t(e=>e.iteration<0?e:(e.shaper.postMessage({type:`display`,ambiance:e.ambiance,hidden:e.hidden}),{...e,processing:!0}))},[e.hidden,t]),(0,A.useEffect)(()=>{t(e=>({...e,iteration:e.paused||e.capped?e.iteration:e.iteration+1}))},[e.paused,e.capped,t]),(0,A.useEffect)(()=>{if(!e.shaper)return;let n=e=>{console.error(e),t(t=>({...t,error:e,processing:!1,done:!0,iteration:0}))},r=({data:e})=>{e.error?n(e.error):t(t=>{let n={...t,processing:!1};if(e.polytope){n.done=e.polytope.done,n.polytope=e.polytope;let r=t.capped||ln(e.polytope)>cn;n.capped=r,n.iteration=t.paused||r||e.polytope.done?t.iteration:t.iteration+1}return e.geometry&&n.meshes.fillGeometry(e.geometry),e.color&&n.meshes.fillColor(e.color),n})};return e.shaper.addEventListener(`message`,r),e.shaper.addEventListener(`error`,n),()=>{e.shaper.removeEventListener(`message`,r),e.shaper.removeEventListener(`error`,n)}},[e.shaper,e.paused,t])};function dn({runtime:e,setRuntime:t}){return un(e,t),null}var fn=(e,t)=>{(0,A.useEffect)(()=>{t(e=>(Vt(e,e.zoom),e))},[e.zoom,t]),(0,A.useEffect)(()=>{t(e=>(Vt(e),e))},[e.fov3,e.camera,t]),(0,A.useEffect)(()=>{t(e=>(Ft(e),e))},[e.envmap,e.skybox,t]),(0,A.useEffect)(()=>{t(e=>(It(e),e))},[e.texture,t]),(0,A.useEffect)(()=>{t(e=>(Ht(e),Pt(e),Ft(e),It(e),e))},[e.ambiance,e.msaa,e.msaaSamples,t]),(0,A.useEffect)(()=>{t(e=>(e.meshes.recompilePrograms(e),e))},[e.ambiance,e.curve,e.dimensions,e.projection3,e.projection4,e.projection5,e.projection6,e.projection7,e.projection8,e.projection9,e.space,t]),(0,A.useEffect)(()=>{t(e=>(e.meshes.changeArity(e.dimensions),e))},[e.dimensions,t]),(0,A.useEffect)(()=>{t(e=>(e.meshes.updateGeometries(e),e))},[e.space,e.curve,e.detail,t]),(0,A.useEffect)(()=>{t(e=>(e.meshes.updateUniforms(e),e))},[e.ambiance,e.curve,e.dimensions,e.sizeVertex,e.sizeEdge,e.fov4,e.fov5,e.fov6,e.fov7,e.fov8,e.fov9,e.detail,e.matrix,e.projection3,e.projection4,e.projection5,e.projection6,e.projection7,e.projection8,e.projection9,e.space,t]),(0,A.useEffect)(()=>{if(!e.gl.canvas)return;let t=new ResizeObserver(()=>{B(e)});return t.observe(e.gl.canvas,{box:`content-box`}),()=>t.disconnect()},[e.gl.canvas]),(0,A.useEffect)(()=>{t(e=>(B(e),e))},[e.ambiance,e.camera,e.centered,e.coxeter,e.crosssection,e.curve,e.dimensions,e.edge,e.error,e.face,e.fov3,e.fov4,e.fov5,e.fov6,e.fov7,e.fov8,e.fov9,e.hidden,e.iteration,e.detail,e.matrix,e.msaa,e.msaaSamples,e.projection3,e.projection4,e.projection5,e.projection6,e.projection7,e.projection8,e.projection9,e.processing,e.ranges,e.space,e.section,e.stellation,e.subsampling,e.sizeVertex,e.sizeEdge,e.polytope,e.vertex,e.zoom])};function pn({runtime:e,setRuntime:t}){return fn(e,t),null}var V=ie();function mn({runtime:e,setRuntime:t,rotations:n,updateRotations:r,updateParams:i,interactRef:a}){window.rt=e,window.ro=n;let o=(0,A.useCallback)(e=>n=>{n.type=e,t(e=>({...e,error:n}))},[t]);return Zt(e,t,a),(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Qt,{error:e.error?.process,onError:o(`process`),children:(0,V.jsx)(dn,{runtime:e,setRuntime:t})}),e.space?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Qt,{error:e.error?.render,onError:o(`render`),children:(0,V.jsx)(pn,{runtime:e,setRuntime:t})}),(0,V.jsx)(Qt,{error:e.error?.interact,onError:o(`interact`),children:(0,V.jsx)(on,{runtime:e,rotations:n,updateRotations:r,updateParams:i,interactRef:a})})]}):null]})}var hn=(0,V.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 48 48`,strokeWidth:`3`,children:[(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`m31.376 13.781l-2.673-7.659c-1.554-4.453-7.852-4.453-9.406 0l-4.56 13.067c-.922 2.644 1.04 5.408 3.841 5.408H24`}),(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`m15.993 14.24l-8.11.175c-4.716.102-6.663 6.092-2.907 8.946l11.018 8.374c2.23 1.695 5.465.682 6.33-1.982L24 24.597`}),(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`m11.675 29.012l-2.34 7.767c-1.36 4.517 3.736 8.219 7.611 5.53l11.369-7.892c2.3-1.597 2.337-4.987.071-6.633L24 24.597`}),(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`m24.39 37.683l6.664 4.625c3.875 2.69 8.971-1.012 7.61-5.53l-3.992-13.25c-.807-2.681-4.02-3.764-6.286-2.118L24 24.597`}),(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`m36.566 28.27l6.458-4.908c3.756-2.855 1.81-8.845-2.907-8.947l-13.836-.298c-2.8-.06-4.822 2.66-3.956 5.324L24 24.597`})]}),gn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`g`,{id:`feTarget0`,fill:`none`,fillRule:`evenodd`,stroke:`none`,strokeWidth:`1`,children:(0,V.jsx)(`g`,{id:`feTarget1`,fill:`currentColor`,fillRule:`nonzero`,children:(0,V.jsx)(`path`,{id:`feTarget2`,d:`M19.938 13A8.004 8.004 0 0 1 13 19.938V22h-2v-2.062A8.004 8.004 0 0 1 4.062 13H2v-2h2.062A8.004 8.004 0 0 1 11 4.062V2h2v2.062A8.004 8.004 0 0 1 19.938 11H22v2h-2.062ZM12 18a6 6 0 1 0 0-12a6 6 0 0 0 0 12Zm0-3a3 3 0 1 0 0-6a3 3 0 0 0 0 6Z`})})})}),_n=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`,d:`M8.56 3.69a9 9 0 0 0-2.92 1.95M3.69 8.56A9 9 0 0 0 3 12m.69 3.44a9 9 0 0 0 1.95 2.92m2.92 1.95A9 9 0 0 0 12 21m3.44-.69a9 9 0 0 0 2.92-1.95m1.95-2.92A9 9 0 0 0 21 12m-.69-3.44a9 9 0 0 0-1.95-2.92m-2.92-1.95A9 9 0 0 0 12 3`})}),vn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`,d:`M10 20.777a8.942 8.942 0 0 1-2.48-.969M14 3.223a9.003 9.003 0 0 1 0 17.554m-9.421-3.684a8.961 8.961 0 0 1-1.227-2.592M3.124 10.5c.16-.95.468-1.85.9-2.675l.169-.305m2.714-2.941A8.954 8.954 0 0 1 10 3.223`})}),yn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 14 14`,children:(0,V.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,children:[(0,V.jsx)(`path`,{strokeLinecap:`round`,d:`M13.326 8.5a6.5 6.5 0 1 1-.558-4.5`}),(0,V.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 2v2.5H11`})]})}),bn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 16 16`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M8.065 2.016A.13.13 0 0 0 8.002 2v11.983l6.856.017a.12.12 0 0 0 .066-.017a.162.162 0 0 0 .054-.06a.176.176 0 0 0-.002-.183L8.12 2.073a.146.146 0 0 0-.054-.057zm-1.043-.45a1.13 1.13 0 0 1 1.96 0l6.856 11.667c.458.778-.091 1.767-.98 1.767H1.146c-.889 0-1.437-.99-.98-1.767L7.022 1.566z`})}),xn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M16 6v1h.75A3.25 3.25 0 0 1 20 10.25v7.5A3.25 3.25 0 0 1 16.75 21h-9.5A3.25 3.25 0 0 1 4 17.75v-7.5A3.25 3.25 0 0 1 7.25 7H8V6a4 4 0 1 1 8 0ZM9.5 6v1h5V6a2.5 2.5 0 0 0-5 0Zm2.5 9.5a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3Z`})}),Sn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M16 5a2.5 2.5 0 0 1 5 0v.25a.75.75 0 0 0 1.5 0V5a4 4 0 0 0-8 0v2H7.25A3.25 3.25 0 0 0 4 10.25v7.5A3.25 3.25 0 0 0 7.25 21h9.5A3.25 3.25 0 0 0 20 17.75v-7.5A3.25 3.25 0 0 0 16.75 7H16V5Zm-4 10.5a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3Z`})}),Cn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18c-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18c.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9M12 4.15L6.04 7.5L12 10.85l5.96-3.35L12 4.15M5 15.91l6 3.38v-6.71L5 9.21v6.7m14 0v-6.7l-6 3.37v6.71l6-3.38Z`})}),wn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M18 18H6V6h12m0-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z`})}),Tn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M7.95 19L3 12l4.95-7H21v14H7.95Zm3.45-3l2.6-2.6l2.6 2.6l1.4-1.4l-2.6-2.6L18 9.4L16.6 8L14 10.6L11.4 8L10 9.4l2.6 2.6l-2.6 2.6l1.4 1.4Z`})}),En=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M6 17c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1H6m9-9a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3a3 3 0 0 1 3 3M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Z`})}),Dn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6m-1 1.5L18.5 9H13m-4.07 3.22H16v7.07l-2.12-2.12L11.05 20l-2.83-2.83l2.83-2.82`})}),On=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6L6.4 19Z`})}),kn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M14 19V5h4v14zm-8 0V5h4v14z`})}),An=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M8 5.14v14l11-7z`})}),jn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0`})}),Mn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M2 5.27L3.28 4L20 20.72L18.73 22l-3.08-3.08c-1.15.38-2.37.58-3.65.58c-5 0-9.27-3.11-11-7.5c.69-1.76 1.79-3.31 3.19-4.54zM12 9a3 3 0 0 1 3 3a3 3 0 0 1-.17 1L11 9.17A3 3 0 0 1 12 9m0-4.5c5 0 9.27 3.11 11 7.5a11.79 11.79 0 0 1-4 5.19l-1.42-1.43A9.862 9.862 0 0 0 20.82 12A9.821 9.821 0 0 0 12 6.5c-1.09 0-2.16.18-3.16.5L7.3 5.47c1.44-.62 3.03-.97 4.7-.97M3.18 12A9.821 9.821 0 0 0 12 17.5c.69 0 1.37-.07 2-.21L11.72 15A3.064 3.064 0 0 1 9 12.28L5.6 8.87c-.99.85-1.82 1.91-2.42 3.13`})}),Nn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M6.025 16h7.95q.325 0 .463-.275t-.063-.525l-2.425-3.175q-.075-.1-.175-.15t-.225-.05q-.125 0-.225.05t-.175.15l-1.5 1.95q-.075.1-.175.15t-.225.05q-.125 0-.225-.05t-.175-.15L8.1 13q-.075-.1-.175-.138t-.225-.037q-.125 0-.225.038T7.3 13l-1.675 2.2q-.2.25-.062.525t.462.275M4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h12q.825 0 1.413.588T18 6v4.5l3.15-3.15q.25-.25.55-.125t.3.475v8.6q0 .35-.3.475t-.55-.125L18 13.5V18q0 .825-.587 1.413T16 20zm0-2h12V6H4zm0 0V6z`})}),Pn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`m22 17.5l-4-4v1.675l-2-2V6H8.825l-2-2H18v6.5l4-4zm-1.45 5.85L.65 3.45l1.4-1.4l19.9 19.9zM4 4l2 2H4v12h12v-2l2 2v2H2V4zm2 12v-.55q0-1.1 1.1-1.775T10 13q1.8 0 2.9.675T14 15.45V16z`})}),Fn=(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z`})}),In=e=>{for(e=e.replace(/\s/g,``),e=e.replace(/(\w)(\^-?\d+)/g,`($1)$2`);;){let t=e.replace(/\((\w+)\)\^(-?\d+)/g,(e,t,n)=>(n=parseInt(n),n<0&&(t=t.split(``).reverse().map(e=>Ee(e)).join(``),n=-n),t.repeat(n)));if(t===e)break;e=t}return e},Ln=e=>{for(e=e.replace(/\s/g,``);;){let t=e.replace(/(\w+)(\1)+/g,(e,t)=>`(${t})^${e.length/t.length}`);if(t=t.replace(/\(\((\w+)\)\^(\d+)\)\^(\d+)/g,(e,t,n,r)=>`(${t})^${parseInt(n)*parseInt(r)}`),t=t.replace(/\((\w+)\)\^(\d+)(\1)/g,(e,t,n)=>`(${t})^${parseInt(n)+1}`),t=t.replace(/(\w+)\(\1\)\^(\d+)/g,(e,t,n)=>`(${t})^${parseInt(n)+1}`),t===e)break;e=t}return e=e.replace(/\(([A-Z]+)\)\^(\d+)/g,(e,t,n)=>(t=t.split(``).reverse().map(e=>Ee(e)).join(``),`(${t})^-${n}`)),e=e.replace(/([A-Z]+)/g,(e,t)=>(t=t.split(``).reverse().map(e=>Ee(e)).join(``),`(${t})^-1`)),e=e.replace(/\((\w)\)(\^-?\d+)/g,`$1$2`),e};typeof window<`u`&&(window.factor=Ln);function H({type:e,subtype:t,order:n,dimensions:r}){return(0,V.jsxs)(`span`,{className:`space`,title:`${e} ${t}${n>1?`of order ${n}`:``}`,children:[e===null||e===`indefinite`||e===`empty`?`𝕏`:e===`affine`?`𝔼`:e===`finite`?`𝕊`:`ℍ`,r===void 0?null:(0,V.jsxs)(`sup`,{children:[r-1,n>1?(0,V.jsx)(`sup`,{children:n}):null]}),e===`hyperbolic`?(0,V.jsx)(`sub`,{children:{compact:` `,paracompact:`*`,hypercompact:`+`}[t]}):null]})}var Rn=(...e)=>{if(Array.isArray(e[0]))return{coxeter:e,dimensions:e.length,extended:!0};let t=e.length+1;return{coxeter:Array(t).fill().map((n,r)=>Array(t).fill().map((t,n)=>r===n?1:r===n+1||n===r+1?e[c(r,n)]:2)),dimensions:t}},zn=(...e)=>{if(Array.isArray(e[0]))return{stellation:e};let t=e.length+1;return{stellation:Array(t).fill().map((n,r)=>Array(t).fill().map((t,n)=>r===n?1:r===n+1||n===r+1?e[c(r,n)]:1))}},U=(e,t,n,i)=>{let a=Rn(...e);n&&!Array.isArray(n)&&(i=n,n=null);let{dimensions:o}=a,s=Array(o).fill(0);s[s.length-1]=1;let c={...ye,...a,hidden:o<=4?[]:[`vertex`,`face`],curve:o>3,ambiance:`colorful`,matrix:r(o),zoom:o<=3?2:o>4?3:5,centered:!0,section:s,...Object.fromEntries(D(3,o+1).map(e=>[`projection${e}`,le(e,o)])),...i||{}};return c.mirrors=t||Array(o).fill().map((e,t)=>+(t===0)),c.stellation=n?zn(...n).stellation:Array(o).fill().map((e,t)=>Array(o).fill(1)),c},W=(e,t=[])=>({...e,subforms:[...Object.entries(Bn(e.params.dimensions)).map(([t,n])=>({name:`${t} ${e.name}`,params:{...e.params,mirrors:n}})),...t]}),G=(e,t,n,r)=>{n&&!Array.isArray(n)&&(r=n,n=null);let i=Array(e.length).fill(0);return i[i.length-2]=2,i[i.length-1]=1,{...U(e,t,n),ambiance:`cathedral`,sizeEdge:40,sizeVertex:50,hidden:[`vertex`],curve:!0,section:i,zoom:1,...r}},K=(e,t,n,r)=>{n&&!Array.isArray(n)&&(r=n,n=null);let i=Array(e.length).fill(0);return i[i.length-1]=1,{...U(e,t,n),ambiance:`cathedral`,sizeEdge:40,sizeVertex:50,hidden:[`vertex`],curve:!1,section:i,zoom:8,...r}},q=(e,t,n,r)=>{n&&!Array.isArray(n)&&(r=n,n=null);let i=Array(e.length).fill(0);return i[i.length-1]=1,{...U(e,t,n),ambiance:`neon`,hidden:[`vertex`,`face`],centered:!1,section:i,sizeEdge:25,zoom:2,curve:!1,...r}},J=(e,t,n,r)=>{n&&!Array.isArray(n)&&(r=n,n=null);let i=U(e,t,n),a=i.dimemsions,o=Array(e.length).fill(0);return o[o.length-2]=2,o[o.length-1]=1,{...i,ambiance:`neon`,hidden:[`vertex`,`face`],curve:!0,centered:!1,sizeEdge:a>4?15:25,zoom:1.5,...r}},Bn=e=>{if(e===3)return{Rectified:[0,1,0],Truncated:[1,1,0],Cantellated:[1,0,1],Runcitruncated:[1,1,0],Bitruncated:[0,1,1],Omnitruncated:[1,1,1],Snub:[`s`,`s`,`s`]};if(e===4)return{Rectified:[0,1,0,0],Truncated:[1,1,0,0],Cantellated:[1,0,1,0],Cantitruncated:[1,1,1,0],Runcitruncated:[1,1,0,1],Runcinated:[1,0,0,1],Bitruncated:[0,1,1,0],Omnitruncated:[1,1,1,1],Omnisnub:[`s`,`s`,`s`,`s`]};if(e===5)return{Rectified:[0,1,0,0,0],Birectified:[0,0,1,0,0],Truncated:[1,1,0,0,0],Cantellated:[1,0,1,0,0],Runcinated:[1,0,0,1,0],Stericated:[1,0,0,0,1],Omnitruncated:[1,1,1,1,1],Omnisnub:[`s`,`s`,`s`,`s`,`s`]};if(e===6)return{Rectified:[0,1,0,0,0,0],Birectified:[0,0,1,0,0,0],Truncated:[1,1,0,0,0,0],Bitruncated:[0,1,1,0,0,0],Tritruncated:[0,0,1,1,0,0],Cantellated:[1,0,1,0,0,0],Bicantellated:[0,1,0,1,0,0],Runcinated:[1,0,0,1,0,0],Biruncinated:[0,1,0,0,1,0],Stericated:[1,0,0,0,1,0],Pentellated:[1,0,0,0,0,1],Omnitruncated:[1,1,1,1,1,1]};if(e===7)return{Rectified:[0,1,0,0,0,0,0],Birectified:[0,0,1,0,0,0,0],Truncated:[1,1,0,0,0,0,0],Bitruncated:[0,1,1,0,0,0,0],Tritruncated:[0,0,1,1,0,0,0],Cantellated:[1,0,1,0,0,0,0],Bicantellated:[0,1,0,1,0,0,0],Runcinated:[1,0,0,1,0,0,0],Biruncinated:[0,1,0,0,1,0,0],Stericated:[1,0,0,0,1,0,0],Pentellated:[1,0,0,0,0,1,0],Hexicated:[1,0,0,0,0,0,1],Omnitruncated:[1,1,1,1,1,1,1]};if(e===8)return{Rectified:[0,1,0,0,0,0,0,0],Birectified:[0,0,1,0,0,0,0,0],Truncated:[1,1,0,0,0,0,0,0],Bitruncated:[0,1,1,0,0,0,0,0],Tritruncated:[0,0,1,1,0,0,0,0],Quadritruncated:[0,0,0,1,1,0,0,0],Cantellated:[1,0,1,0,0,0,0,0],Bicantellated:[0,1,0,1,0,0,0,0],Tricantellated:[0,0,1,0,1,0,0,0],Runcinated:[1,0,0,1,0,0,0,0],Biruncinated:[0,1,0,0,1,0,0,0],Triruncinated:[0,0,1,0,0,1,0,0],Stericated:[1,0,0,0,1,0,0,0],Pentellated:[1,0,0,0,0,1,0,0],Hexicated:[1,0,0,0,0,0,1,0],Heptellated:[1,0,0,0,0,0,0,1],Omnitruncated:[1,1,1,1,1,1,1,1]};if(e===9)return{Rectified:[0,1,0,0,0,0,0,0,0],Birectified:[0,0,1,0,0,0,0,0,0],Truncated:[1,1,0,0,0,0,0,0,0],Bitruncated:[0,1,1,0,0,0,0,0,0],Tritruncated:[0,0,1,1,0,0,0,0,0],Quadritruncated:[0,0,0,1,1,0,0,0,0],Cantellated:[1,0,1,0,0,0,0,0,0],Bicantellated:[0,1,0,1,0,0,0,0,0],Tricantellated:[0,0,1,0,1,0,0,0,0],Runcinated:[1,0,0,1,0,0,0,0,0],Biruncinated:[0,1,0,0,1,0,0,0,0],Triruncinated:[0,0,1,0,0,1,0,0,0],Stericated:[1,0,0,0,1,0,0,0,0],Pentellated:[1,0,0,0,0,1,0,0,0],Hexicated:[1,0,0,0,0,0,1,0,0],Heptellated:[1,0,0,0,0,0,0,1,0],Octellated:[1,0,0,0,0,0,0,0,1],Omnitruncated:[1,1,1,1,1,1,1,1,1]}},Y={0:`Apeirogonal`,3:`Triangular`,4:`Square`,5:`Pentagonal`,6:`Hexagonal`,7:`Heptagonal`,8:`Octagonal`,9:`Nonagonal`,10:`Decagonal`,11:`Hendecagonal`,12:`Dodecagonal`},X={0:`Apeiro`,3:`Tri`,4:`Tetra`,5:`Penta`,6:`Hexa`,7:`Hepta`,8:`Octa`,9:`Nona`,10:`Deca`,11:`Hendeca`,12:`Dodeca`},Z=([e,t,n])=>{let r=e=>e===0?`infinite`:e,i=(e,t,n)=>`${X[e]}${X[t].toLowerCase()}${X[n].toLowerCase()}gonal`,a=(e,t,n)=>`Di${X[e].toLowerCase()}gonal ${X[t]}${X[n].toLowerCase()}gonal`,o=n?[[1,e,n],[e,1,t],[n,t,1]]:[e,t];return{name:(n?`Di${X[t].toLowerCase()}gonal ${X[n]}${X[e].toLowerCase()}gonal`:e===t?`${X[e]}${Y[t].toLowerCase()}`:`${Y[e]} ${Y[t]}`).replace(/aa/g,`a`),params:G(o,[1,0,0]),subforms:[{name:n?i(n,t,e):`Truncated Order-${r(t)} ${Y[e]}`,params:G(o,[1,1,0])},{name:n?a(n,t,e):`${X[t]}${Y[e].toLowerCase()}`,params:G(o,[0,1,0])},{name:n?i(n,e,t):`Truncated Order-${r(e)} ${Y[t]}`,params:G(o,[0,1,1])},{name:n?a(e,n,t):`Order-${r(e)} ${Y[t]}`,params:G(o,[0,0,1])},{name:n?i(t,e,n):`Rhombi${X[t].toLowerCase()}${Y[e].toLowerCase()}`,params:G(o,[1,0,1])},{name:n?`${X[n]}gonally Truncated ${X[t]}${X[e].toLowerCase()}gonal`:`Truncated ${X[t]}${Y[e].toLowerCase()}`,params:G(o,[1,1,1])},{name:n?`Snub ${i(n,t,e)}`:`Order-${r(t)} Snub ${Y[e]}`,params:G(o,[`s`,`s`,`s`])},{name:n?`${i(n,t,e)} Dual`:`Order-${r(e)} ${X[t]}akis ${Y[t]}`,params:G(o,[`m`,`m`,0])},{name:n?`${a(n,t,e)} Dual`:`Order-${r(e)}-${r(t)} Rhombille`,params:G(o,[0,`m`,0])},{name:n?`${i(n,e,t)} Dual`:`Order-${r(t)} ${X[e]}kis ${Y[e]}`,params:G(o,[0,`m`,`m`])},{name:n?`${i(t,e,n)} Dual`:`Deltoidal ${X[t]}${Y[e].toLowerCase()}`,params:G(o,[`m`,0,`m`])},{name:n?`${X[n]}gonally Truncated ${X[t]}${X[e].toLowerCase()}gonal Dual`:`Order-${r(t)}-${r(e)} Kisrhombille`,params:G(o,[`m`,`m`,`m`])},{name:n?`Snub ${i(n,t,e)} Dual`:`Order-${r(e)}-${r(t)} Floret Pentagonal`,params:G(o,[`b`,`b`,`b`])}].map(({name:e,params:t})=>({name:e.replace(/aa/g,`a`),params:t}))}},Q=[{type:`title`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`span`,{style:{color:`orange`},children:`★`}),` Highlights`]})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:4}),` Tesseract`]}),params:U([4,3,3],[1,0,0,0],{hidden:[],sizeVertex:40,curve:!0,ambiance:`neon`,zoom:4.2})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,dimensions:3}),` Heptagonal Tiling`]}),params:G([7,3],[1,0,0],{hidden:[`vertex`],curve:!0,sizeEdge:25,ambiance:`neon`})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:3}),` Floret Pentagonal Tiling`]}),params:K([6,3],[`b`,`b`,`b`],{ambiance:`reflection`,curve:!1})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:3}),` Ideal Triangles`]}),params:G([[1,0,0],[0,1,0],[0,0,1]],[0,0,0],{hidden:[`vertex`],curve:!0,sizeEdge:25,ambiance:`neon`,centered:!0})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,dimensions:4}),` Inverted Alternated Order-5 Cubic Honeycomb`]}),params:J([[1,2,3,2],[2,1,3,2],[3,3,1,5],[2,2,5,1]],[1,0,0,0],{projection4:`inverted`,ambiance:`disco`,zoom:3})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:3}),` 120-cell Cross Section`]}),params:U([5,3,3],[1,0,0,0],{crosssection:!0,section:[0,0,0,1,0],ambiance:`flare`,curve:!1})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:8}),` E6 (1`,(0,V.jsx)(`sub`,{children:`22`}),`)`]}),params:U([[1,3,2,2,2,2],[3,1,3,2,2,2],[2,3,1,3,3,2],[2,2,3,1,2,2],[2,2,3,2,1,3],[2,2,2,2,3,1]],[0,0,0,1,0,0],{hidden:[`face`],sizeVertex:25,sizeEdge:15,ambiance:`synthwave`,projection3:`orthographic`,projection4:`orthographic`,projection5:`orthographic`,projection6:`orthographic`,zoom:1,centered:!1})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:8}),` E8 (4`,(0,V.jsx)(`sub`,{children:`21`}),`)`]}),params:U([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,3,2,2,2],[2,2,3,1,2,2,2,2],[2,2,3,2,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[0,0,0,0,0,0,0,1],{hidden:[`face`],sizeVertex:20,sizeEdge:6,curve:!1,ambiance:`neon`,projection3:`orthographic`,projection4:`orthographic`,projection5:`orthographic`,projection6:`orthographic`,projection7:`orthographic`,projection8:`orthographic`,zoom:1,centered:!1})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:4}),` Ideal Tetrahedron`]}),params:G([3,3,6],[1,0,0,0],{hidden:[`vertex`],curve:!0,centered:!0,ambiance:`pure`,extrarels:`d`,zoom:2})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:4}),` `,`Horoball`]}),params:G([6,3,4],[1,0,0,0],{hidden:[`vertex`],curve:!0,centered:!1,ambiance:`colorful`,extrarels:`d`,zoom:2})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,dimensions:4}),` Order-4 Dodecahedral Honeycomb`]}),params:J([5,3,4],[1,0,0,0],{zoom:1.5})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`hypercompact`,dimensions:4}),` `,`Hypercompact Order 3-6 Heptagonal Honeycomb`]}),params:J([7,3,3],[1,0,0,0],{hidden:[],zoom:1.5})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:4}),` Ideal Pentahedron`]}),params:G([5,3,6],[1,0,0,0],{hidden:[`vertex`],curve:!0,centered:!0,ambiance:`pure`,zoom:1.5,extrarels:`d`})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:4}),` Clifford Torus`]}),params:U([32,2,32],[1,0,0,1],{hidden:[`vertex`,`face`],curve:!0,ambiance:`glass`,zoom:3,sizeEdge:20})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:5}),` Tesseract Stack`]}),params:U([[1,2,2,2,0],[2,1,2,2,2],[2,2,1,2,2],[2,2,2,1,2],[0,2,2,2,1]],[1,1,1,1,0],{hidden:[`vertex`],ambiance:`neon`,curve:!1,sizeEdge:20,projection4:`sterographic`})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`hypercompact`,order:2,dimensions:4}),` `,`Ultra-Hyperbolic Surface (Anti-de Sitter Ads3)`]}),params:U([-1,2,-1],[1,0,0,1],[10,1,10],{hidden:[`vertex`,`face`],curve:!0,ambiance:`neon`,centered:!1,sizeEdge:15,zoom:1})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`hypercompact`,order:2,dimensions:5}),` `,`Ultra-Hyperbolic Honeycomb (Anti-de Sitter Ads4)`]}),params:U([-1,3,3,-1],[1,0,0,0,1],[10,1,1,10],{hidden:[`vertex`,`face`],curve:!0,ambiance:`neon`,centered:!1,zoom:2})},{name:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`hypercompact`,order:3,dimensions:6}),` `,`Ultra-Ultra-Hyperbolic`]}),params:U([-1,2,-1,2,-1],[0,0,0,0,0,0],[10,1,10,1,10],{hidden:[`vertex`,`face`],curve:!0,ambiance:`neon`,centered:!1,zoom:2,sizeEdge:15})},{type:`title`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`}),` Spherical Space`]})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:3}),` Polyedra`]})},{name:`Triangular Prism`,params:U([3,2],[0,1,1]),subforms:[{name:`Square Prism`,params:U([4,2],[0,1,1])},{name:`Pentagonal Prism`,params:U([5,2],[0,1,1])},{name:`Hexagonal Prism`,params:U([6,2],[0,1,1])},{name:`Square Bipyramid`,params:U([4,2],[0,`m`,`m`],{reciprocation:1})},{name:`Pentagonal Bipyramid`,params:U([5,2],[0,`m`,`m`],{reciprocation:1})},{name:`Hexagonal Bipyramid`,params:U([6,2],[0,`m`,`m`],{reciprocation:1})},{name:`Pentagrammic Prism`,params:U([5,2],[1,0,1],[2,1])},{name:`Heptagrammic Prism`,params:U([7,2],[1,0,1],[2,1])},{name:`Octagrammic Prism`,params:U([8,2],[1,0,1],[3,1])},{name:`Pentagrammic Bipyramid`,params:U([5,2],[`m`,0,`m`],[2,1],{reciprocation:1})},{name:`Heptagrammic Bipyramid`,params:U([7,2],[`m`,0,`m`],[2,1],{reciprocation:1})},{name:`Octagrammic Bipyramid`,params:U([8,2],[`m`,0,`m`],[3,1],{reciprocation:1})}]},{name:`Triangular Antiprism`,params:U([3,2],[`s`,`s`,`s`]),subforms:[{name:`Square Antiprism`,params:U([4,2],[`s`,`s`,`s`])},{name:`Pentagonal Antiprism`,params:U([5,2],[`s`,`s`,`s`])},{name:`Hexagonal Antiprism`,params:U([6,2],[`s`,`s`,`s`])},{name:`Pentagrammic Antiprism`,params:U([5,2],[`s`,`s`,`s`],[2,1])},{name:`Penatagrammic Crossed Antiprism`,params:U([5,2],[`s`,`s`,`s`],[3,1])},{name:`Heptagrammic Antiprism`,params:U([7,2],[`s`,`s`,`s`],[2,1])},{name:`Heptagrammic Crossed Antiprism`,params:U([7,2],[`s`,`s`,`s`],[4,1])},{name:`Octagrammic Antiprism`,params:U([8,2],[`s`,`s`,`s`],[3,1])},{name:`Octagrammic Crossed Antiprism`,params:U([8,2],[`s`,`s`,`s`],[5,1])}]},{name:`Tetrahedron`,params:U([3,3]),subforms:[{name:`Truncated Tetrahedron`,params:U([3,3],[1,1,0])},{name:`Triakis Tetrahedron`,params:U([3,3],[`m`,`m`,0],{reciprocation:1})},{name:`Two Tetrahedra Compound`,params:U([3,3],[`c`,0,0],{reciprocation:1})},{name:`Snub Tetrahedron`,params:U([3,3],[`s`,`s`,`s`])},{name:`Tetrahemihexahedron`,params:U([3,3],[1,0,1],[2,1,1])}]},{name:`Cube`,params:U([4,3]),subforms:[{name:`Cuboctahedron`,params:U([4,3],[0,1,0])},{name:`Truncated Cube`,params:U([4,3],[1,1,0])},{name:`Rhombicuboctahedron`,params:U([4,3],[1,0,1])},{name:`Truncated Octahedron`,params:U([3,4],[1,1,0])},{name:`Truncated Cuboctahedron`,params:U([4,3],[1,1,1])},{name:`Octahedron`,params:U([3,4])},{name:`Snub Cube`,params:U([4,3],[`s`,`s`,`s`])},{name:`Snub Octahedron`,params:U([3,4],[`s`,`s`,0])},{name:`Rhombic Dodecahedron`,params:U([4,3],[0,`m`,0],{reciprocation:1})},{name:`Triakis Octahedron`,params:U([4,3],[`m`,`m`,0],{reciprocation:1})},{name:`Triakis Hexahedron`,params:U([3,4],[`m`,`m`,0],{reciprocation:1})},{name:`Deltoidal Icositetrahedron`,params:U([4,3],[`m`,0,`m`],{reciprocation:1})},{name:`Disdyakis Dodecahedron`,params:U([4,3],[`m`,`m`,`m`],{reciprocation:1})},{name:`Pentagonal Icositetrahedron`,params:U([4,3],[`b`,`b`,`b`],{reciprocation:1})},{name:`Cube Octahedron Compound`,params:U([4,3],[`c`,0,0],{reciprocation:1})},{name:`Hemi-Cube`,params:U([4,3],[1,0,0],{extrarels:`(abc)^3`})},{name:`Hemi-Octahedron`,params:U([3,4],[1,0,0],{extrarels:`(abc)^3`})},{name:`Octahemioctahedron`,params:U([[1,3,3],[3,1,3],[3,3,1]],[0,1,1],[[1,2,1],[2,1,1],[1,1,1]],{extrarels:`(abcb)^2`})},{name:`Cubohemioctahedron`,params:U([[1,4,4],[4,1,3],[4,3,1]],[0,1,1],[[1,3,1],[3,1,1],[1,1,1]],{extrarels:`(abcb)^2`})}]},{name:`Dodecahedron`,params:U([5,3]),subforms:[{name:`Icosidodecahedron`,params:U([5,3],[0,1,0])},{name:`Truncated Dodecahedron`,params:U([5,3],[1,1,0])},{name:`Rhombicosidodecahedron`,params:U([5,3],[1,0,1])},{name:`Truncate Icosahedron`,params:U([3,5],[1,1,0])},{name:`Truncated Icosidodecahedron`,params:U([5,3],[1,1,1])},{name:`Icosahedron`,params:U([3,5])},{name:`Snub Dodecahedron`,params:U([5,3],[`s`,`s`,`s`])},{name:`Rhombic Triacontahedron`,params:U([5,3],[0,`m`,0],{reciprocation:1})},{name:`Triakis Icosahedron`,params:U([5,3],[`m`,`m`,0],{reciprocation:1})},{name:`Pentakis Docecahedron`,params:U([3,5],[`m`,`m`,0],{reciprocation:1})},{name:`Deltoidal Hexecontahedron`,params:U([5,3],[`m`,0,`m`],{reciprocation:1})},{name:`Disdyakis Triacontahedron`,params:U([5,3],[`m`,`m`,`m`],{reciprocation:1})},{name:`Pentagonal Hexecontahedron`,params:U([5,3],[`b`,`b`,`b`],{reciprocation:1})},{name:`Dodecahedron Icosahedron Compound`,params:U([5,3],[`c`,0,0],{reciprocation:1})},{name:`Hemi-Dodecahedron`,params:U([5,3],[1,0,0],{extrarels:`(abc)^5`})},{name:`Hemi-Icosahedron`,params:U([3,5],[1,0,0],{extrarels:`(abc)^5`})},{name:`Small Dodecahemidodecahedron`,params:U([[1,5,5],[5,1,5],[5,5,1]],[0,1,1],[[1,4,1],[4,1,1],[1,1,1]],{extrarels:`(abcb)^2`})},{name:`Small Icosihemidodecahedron`,params:U([[1,3,3],[3,1,5],[4,5,1]],[0,1,1],[[1,2,1],[2,1,1],[1,1,1]],{extrarels:`(abcb)^3`})},{name:`Great Dodecahemicosahedron`,params:U([[1,5,3],[5,1,5],[3,5,1]],[1,0,1],[[1,4,1],[4,1,1],[1,1,1]],{extrarels:`(abcb)^3`})},{name:`Small Dodecahemicosahedron`,params:U([[1,5,3],[5,1,5],[3,5,1]],[0,1,1],[[1,2,1],[2,1,3],[1,3,1]],{extrarels:`(abcb)^3`})},{name:`Great Icosihemidodecahedron`,params:U([[1,3,3],[3,1,5],[3,5,1]],[0,1,1],[[1,2,1],[2,1,3],[1,3,1]],{extrarels:`(abcb)^3`})},{name:`Great Dodecahemidodecahedron`,params:U([[1,5,5],[5,1,5],[5,5,1]],[0,1,1],[[1,3,2],[3,1,3],[2,3,1]],{extrarels:`(abcb)^2`})}]},{name:`Great Dodecahedron`,params:U([5,5],[1,0,0],[1,2]),subforms:[{name:`Small Stellated Docecahedron Great Docecahedron Compound`,params:U([5,5],[`c`,0,0],[1,2],{reciprocation:1})}]},{name:`Great Icosahedron`,params:U([3,5],[1,0,0],[1,2]),subforms:[{name:`Great Icosahedron Great Stellated Dodecahedron Compound`,params:U([3,5],[`c`,0,0],[1,2],{reciprocation:1})}]},{name:`Small Stellated Dodecahedron`,params:U([5,5],[1,0,0],[2,1])},{name:`Great Stellated Dodecahedron`,params:U([5,3],[1,0,0],[2,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:4}),` Polychora`]})},{name:`Tetrahedral Prism`,params:U([3,3,2],[1,0,0,1]),subforms:[{name:`Truncated Tetrahedral Prism`,params:U([3,3,2],[1,1,0,1])},{name:`Snub Tetrahedral Prism`,params:U([3,3,2],[`s`,`s`,`s`,1])},{name:`Omnisnub Tetrahedral Antiprism`,params:U([3,3,2],[`s`,`s`,`s`,`s`])},{name:`Cubic Prism`,params:U([4,3,2],[1,0,0,1])},{name:`Cuboctahedral Prism`,params:U([4,3,2],[0,1,0,1])},{name:`Rhombicubochedral Prism`,params:U([4,3,2],[1,0,1,1])},{name:`Truncated Cubic Prism`,params:U([4,3,2],[1,1,0,1])},{name:`Octahedral Prism`,params:U([4,3,2],[0,0,1,1])},{name:`Truncated Octahedral Prism`,params:U([4,3,2],[0,1,1,1])},{name:`Truncated Cuboctahedral Prism`,params:U([4,3,2],[1,1,1,1])},{name:`Snub Cubic Prism`,params:U([4,3,2],[`s`,`s`,`s`,1])},{name:`Omnisnub Cubic Antiprism`,params:U([4,3,2],[`s`,`s`,`s`,`s`])},{name:`Snub Rhombicubochedral 24-cell`,params:U([2,4,3],[`s`,`s`,0,1])},{name:`Dodecahedral Prism`,params:U([5,3,2],[1,0,0,1])},{name:`Icosidodecahedral Prism`,params:U([5,3,2],[0,1,0,1])},{name:`Icosahedral Prism`,params:U([5,3,2],[0,0,1,1])},{name:`Truncated Dodacahedral Prism`,params:U([5,3,2],[1,1,0,1])},{name:`Rhombicosidodecahedral Prism`,params:U([5,3,2],[1,0,1,1])},{name:`Truncated Icosahedral Prism`,params:U([5,3,2],[0,1,1,1])},{name:`Truncated Icosidodecahedral Prism`,params:U([5,3,2],[1,1,1,1])},{name:`Snub Dodecahedral Prism`,params:U([5,3,2],[`s`,`s`,`s`,1])},{name:`Omnisnub Dodecahedral Antiprism`,params:U([5,3,2],[`s`,`s`,`s`,`s`])},{name:`Great Dodecahedral Prism`,params:U([5,5,2],[1,0,0,1],[1,2,1])},{name:`Great Icosahedral Prism`,params:U([3,5,2],[1,0,0,1],[1,2,1])},{name:`Small Stellated Dodecahedral Prism`,params:U([5,5,2],[1,0,0,1],[2,1,1])},{name:`Great Stellated Dodecahedral Prism`,params:U([5,3,2],[1,0,0,1],[2,1,1])}]},{name:`Square Antiprismatic Prism`,params:U([4,2,2],[`s`,`s`,`s`,1]),subforms:[{name:`Petagonal Antiprismatic Prism`,params:U([5,2,2],[`s`,`s`,`s`,1])},{name:`Hexagonal Antiprismatic Prism`,params:U([6,2,2],[`s`,`s`,`s`,1])},{name:`Heptaogonal Antiprismatic Prism`,params:U([7,2,2],[`s`,`s`,`s`,1])},{name:`Octagonal Antiprismatic Prism`,params:U([8,2,2],[`s`,`s`,`s`,1])}]},{name:`Triangular Triangular Duoprism`,params:U([3,2,3],[1,0,1,0]),subforms:[{name:`Triangular Cubic Duoprism`,params:U([3,2,4],[1,0,1,0])},{name:`Triangular Pentagonal Duoprism`,params:U([3,2,5],[1,0,1,0])},{name:`Triangular Hexagonal Duoprism`,params:U([3,2,6],[1,0,1,0])},{name:`Cubic Cubic Duoprism`,params:U([4,2,4],[1,0,1,0])},{name:`Cubic Pentagonal Duoprism`,params:U([4,2,5],[1,0,1,0])},{name:`Cubic Hexagonal Duoprism`,params:U([4,2,6],[1,0,1,0])},{name:`Pentagonal Pentagonal Duoprism`,params:U([5,2,5],[1,0,1,0])},{name:`Pentagonal Hexagonal Duoprism`,params:U([5,2,6],[1,0,1,0])},{name:`Hexagonal Hexagonal Duoprism`,params:U([6,2,6],[1,0,1,0])},{name:`Triangular Cubic Duopyramid`,params:U([3,2,4],[`m`,0,`m`,0],{reciprocation:1})},{name:`Triangular Pentagonal Duopyramid`,params:U([3,2,5],[`m`,0,`m`,0],{reciprocation:1})},{name:`Triangular Hexagonal Duopyramid`,params:U([3,2,6],[`m`,0,`m`,0],{reciprocation:1})},{name:`Cubic Cubic Duopyramid`,params:U([4,2,4],[`m`,0,`m`,0],{reciprocation:1})},{name:`Cubic Pentagonal Duopyramid`,params:U([4,2,5],[`m`,0,`m`,0],{reciprocation:1})},{name:`Cubic Hexagonal Duopyramid`,params:U([4,2,6],[`m`,0,`m`,0],{reciprocation:1})},{name:`Pentagonal Pentagonal Duopyramid`,params:U([5,2,5],[`m`,0,`m`,0],{reciprocation:1})},{name:`Pentagonal Hexagonal Duopyramid`,params:U([5,2,6],[`m`,0,`m`,0],{reciprocation:1})},{name:`Hexagonal Hexagonal Duopyramid`,params:U([6,2,6],[`m`,0,`m`,0],{reciprocation:1})}]},W({name:`5-cell`,params:U([3,3,3])}),W({name:`8-cell`,params:U([4,3,3])}),W({name:`16-cell`,params:U([3,3,4])}),W({name:`24-cell`,params:U([3,4,3])}),W({name:`120-cell`,params:U([5,3,3])}),W({name:`600-cell`,params:U([3,3,5])}),{name:`Snub 24-cell`,params:U([[1,3,2,2],[3,1,3,3],[2,3,1,2],[2,3,2,1]],[`s`,`s`,`s`,`s`])},{name:`Snub Runcitruncated 24-cell`,params:U([3,4,3],[`s`,`s`,0,1])},{name:`Icosahedral 120-cell`,params:U([3,5,5],[1,0,0,0],[1,1,2],{curve:!1}),subforms:[{name:`Small Stellated 120-cell`,params:U([3,5,5],[0,0,0,1],[1,1,2],{curve:!1})},{name:`Great 120-cell`,params:U([5,5,5],[1,0,0,0],[1,2,1],{curve:!1})},{name:`Grand 120-cell`,params:U([5,3,5],[1,0,0,0],[1,1,2],{curve:!1})},{name:`Great Stellated 120-cell`,params:U([5,3,5],[0,0,0,1],[1,1,2],{curve:!1})},{name:`Grand Stellated 120-cell`,params:U([5,5,5],[1,0,0,0],[2,1,2],{curve:!1})},{name:`Great grand 120-cell`,params:U([5,5,3],[1,0,0,0],[1,2,1],{curve:!1})},{name:`Great Icosahedral 120-cell`,params:U([5,5,3],[0,0,0,1],[1,2,1],{curve:!1})},{name:`Great grand Stellated 120-cell`,params:U([5,3,3],[1,0,0,0],[2,1,1],{curve:!1})}]},{name:`Grand 600-cell`,params:U([3,3,5],[1,0,0,0],[1,1,2],{curve:!1})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:5}),` Polytera`]})},W({name:`5-simplex`,params:U([3,3,3,3])}),W({name:`5-cube`,params:U([4,3,3,3])}),W({name:`5-orthoplex`,params:U([3,3,3,4])}),W({name:`5-demicube`,params:U([[1,2,3,2,2],[2,1,3,2,2],[3,3,1,3,2],[2,2,3,1,3],[2,2,2,3,1]])}),{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:6}),` Polypeta`]})},W({name:`6-simplex`,params:U([3,3,3,3,3])}),W({name:`6-cube`,params:U([4,3,3,3,3])}),W({name:`6-orthoplex`,params:U([3,3,3,3,4])}),W({name:`6-demicube`,params:U([[1,2,3,2,2,2],[2,1,3,2,2,2],[3,3,1,3,2,2],[2,2,3,1,3,2],[2,2,2,3,1,3],[2,2,2,2,3,1]])}),{name:(0,V.jsxs)(V.Fragment,{children:[`2`,(0,V.jsx)(`sub`,{children:`21`})]}),params:U([[1,3,2,2,2,2],[3,1,3,2,2,2],[2,3,1,3,3,2],[2,2,3,1,2,2],[2,2,3,2,1,3],[2,2,2,2,3,1]],[1,0,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`1`,(0,V.jsx)(`sub`,{children:`22`})]}),params:U([[1,3,2,2,2,2],[3,1,3,2,2,2],[2,3,1,3,3,2],[2,2,3,1,2,2],[2,2,3,2,1,3],[2,2,2,2,3,1]],[0,0,0,1,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:7}),` Polyexa`]})},W({name:`7-simplex`,params:U([3,3,3,3,3,3])}),W({name:`7-cube`,params:U([4,3,3,3,3,3])}),W({name:`7-orthoplex`,params:U([3,3,3,3,3,4])}),W({name:`7-demicube`,params:U([[1,2,3,2,2,2,2],[2,1,3,2,2,2,2],[3,3,1,3,2,2,2],[2,2,3,1,3,2,2],[2,2,2,3,1,3,2],[2,2,2,2,3,1,3],[2,2,2,2,2,3,1]])}),{name:(0,V.jsxs)(V.Fragment,{children:[`3`,(0,V.jsx)(`sub`,{children:`21`})]}),params:U([[1,3,2,2,2,2,2],[3,1,3,2,2,2,2],[2,3,1,3,2,2,2],[2,2,3,1,3,3,2],[2,2,2,3,1,2,2],[2,2,2,3,2,1,3],[2,2,2,2,2,3,1]],[1,0,0,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`2`,(0,V.jsx)(`sub`,{children:`31`})]}),params:U([[1,3,2,2,2,2,2],[3,1,3,2,2,2,2],[2,3,1,3,2,2,2],[2,2,3,1,3,3,2],[2,2,2,3,1,2,2],[2,2,2,3,2,1,3],[2,2,2,2,2,3,1]],[0,0,0,0,0,0,1])},{name:(0,V.jsxs)(V.Fragment,{children:[`1`,(0,V.jsx)(`sub`,{children:`32`})]}),params:U([[1,3,2,2,2,2,2],[3,1,3,2,2,2,2],[2,3,1,3,2,2,2],[2,2,3,1,3,3,2],[2,2,2,3,1,2,2],[2,2,2,3,2,1,3],[2,2,2,2,2,3,1]],[0,0,0,0,1,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:8}),` Polyzetta`]})},W({name:`8-simplex`,params:U([3,3,3,3,3,3,3])}),W({name:`8-cube`,params:U([4,3,3,3,3,3,3])}),W({name:`8-orthoplex`,params:U([3,3,3,3,3,3,4])}),W({name:`8-demicube`,params:U([[1,2,3,2,2,2,2,2],[2,1,3,2,2,2,2,2],[3,3,1,3,2,2,2,2],[2,2,3,1,3,2,2,2],[2,2,2,3,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]])}),{name:(0,V.jsxs)(V.Fragment,{children:[`1`,(0,V.jsx)(`sub`,{children:`42`})]}),params:U([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,3,2,2,2],[2,2,3,1,2,2,2,2],[2,2,3,2,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[0,0,0,1,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`2`,(0,V.jsx)(`sub`,{children:`41`})]}),params:U([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,3,2,2,2],[2,2,3,1,2,2,2,2],[2,2,3,2,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[1,0,0,0,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`4`,(0,V.jsx)(`sub`,{children:`21`})]}),params:U([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,3,2,2,2],[2,2,3,1,2,2,2,2],[2,2,3,2,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[0,0,0,0,0,0,0,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`finite`,dimensions:9}),` Polyyotta`]})},W({name:`9-simplex`,params:U([3,3,3,3,3,3,3,3])}),W({name:`9-cube`,params:U([4,3,3,3,3,3,3,3])}),W({name:`9-orthoplex`,params:U([3,3,3,3,3,3,3,4])}),W({name:`9-demicube`,params:U([[1,2,3,2,2,2,2,2,2],[2,1,3,2,2,2,2,2,2],[3,3,1,3,2,2,2,2,2],[2,2,3,1,3,2,2,2,2],[2,2,2,3,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,3],[2,2,2,2,2,2,2,3,1]])}),{type:`title`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`}),` Euclidean Space`]})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:3}),` Tilings`]})},{name:`Triangular`,params:K([[1,3,3],[3,1,3],[3,3,1]],[1,0,0]),subforms:[{name:`Truncated Triangular`,params:K([[1,3,3],[3,1,3],[3,3,1]],[1,1,0])},{name:`Snub Triangular`,params:K([[1,3,3],[3,1,3],[3,3,1]],[`s`,`s`,`s`])},{name:`Rhobille`,params:K([[1,3,3],[3,1,3],[3,3,1]],[`m`,`m`,`s`])}]},{name:`Square`,params:K([4,4],[1,0,0]),subforms:[{name:`Truncated Square`,params:K([4,4],[1,1,0])},{name:`Rectified Square`,params:K([4,4],[0,1,0])},{name:`Cantellated Square`,params:K([4,4],[1,0,1])},{name:`Triakis Square`,params:K([4,4],[`m`,`m`,0])},{name:`Snub Square`,params:K([4,4],[`s`,`s`,`s`])},{name:`Cairo Pentagonal`,params:K([4,4],[`b`,`b`,`b`])},{name:`Snub Square (2)`,params:K([4,4],[`s`,`s`,0])},{name:`Snub Square (3)`,params:K([4,4],[`s`,`s`,1])},{name:`Snub Square (4)`,params:K([4,4],[`s`,1,0])},{name:`Snub Square (5)`,params:K([4,4],[`s`,0,1])},{name:`Snub Square (6)`,params:K([4,4],[`s`,1,1])}]},W({name:`Hexagonal`,params:K([6,3],[1,0,0])},[{name:`Triakis Triangular`,params:K([6,3],[`m`,`m`,0])},{name:`Deltaoidal Trihexagonal`,params:K([6,3],[`m`,0,`m`])},{name:`Kisrhombille`,params:K([6,3],[`m`,`m`,`m`])},{name:`Floret Pentagonal`,params:K([6,3],[`b`,`b`,`b`])},{name:`Snub Hexagonal (2)`,params:K([6,3],[`s`,`s`,0])},{name:`Snub Hexagonal (3)`,params:K([6,3],[`s`,`s`,1])},{name:`Snub Hexagonal (4)`,params:K([6,3],[`s`,1,0])},{name:`Snub Hexagonal (5)`,params:K([6,3],[`s`,0,1])},{name:`Snub Hexagonal (6)`,params:K([6,3],[`s`,1,1])}]),{name:`Apeirogonal Hosohedron`,params:K([2,0],[1,0,0]),subforms:[{name:`Apeirogonal Dihedron`,params:K([2,0],[0,0,1])},{name:`Apeirogonal Prism`,params:K([2,0],[1,1,0])},{name:`Apeirogonal Antiprism`,params:K([2,0],[`s`,`s`,0])},{name:`Apeirogonal Deltohedron`,params:K([2,0],[`b`,`b`,0])}]},{name:`Elongated Triangular`,params:K([0,2,0],[0,`s`,`s`,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:4}),` Honeycombs`]})},{name:`Cubic`,params:q([4,3,4],[1,0,0,0])},{name:`Octet`,params:q([[1,3,2,2],[3,1,3,4],[2,3,1,2],[2,4,2,1]],[1,0,0,0])},{name:`Quarter Cubic`,params:q([[1,3,2,3],[3,1,3,2],[2,3,1,3],[3,2,3,1]],[1,0,0,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:5}),` 4-Honeycombs`]})},{name:`Tesseractic`,params:q([4,3,3,4],[1,0,0,0,0])},{name:`16-cellic`,params:q([3,3,4,3],[1,0,0,0,0])},{name:`24-cellic`,params:q([3,4,3,3],[1,0,0,0,0])},{name:`4-simpletic`,params:q([[1,3,2,2,3],[3,1,3,2,2],[2,3,1,3,2],[2,2,3,1,3],[3,2,2,3,1]],[1,0,0,0,0])},{name:`Quarter Tesseractic`,params:q([[1,2,3,2,2],[2,1,3,2,2],[3,3,1,3,3],[2,2,3,1,2],[2,2,3,2,1]],[1,0,0,1,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:6}),` 5-Honeycombs`]})},{name:`5-simplex`,params:q([[1,3,2,2,2,3],[3,1,3,2,2,2],[2,3,1,3,2,2],[2,2,3,1,3,2],[2,2,2,3,1,3],[3,2,2,2,3,1]],[1,0,0,0,0,0])},{name:`5-cubic`,params:q([4,3,3,3,4],[1,0,0,0,0,0])},{name:`5-demicubic`,params:q([[1,2,3,2,2,2],[2,1,3,2,2,2],[3,3,1,3,2,2],[2,2,3,1,3,2],[2,2,2,3,1,4],[2,2,2,2,4,1]],[1,0,0,0,0,0])},{name:`Quarter 5-cubic`,params:q([[1,2,3,2,2,2],[2,1,3,2,2,2],[3,3,1,3,2,2],[2,2,3,1,3,3],[2,2,2,3,1,2],[2,2,2,3,2,1]],[1,0,0,0,0,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:7}),` 6-Honeycombs`]})},{name:`6-simplex`,params:q([[1,3,2,2,2,2,3],[3,1,3,2,2,2,2],[2,3,1,3,2,2,2],[2,2,3,1,3,2,2],[2,2,2,3,1,3,2],[2,2,2,2,3,1,3],[3,2,2,2,2,3,1]],[1,0,0,0,0,0,0])},{name:`6-cubic`,params:q([4,3,3,3,3,4],[1,0,0,0,0,0,0])},{name:`6-demicubic`,params:q([[1,2,3,2,2,2,2],[2,1,3,2,2,2,2],[3,3,1,3,2,2,2],[2,2,3,1,3,2,2],[2,2,2,3,1,3,2],[2,2,2,2,3,1,4],[2,2,2,2,2,4,1]],[1,0,0,0,0,0,0])},{name:`Quarter 6-cubic`,params:q([[1,2,3,2,2,2,2],[2,1,3,2,2,2,2],[3,3,1,3,2,2,2],[2,2,3,1,3,2,2],[2,2,2,3,1,3,3],[2,2,2,2,3,1,2],[2,2,2,2,3,2,1]],[1,0,0,0,0,0,1])},{name:(0,V.jsxs)(V.Fragment,{children:[`2`,(0,V.jsx)(`sub`,{children:`22`})]}),params:q([[1,3,2,2,2,2,2],[3,1,3,2,2,2,2],[2,3,1,3,2,3,2],[2,2,3,1,3,2,2],[2,2,2,3,1,2,2],[2,2,3,2,2,1,3],[2,2,2,2,2,3,1]],[0,0,0,0,1,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:8}),` 7-Honeycombs`]})},{name:`7-simplex`,params:q([[1,3,2,2,2,2,2,3],[3,1,3,2,2,2,2,2],[2,3,1,3,2,2,2,2],[2,2,3,1,3,2,2,2],[2,2,2,3,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,3],[3,2,2,2,2,2,3,1]],[1,0,0,0,0,0,0,0])},{name:`7-cubic`,params:q([4,3,3,3,3,3,4],[1,0,0,0,0,0,0,0])},{name:`7-demicubic`,params:q([[1,2,3,2,2,2,2,2],[2,1,3,2,2,2,2,2],[3,3,1,3,2,2,2,2],[2,2,3,1,3,2,2,2],[2,2,2,3,1,3,2,2],[2,2,2,2,3,1,3,2],[2,2,2,2,2,3,1,4],[2,2,2,2,2,2,4,1]],[1,0,0,0,0,0,0,0])},{name:`Quarter 7-cubic`,params:q([[1,2,3,2,2,2,2,2],[2,1,3,2,2,2,2,2],[3,3,1,3,2,2,2,2],[2,2,3,1,3,2,2,2],[2,2,3,3,1,3,2,2],[2,2,2,2,3,1,3,3],[2,2,2,2,2,3,1,2],[2,2,2,2,2,3,2,1]],[1,0,0,0,0,0,0,1])},{name:(0,V.jsxs)(V.Fragment,{children:[`1`,(0,V.jsx)(`sub`,{children:`33`})]}),params:q([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,2,2,2,2],[2,2,3,1,3,3,2,2],[2,2,2,3,1,2,2,2],[2,2,2,3,2,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[0,0,0,0,1,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`3`,(0,V.jsx)(`sub`,{children:`31`})]}),params:q([[1,3,2,2,2,2,2,2],[3,1,3,2,2,2,2,2],[2,3,1,3,2,2,2,2],[2,2,3,1,3,3,2,2],[2,2,2,3,1,2,2,2],[2,2,2,3,2,1,3,2],[2,2,2,2,2,3,1,3],[2,2,2,2,2,2,3,1]],[1,0,0,0,0,0,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`affine`,dimensions:9}),` 8-Honeycombs`]})},{name:`8-simplex`,params:q([[1,3,2,2,2,2,2,2,3],[3,1,3,2,2,2,2,2,2],[2,3,1,3,2,2,2,2,2],[2,2,3,1,3,2,2,2,2],[2,2,2,3,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,3],[3,2,2,2,2,2,2,3,1]],[1,0,0,0,0,0,0,0,0])},{name:`8-cubic`,params:q([4,3,3,3,3,3,3,4],[1,0,0,0,0,0,0,0,0])},{name:`8-demicubic`,params:q([[1,2,3,2,2,2,2,2,2],[2,1,3,2,2,2,2,2,2],[3,3,1,3,2,2,2,2,2],[2,2,3,1,3,2,2,2,2],[2,2,2,3,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,4],[2,2,2,2,2,2,2,4,1]],[1,0,0,0,0,0,0,0,0])},{name:`Quarter 8-cubic`,params:q([[1,2,3,2,2,2,2,2,2],[2,1,3,2,2,2,2,2,2],[3,3,1,3,2,2,2,2,2],[2,2,3,1,3,2,2,2,2],[2,2,2,3,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,3],[2,2,2,2,2,2,3,1,2],[2,2,2,2,2,2,3,2,1]],[1,0,0,0,0,0,0,0,1])},{name:(0,V.jsxs)(V.Fragment,{children:[`1`,(0,V.jsx)(`sub`,{children:`52`})]}),params:q([[1,3,2,2,2,2,2,2,2],[3,1,3,2,2,2,2,2,2],[2,3,1,3,3,2,2,2,2],[2,2,3,1,2,2,2,2,2],[2,2,3,2,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,3],[2,2,2,2,2,2,2,3,1]],[0,0,0,1,0,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`2`,(0,V.jsx)(`sub`,{children:`51`})]}),params:q([[1,3,2,2,2,2,2,2,2],[3,1,3,2,2,2,2,2,2],[2,3,1,3,3,2,2,2,2],[2,2,3,1,2,2,2,2,2],[2,2,3,2,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,3],[2,2,2,2,2,2,2,3,1]],[1,0,0,0,0,0,0,0,0])},{name:(0,V.jsxs)(V.Fragment,{children:[`5`,(0,V.jsx)(`sub`,{children:`21`})]}),params:q([[1,3,2,2,2,2,2,2,2],[3,1,3,2,2,2,2,2,2],[2,3,1,3,3,2,2,2,2],[2,2,3,1,2,2,2,2,2],[2,2,3,2,1,3,2,2,2],[2,2,2,2,3,1,3,2,2],[2,2,2,2,2,3,1,3,2],[2,2,2,2,2,2,3,1,3],[2,2,2,2,2,2,2,3,1]],[0,0,0,0,0,0,0,0,1])},{type:`title`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`}),` Hyperbolic Space`]})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,dimensions:3}),` Tilings`]})},Z([7,3]),Z([8,3]),Z([5,4]),Z([6,4]),Z([7,4]),Z([8,4]),Z([6,5]),Z([6,6]),Z([8,6]),Z([7,7]),Z([8,8]),Z([0,3]),Z([0,4]),Z([0,5]),Z([0,0]),Z([4,3,3]),Z([4,4,3]),Z([4,4,4]),Z([5,3,3]),Z([5,4,3]),Z([5,4,4]),Z([6,3,3]),Z([6,4,3]),Z([6,4,4]),Z([0,3,3]),Z([0,4,3]),Z([0,4,4]),Z([0,0,3]),Z([0,0,4]),Z([0,0,0]),{name:`Infinite Order Apeirogonal`,params:G([0,0],[1,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`compact`,dimensions:4}),` Compact Hyperbolic Honeycombs`]})},{name:`Icosahedral`,params:J([3,5,3],[1,0,0,0])},{name:`Order-4 Dodecahedral`,params:J([5,3,4],[1,0,0,0])},{name:`Order-5 Dodecahedral`,params:J([5,3,5],[1,0,0,0])},{name:`Alternated Order-5 Cubic`,params:J([[1,2,3,2],[2,1,3,2],[3,3,1,5],[2,2,5,1]],[1,0,0,0])},{name:`Tetrahedral Cubic`,params:J([[1,4,2,3],[4,1,3,2],[2,3,1,3],[3,2,3,1]],[1,0,0,0],{})},{name:`Tetrahedral Dodecahedral`,params:J([[1,3,2,5],[3,1,3,2],[2,3,1,3],[5,2,3,1]],[1,0,0,0],{})},{name:`Cubic Octahedral`,params:J([[1,3,2,4],[3,1,4,2],[2,4,1,3],[4,2,3,1]],[1,0,0,0],{})},{name:`Octahedral Dodcahedral`,params:J([[1,3,2,5],[3,1,4,2],[2,4,1,3],[5,2,3,1]],[1,0,0,0],{})},{name:`Octahedral Icosahedral`,params:J([[1,3,2,5],[3,1,5,2],[2,5,1,3],[5,2,3,1]],[1,0,0,0],{})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:4}),` `,`Paracompact Hyperbolic Honeycombs`]})},{name:`Triangular`,params:J([3,6,3],[1,0,0,0])},{name:`Hexagonal`,params:J([6,3,3],[1,0,0,0])},{name:`Order-6 Tetrahedral`,params:J([3,3,6],[1,0,0,0])},{name:`Alternated Order-6 Cubic`,params:J([[1,2,3,2],[2,1,3,2],[3,3,1,6],[2,2,6,1]],[1,0,0,0],{})},{name:`Order-5 Hexagonal`,params:J([6,3,5],[1,0,0,0])},{name:`Alternated Order-5 Hexagonal`,params:J([[1,2,3,2],[2,1,3,2],[3,3,1,5],[2,2,5,1]],[1,0,0,0],{})},{name:`Order-6 Hexagonal`,params:J([6,3,6],[0,0,0,1])},{name:`Square`,params:J([4,4,3],[1,0,0,0])},{name:`Alternated Square`,params:J([[1,2,4,2],[2,1,4,2],[4,4,1,3],[2,2,3,1]],[1,0,0,0],{})},{name:`Order-4 Square`,params:J([4,4,4],[0,1,0,0])},{name:`Tetrahedral Square`,params:J([[1,4,2,4],[4,1,3,2],[2,3,1,3],[4,2,3,1]],[0,1,0,0],{})},{name:`Cubic Square`,params:J([[1,4,2,4],[4,1,3,2],[2,3,1,4],[4,2,4,1]],[1,0,0,0],{})},{name:`Alternated Cubic Square`,params:J([[1,2,4,3],[2,1,3,2],[4,3,1,4],[3,2,4,1]],[1,0,0,0],{})},{name:`Quarter order Square`,params:J([[1,4,2,4],[4,1,4,2],[2,4,1,4],[4,2,4,1]],[1,0,0,0],{})},{name:`Tetrahedral Hexagonal`,params:J([[1,3,2,6],[3,1,3,2],[2,3,1,3],[6,2,3,1]],[1,0,0,0],{})},{name:`Octahedral Hexagonal`,params:J([[1,3,2,6],[3,1,4,2],[2,4,1,3],[6,2,3,1]],[1,0,0,0],{})},{name:`Icosahedral Hexagonal`,params:J([[1,3,2,6],[3,1,5,2],[2,5,1,3],[6,2,3,1]],[1,0,0,0],{})},{name:`Hexagonal Triangular`,params:J([[1,3,2,6],[3,1,6,2],[2,6,1,3],[6,2,3,1]],[0,0,0,1],{})},{name:`Alternated Hexagonal`,params:J([[1,3,3,2],[3,1,3,2],[3,3,1,3],[2,2,3,1]],[1,0,0,0],{})},{name:`Alternated Order-4 Hexagonal`,params:J([[1,3,3,2],[3,1,3,2],[3,3,1,4],[2,2,4,1]],[1,0,0,0],{})},{name:`Alternated Order-5 Hexagonal`,params:J([[1,3,3,2],[3,1,3,2],[3,3,1,5],[2,2,5,1]],[1,0,0,0],{})},{name:`Runcic Order-6 Hexagonal`,params:J([[1,3,3,2],[3,1,3,2],[3,3,1,6],[2,2,6,1]],[1,0,0,1],{})},{name:`Quarter Order-4 Hexagonal`,params:J([[1,3,3,2],[3,1,3,3],[3,3,1,3],[2,3,3,1]],[1,1,0,0],{})},{name:`Hexagonal`,params:J([[1,3,3,3],[3,1,3,3],[3,3,1,3],[3,3,3,1]],[1,1,1,1],{})},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`hypercompact`,dimensions:4}),` `,`Hypercompact Hyperbolic Honeycombs`]})},{name:`Order 7-3 Triangular`,params:J([3,7,3],[1,0,0,0])},{name:`Order 3-6 Heptagonal`,params:J([7,3,6],[1,0,0,0])},{name:`Order-7 Dodecahedral`,params:J([5,3,7],[1,0,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,dimensions:5}),` Compact Hyperbolic 4-Honeycombs`]})},{name:`Order-5 5-cell`,params:J([3,3,3,5],[1,0,0,0,0])},{name:`120-cell`,params:J([5,3,3,3],[1,0,0,0,0])},{name:`Order-5 Tesseratic`,params:J([4,3,3,5],[1,0,0,0,0])},{name:`Order-4 120-cell`,params:J([4,3,3,5],[1,0,0,0,0])},{name:`Order-5 120-cell`,params:J([5,3,3,5],[1,0,0,0,0])},{name:`Small Stellated 120-cell`,params:J([5,5,3,3],[1,0,0,0,0],[2,1,1,1])},{name:`Pentagrammic-order 600-cell`,params:J([3,3,5,5],[1,0,0,0,0],[1,1,1,2])},{name:`Order-5 Icosahedral 120-cell`,params:J([3,5,5,5],[1,0,0,0,0],[1,1,2,1])},{name:`Great 120-cell`,params:J([5,5,5,3],[1,0,0,0,0],[1,2,1,1])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:5}),` `,`Paracompact Hyperbolic 4-Honeycombs`]})},{name:`Order-4 24-cell`,params:J([3,4,3,4],[1,0,0,0,0])},{name:`Cubic Honeycomb`,params:J([4,3,4,3],[1,0,0,0,0])},{type:`group`,content:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{type:`hyperbolic`,subtype:`paracompact`,dimensions:6}),` `,`Paracompact Hyperbolic 5-Honeycombs`]})},{name:`5-orthoplex`,params:J([3,3,3,4,3],[1,0,0,0,0,0])},{name:`24-cell Honeycomb`,params:J([3,4,3,3,3],[1,0,0,0,0,0])},{name:`16-cell Honeycomb`,params:J([3,3,4,3,3],[1,0,0,0,0,0])},{name:`Order-4 24-cell Honeycomb`,params:J([3,4,3,3,4],[1,0,0,0,0,0])},{name:`Tesseratic Honeycomb`,params:J([4,3,3,4,3],[1,0,0,0,0,0])}];function Vn({allowNull:e,name:t,value:n,onChange:r,...i}){let a=(0,A.useCallback)(t=>{let{name:i,checked:a}=t.target,o;o=e?n===!1?!0:n?null:!1:a,r(i,o)},[e,r,n]),o=(0,A.useRef)(null);return(0,A.useLayoutEffect)(()=>{e&&o.current&&(n===null?o.current.indeterminate=!0:o.current.indeterminate=!1)},[n,e]),(0,V.jsx)(`input`,{type:`checkbox`,ref:o,name:t,checked:n||!1,onChange:a})}var Hn=e=>{if([`string`,`number`].includes(typeof e))return e;if(e instanceof Array)return e.map(Hn).join(``);if(typeof e==`object`&&e)return Hn(e.props.children)},Un=(e,t)=>typeof e==`string`&&Hn(e).toLowerCase().includes(t.toLowerCase()),Wn=(0,A.memo)(function e({name:t,index:n,params:r,search:i,subforms:a=[],sub:o=!1,onPreset:s}){let[c,l]=(0,A.useState)(!0),[u,d]=(0,A.useState)(!1);return(0,A.useEffect)(()=>{i?Un(t,i)?l(!0):a.length&&a.some(({name:e})=>Un(e,i))?(l(!0),d(!0)):(l(!1),d(!1)):(l(!0),d(!1))},[t,i,a]),c?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`div`,{className:`preset${o?` sub`:``}`,onClick:()=>s(r,n),children:[(0,V.jsxs)(`div`,{className:`preset-header preset-name-${a.length?`button`:`only`}`,children:[a.length?(0,V.jsx)(`button`,{className:`preset-toggle ${u?`open`:`closed`}`,onClick:e=>{e.stopPropagation(),d(!u)},children:u?`-`:`+`}):null,(0,V.jsx)(`span`,{className:`preset-name`,children:t})]}),(0,V.jsx)(me,{coxeter:r.coxeter,mirrors:r.mirrors,stellation:r.stellation})]}),u&&a.map((t,n)=>(0,V.jsx)(e,{...t,sub:!0,search:i,onPreset:s},n))]}):null});function Gn({open:e,onPreset:n,onExportImage:r,closePresets:i}){let[a,o]=(0,A.useState)(``),[s,c]=(0,A.useState)(``),l=(0,A.useCallback)(e=>{c(e.target.value),t(o(e.target.value),50)},[]);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`div`,{className:`presets-overlay ${e?`shown`:`hidden`}`,onClick:i}),(0,V.jsx)(`div`,{className:`presets ${e?`shown`:`hidden`}`,children:(0,V.jsxs)(`div`,{className:`presets-modal`,children:[(0,V.jsxs)(`div`,{className:`presets-header`,children:[(0,V.jsxs)(`div`,{className:`presets-search`,children:[(0,V.jsx)(`input`,{type:`text`,placeholder:`Search`,value:s,onChange:l}),(0,V.jsx)(`button`,{className:`presets-clear`,onClick:()=>{o(``),c(``)},children:Tn})]}),(0,V.jsxs)(`div`,{className:`presets-actions`,children:[(0,V.jsx)(`a`,{className:`presets-action`,href:`https://florian.mounier.dev/`,children:En}),(0,V.jsx)(`button`,{className:`presets-action`,onClick:r,children:Dn}),(0,V.jsx)(`button`,{className:`presets-action`,onClick:i,children:On})]})]}),(0,V.jsx)(`div`,{className:`presets-list`,children:Q.map(({type:e,content:t,name:r,params:i,subforms:o},s)=>(0,V.jsx)(A.Fragment,{children:e===`title`?(0,V.jsx)(`h2`,{children:t}):e===`group`?(0,V.jsx)(`h4`,{children:t}):(0,V.jsx)(Wn,{name:r,index:s,params:i,search:a,subforms:o,onPreset:n})},s))})]})})]})}var Kn=(0,A.memo)(function({rotations:e,space:t,axis:n}){if(!t)return null;let r=t.gram.length,i=e.shift*2+n;if(i>=e.combinations.length)return null;let a=e.combinations[i],o=a.some(e=>e<0)?`parabolic`:a.some(e=>t.eigens.values[e]<0)?`hyperbolic`:a.some(e=>t.eigens.values[e]===0)?`translation`:`spheric`,s=_.slice(0,r).split(``),c=o===`parabolic`?a.map(e=>s[g(e)]).join(`->`):s.filter((e,t)=>!a.includes(t));return(0,V.jsxs)(`aside`,{className:`${n?`y`:`x`}-rotation`,children:[c,o===`parabolic`?(0,V.jsx)(`sup`,{children:`∞`}):o===`hyperbolic`?(0,V.jsx)(`sup`,{children:`†`}):o===`translation`?(0,V.jsx)(`sup`,{children:`0`}):``]})}),qn=e=>e<4?[(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M12 10a2 2 0 0 0-2 2a2 2 0 0 0 2 2c1.11 0 2-.89 2-2a2 2 0 0 0-2-2`})}),(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M7 2m12 9H5v2h14z`})}),(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M18 18H6V6h12m0-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z`})}),(0,V.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:(0,V.jsx)(`path`,{fill:`currentColor`,d:`M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18c-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18c.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9M12 4.15L6.04 7.5L12 10.85l5.96-3.35L12 4.15M5 15.91l6 3.38v-6.71L5 9.21v6.7m14 0v-6.7l-6 3.37v6.71l6-3.38Z`})})][e]:(0,V.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,children:[(0,V.jsx)(`path`,{fill:`currentColor`,d:`M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18c-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18c.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9`}),(0,V.jsx)(`text`,{x:`12`,y:`13.5`,dominantBaseline:`middle`,textAnchor:`middle`,fontSize:`14`,children:e})]}),Jn=(e,t,n)=>{if(!k.includes(t)){let r=t.split(/_/)[0],i=n.facets[k.indexOf(r)].parts.map(({key:e})=>e);if(e.includes(r))return e.concat(i).filter(e=>![r,t].includes(e));i.every(n=>e.includes(n)||n===t)&&(e=e.concat(r))}return e.concat(t)},Yn=(e,t,n)=>{if(k.includes(t)){let r=n.facets[k.indexOf(t)].parts.map(({key:e})=>e);r.every(t=>e.includes(t))&&(e=e.filter(e=>!r.includes(e)))}else{let n=t.split(/_/)[0];e=e.filter(e=>e!==n)}return e.filter(e=>e!==t)};function Xn({runtime:e,setRuntime:t,showUI:n,updateParams:i}){let a=(0,A.useCallback)(()=>{e.paused&&e.polytope?.size>e.limit&&i({limit:e.limit+e.start}),t(e=>({...e,paused:!e.paused}))},[e.paused,e.polytope,e.limit,e.start,t,i]),o=(0,A.useCallback)(t=>{let n=+t.target.closest(`button`).dataset.rank,r=k[n];i({hidden:e.hidden.includes(r)?Yn(e.hidden,r,e.polytope):Jn(e.hidden,r,e.polytope)})},[e.hidden,e.polytope,i]),s=(0,A.useCallback)(t=>{let n=t.target.closest(`button`).dataset.key;i({hidden:e.hidden.includes(n)?Yn(e.hidden,n,e.polytope):Jn(e.hidden,n,e.polytope)})},[e.hidden,e.polytope,i]),c=(0,A.useCallback)(e=>{i({reciprocation:+e.target.closest(`button`).dataset.key})},[i]);if(!e.polytope)return(0,V.jsx)(`aside`,{className:`shape`});let l=e.polytope.facets.every(e=>e.parts.length<2),u=t=>{if(!isFinite(t))return`∞`;if(t===0)return e.polytope.infinite?`∞`:``;let n=t.toLocaleString();return e.polytope.infinite&&(n+=` (∞)`),n};return n===`empty`?null:(0,V.jsxs)(`aside`,{className:`shape`,children:[e.done?null:(0,V.jsx)(`div`,{className:`buttons`,children:e.paused?(0,V.jsx)(`button`,{className:`iterate button`,onClick:a,title:`Resume enumeration`,children:An}):(0,V.jsx)(`button`,{className:`iterate button`,onClick:a,title:`Pause enumeration`,children:kn})}),(0,V.jsx)(`div`,{className:`shape-info${e.processing?` shape-processing`:``}${[`advanced`,`full`].includes(n)&&!e.polytope.fundamental?` shape-info-expanded`:``}`,children:[...e.polytope.facets].reverse().filter(e=>e).map(t=>(0,V.jsxs)(A.Fragment,{children:[(0,V.jsxs)(`div`,{className:`shape-icon`,style:{gridRow:`span ${t.parts.length}`},children:[qn(t.dimensions),e.polytope.dual&&!e.curve?(0,V.jsx)(`button`,{className:`shape-reciprocation button`,"data-key":e.reciprocation===t.dimensions?-1:t.dimensions,onClick:c,children:e.reciprocation===t.dimensions?hn:gn}):null,t.dimensions<3?(0,V.jsx)(`button`,{title:k[t.dimensions],className:`shape-hidden button`,"data-rank":t.dimensions,onClick:o,children:e.hidden.includes(k[t.dimensions])?Mn:jn}):null]}),(0,V.jsxs)(`div`,{className:`shape-count`,style:{gridRow:`span ${t.parts.length}`},children:[t.processing&&t.processing!==t.count?(0,V.jsxs)(`small`,{children:[u(t.processing),` /\xA0`]}):null,u(t.count)]}),(0,V.jsx)(`div`,{className:t.dimensions>0&&[`advanced`,`full`].includes(n)&&!t.fundamental&&t.parts.length>1?` shape-split`:``,style:{gridRow:`span ${t.parts.length}`}}),[`advanced`,`full`].includes(n)&&!e.polytope.fundamental?t.parts.map(({count:n,coxeter:a,stellation:o,mirrors:c,key:d})=>(0,V.jsxs)(A.Fragment,{children:[(0,V.jsx)(`div`,{className:`shape-count shape-detail-count`,title:d,children:!l&&t.parts.length>1?u(n):null}),(0,V.jsxs)(`div`,{className:`shape-view-diagram ${d.startsWith(`s`)?` shape-snub`:``}`,children:[t.dimensions<3&&t.parts.length>1?(0,V.jsx)(`button`,{className:`shape-hidden button`,"data-key":d,title:d,onClick:s,children:e.hidden.includes(d)||e.hidden.includes(k[t.dimensions])?Mn:jn}):(0,V.jsx)(`div`,{}),a&&t.count?(0,V.jsx)(`button`,{className:`shape-detail-button`,onClick:()=>i({coxeter:a,stellation:o,mirrors:c,dimensions:a.length,matrix:r(a.length)}),children:(0,V.jsx)(me,{coxeter:a,stellation:o,mirrors:c})}):null]})]},d)):null]},`shape-${t.dimensions}`))})]})}function Zn(){return new Promise(e=>{setTimeout(e,100)})}var Qn=(e,t,n,r,i,a,o,s=0)=>{let{gl:l}=e,u={left:0,right:0,top:0,bottom:0};u.left=c(s,r),u.top=c(s,i),u.right=c(s,t-r-a),u.bottom=c(s,n-i-o),B(e,{height:o+u.top+u.bottom,width:a+u.left+u.right,x:r-u.left,y:i-u.top,fullWidth:t,fullHeight:n});let d=new Uint8ClampedArray(a*o*4);return l.bindFramebuffer(l.FRAMEBUFFER,null),l.readPixels(u.left,u.bottom,a,o,l.RGBA,l.UNSIGNED_BYTE,d),new ImageData(d,a,o)},$n=async(e,t,n,r,i,a,o,s=0)=>{let u=l(t/r)*l(n/i),d=0;for(let l=0;l<n;l+=i){let f=c(i,n-l);for(let i=0;i<t;i+=r){let p=c(r,t-i),m=Qn(e,t,n,i,l,p,f,s);if(!m)return;o.putImageData(m,i,n-l-f),a.innerHTML=`${(++d/u*100).toFixed(0)}%`,await Zn()}}};async function er(e,t,n){let r=document.createElement(`div`);r.className=`export-progress`,document.body.appendChild(r);let i=document.createElement(`canvas`);i.width=t,i.height=n;let a=i.getContext(`2d`);try{await $n(e,t,n,1e3,1e3,r,a,100)}finally{document.body.removeChild(r)}return B(e),i.toDataURL(`image/png`)}var tr=()=>{try{return localStorage.getItem(`showUI`)||`simple`}catch(e){return console.error(e),`simple`}};function nr({runtime:e,params:t,rotations:n,setRuntime:i,updateParams:a,updateRotations:o,music:s}){let[c,l]=(0,A.useState)(tr),[u,d]=(0,A.useState)(!1),[f,p]=(0,A.useState)(0),m=(0,A.useCallback)(()=>{d(!1)},[]),h=(0,A.useCallback)(e=>{let{name:t,value:n}=e.target;a({[t]:n})},[a]),g=(0,A.useCallback)((e,t)=>{a({[e]:t})},[a]),_=(0,A.useCallback)(()=>l(e=>{let t={simple:`advanced`,advanced:`full`,full:`empty`,empty:`simple`}[e];try{localStorage.setItem(`showUI`,t)}catch(e){console.error(e)}return t}),[]),v=(0,A.useCallback)((e,t)=>{a(e,!0),p(t),m()},[a,m]),y=(0,A.useCallback)(()=>{let t=r(e.dimensions);t._reset=!0,e.camera.center(),a({matrix:t,centered:!0})},[e.dimensions,e.camera,a]),b=(0,A.useCallback)(()=>{let t=r(e.dimensions);t._reset=!0,e.camera.center(),a({matrix:t,centered:!1})},[e.dimensions,e.camera,a]),x=(0,A.useCallback)(()=>{a(Object.fromEntries(D(3,e.dimensions+1).map(e=>[[`projection${e}`,`orthographic`],[`fov${e}`,90]]).flat()))},[a,e.dimensions]),S=(0,A.useCallback)(()=>{a(Object.fromEntries(D(3,e.dimensions+1).map(t=>[`projection${t}`,le(t,e.dimensions)])))},[a,e.dimensions]),C=(0,A.useCallback)(e=>{o(`shift`,(n.shift+1)%n.maxShift)},[n.maxShift,n.shift,o]),te=(0,A.useCallback)(e=>{o(`camera`,!n.camera)},[n.camera,o]),ne=(0,A.useCallback)(e=>{o(`lock`,!n.lock)},[n.lock,o]),T=(0,A.useCallback)(e=>{o(`auto`,n.auto===`free`?`damp`:`free`)},[n.auto,o]),re=(0,A.useCallback)(()=>{if(!e.polytope||!t.extrarels)return;let n=t=>{let n=In(t);return n.split(``).every(t=>e.polytope.gens.includes(t))?Ln(n):t};a({extrarels:t.extrarels.split(`,`).map(e=>n(e)).join(`, `)})},[t.extrarels,e.polytope,a]),E=(0,A.useMemo)(()=>e.polytope?.rels.map(e=>Ln(e)).join(`, `),[e.polytope?.rels.join(`,`)]),ie=(0,A.useCallback)(async()=>{m();let t=window.prompt(`Select image resolution`,`5000x5000`);if(!t||!t.includes(`x`)){console.error(`Invalid resolution`);return}let[n,r]=t.split(`x`).map(e=>parseInt(e));if(isNaN(n)||isNaN(r)){console.error(`Invalid resolution`);return}let i=await er(e,n,r);if(i){let e=document.createElement(`a`);document.body.appendChild(e),e.style.display=`none`,e.href=i,e.download=`${document.title}-${n}x${r}`,e.click()}},[m,e]),ae=(0,A.useMemo)(()=>({square:D(3,e.dimensions+1).some(e=>t[`projection${e}`]!==`orthographic`),cube:D(3,e.dimensions+1).some(n=>t[`projection${n}`]!==le(n,e.dimensions))}),[t.projection3,t.projection4,t.projection5,t.projection6,t.projection7,t.projection8,t.projection9,e.dimensions]);return(0,A.useEffect)(()=>{let e=e=>{if(e.target.tagName!==`INPUT`){if(e.key===`ArrowLeft`&&e.ctrlKey&&f>0){let e=f-1;for(;Q[e].type;){if(e<2)return;e--}v(Q[e].params,e)}else if(e.key===`ArrowRight`&&e.ctrlKey&&f<Q.length-1){let e=f+1;for(;Q[e].type;){if(e>Q.length-2)return;e++}v(Q[e].params,e)}}};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[v,f]),(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Gn,{open:u,onPreset:v,onExportImage:ie,closePresets:m}),(0,V.jsxs)(`main`,{className:e.error?`error ui`:`ui`,title:e.error,children:[(0,V.jsxs)(`div`,{className:`ui-row ui-row-top`,children:[c===`empty`&&(0,V.jsx)(`div`,{className:`coxeter-diagram-top`,children:(0,V.jsx)(me,{coxeter:t.coxeter,mirrors:t.mirrors,stellation:t.stellation})}),[`simple`,`advanced`,`full`].includes(c)?(0,V.jsxs)(`aside`,{className:`controls`,children:[n.maxShift>1?(0,V.jsxs)(`button`,{className:`rotation-button button`,onClick:C,title:`Rotation Mode`,children:[(0,V.jsx)(`div`,{className:`rotation`,style:{transform:`rotate(${n.shift/n.maxShift*360}deg)`},children:yn}),(0,V.jsx)(`sup`,{children:n.shift+1}),(0,V.jsx)(Kn,{rotations:n,space:e.space,axis:0}),(0,V.jsx)(Kn,{rotations:n,space:e.space,axis:1})]}):null,(0,V.jsxs)(`div`,{className:`subcontrols`,children:[(0,V.jsx)(`button`,{className:`button`,onClick:ne,children:n.lock?xn:Sn}),(0,V.jsx)(`button`,{className:`button anim-view`,onClick:T,title:`Animate rotations`,children:n.auto===`free`?_n:n.auto===`damp`?vn:`?`}),(0,V.jsx)(`button`,{className:`button`,onClick:y,title:`Center View`,children:gn}),(0,V.jsx)(`button`,{className:`button`,onClick:b,title:`Coxeter View`,children:hn}),[`advanced`,`full`].includes(c)?(0,V.jsxs)(V.Fragment,{children:[ae.square&&(0,V.jsx)(`button`,{className:`button`,onClick:x,title:`Orthographic`,children:wn}),ae.cube&&(0,V.jsx)(`button`,{className:`button`,onClick:S,title:`Stereographic`,children:Cn})]}):null,(0,V.jsx)(`button`,{className:`button`,onClick:te,title:`Rotate camera`,children:n.camera?Nn:Pn}),(0,V.jsx)(`button`,{className:`button music-button${s.phase===`active`?` active`:``}`,onClick:s.toggle,disabled:s.phase===`starting`,title:s.phase===`active`?`Music-reactive mode (${s.source===`system`?`system audio`:`microphone`}) — click to stop`:s.phase===`starting`?`Starting audio capture…`:s.phase===`error`?`Music-reactive mode failed: ${s.error}`:`Music-reactive mode — drive the polytope with live audio`,children:Fn})]})]}):null,[`simple`,`advanced`,`full`].includes(c)&&(0,V.jsx)(be,{dimensions:t.dimensions,coxeter:t.coxeter,mirrors:t.mirrors,stellation:t.stellation,extended:t.extended,space:e.space,onChange:g,preview:!0})]}),(0,V.jsxs)(`div`,{className:`ui-row ui-row-middle`,children:[(0,V.jsx)(Xn,{runtime:e,setRuntime:i,showUI:c,updateParams:a}),[`advanced`,`full`].includes(c)&&(0,V.jsxs)(`aside`,{className:`view`,children:[(0,V.jsx)(O,{name:`msaaSamples`,label:`MSAA`,min:0,step:1,max:ye.msaaSamples,value:t.msaaSamples,toggler:t.msaa,togglerName:`msaa`,onChange:g}),(0,V.jsx)(`div`,{className:`projection`,children:(0,V.jsxs)(`label`,{className:`number-label`,children:[(0,V.jsx)(`span`,{className:`number-label`,children:`Detail`}),(0,V.jsxs)(`label`,{className:`boolean-label`,children:[(0,V.jsx)(Vn,{name:`adaptative`,value:t.adaptative,onChange:g}),`Auto`]}),(0,V.jsx)(`select`,{name:`detail`,value:e.detail,onChange:e=>i(t=>({...t,detail:e.target.value})),children:_e.map(e=>(0,V.jsx)(`option`,{value:e,children:e.replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]})}),c===`full`&&(0,V.jsx)(O,{name:`subsampling`,label:`subsampling`,min:.1,step:.1,value:t.subsampling,onChange:g}),t.dimensions>=3?D(3,t.dimensions+1).map(n=>(0,V.jsxs)(`div`,{className:`projection`,children:[c===`full`&&(0,V.jsx)(O,{label:`${n}D FOV`,name:`fov${n}`,step:1,value:t[`fov${n}`],onChange:g}),(0,V.jsxs)(`label`,{className:`number`,children:[(0,V.jsxs)(`span`,{className:`number-label`,children:[n,`D Projection`]}),(0,V.jsx)(`select`,{name:`projection${n}`,value:t[`projection${n}`],onChange:h,children:[...ee.filter((t,r)=>n===3&&e.dimensions===3&&e.space?.curvature<0||r<9)].map(e=>(0,V.jsx)(`option`,{value:e,children:e.replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]})]},n)):null,c===`full`&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`label`,{className:`boolean-label`,children:[`CrossSection`,(0,V.jsx)(Vn,{name:`crosssection`,value:t.crosssection,onChange:g})]}),t.crosssection?D(t.dimensions+1).map(e=>(0,V.jsx)(`div`,{className:`plane`,children:(0,V.jsx)(O,{name:`section[${e}]`,label:e===t.dimensions?`d`:`xyzwvutsrqponmlkjihgfedcba`[e],min:-1/0,step:.1,value:t.section[e],onChange:(n,r)=>g(`section`,t.section.map((t,n)=>e===n?r:t))})},e)):null]})]})]}),(0,V.jsxs)(`div`,{className:`ui-row ui-row-bottom`,children:[[`simple`,`advanced`,`full`].includes(c)?(0,V.jsx)(`button`,{className:`preset-button button`,onClick:()=>d(e=>!e),title:`Presets`,children:bn}):null,[`advanced`,`full`].includes(c)&&(0,V.jsxs)(`aside`,{className:`parameters`,children:[(c===`full`||c===`advanced`&&t.extrarels)&&e.polytope?.gens.length?(0,V.jsxs)(`div`,{className:`rels`,children:[(0,V.jsxs)(`label`,{className:`number-label`,children:[(0,V.jsxs)(`span`,{children:[e.polytope.gens.split(``).map(t=>(0,V.jsxs)(`span`,{className:`generator`,children:[t,(0,V.jsx)(`sub`,{children:e.polytope.transforms[t]})]},t)).reduce((e,t)=>[e,`, `,t]),` `,`/ `,e.polytope.subgens.split(``).join(`, `),` |`,` `]}),(0,V.jsx)(`div`,{"data-autosize":t.extrarels||e.polytope.extrarels,children:(0,V.jsx)(`input`,{name:`extrarels`,size:4,title:E,placeholder:e.polytope.extrarels,value:t.extrarels,onChange:h})})]}),t.extrarels&&(0,V.jsx)(`button`,{className:`button clean-rels-button`,onClick:re,title:`Clean`,children:`^n`})]}):null,(0,V.jsxs)(`label`,{className:`boolean-label`,children:[`Normalize`,(0,V.jsx)(Vn,{name:`curve`,value:t.curve,onChange:g})]}),!e.hidden.includes(`vertex`)&&(0,V.jsx)(O,{name:`sizeVertex`,label:`Vertices`,min:0,step:1,value:t.sizeVertex,onChange:g}),!e.hidden.includes(`edge`)&&(0,V.jsx)(O,{name:`sizeEdge`,label:`Edges`,min:0,step:1,value:t.sizeEdge,onChange:g}),(0,V.jsxs)(`label`,{className:`select-label`,children:[`Ambiance`,(0,V.jsx)(`select`,{name:`ambiance`,value:t.ambiance,onChange:h,children:(c===`full`?Object.keys(F):Object.entries(F).filter(([e,{extended:n}])=>!n||e===t.ambiance).map(([e])=>e)).map(e=>(0,V.jsx)(`option`,{value:e,children:e.replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]}),c===`full`&&F[t.ambiance]?.envmap&&(0,V.jsxs)(`label`,{className:`select-label`,children:[`Envmap`,(0,V.jsx)(`select`,{name:`envmap`,value:t.envmap,onChange:h,children:w.map(e=>(0,V.jsx)(`option`,{value:e,children:(e||`default`).replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]}),c===`full`&&F[t.ambiance]?.skybox&&(0,V.jsxs)(`label`,{className:`select-label`,children:[`Skybox`,(0,V.jsx)(`select`,{name:`skybox`,value:t.skybox,onChange:h,children:w.map(e=>(0,V.jsx)(`option`,{value:e,children:(e||`default`).replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]}),c===`full`&&F[t.ambiance]?.texture&&(0,V.jsxs)(`label`,{className:`select-label`,children:[`Texture`,(0,V.jsx)(`select`,{name:`texture`,value:t.texture,onChange:h,children:oe.map(e=>(0,V.jsx)(`option`,{value:e,children:(e||`default`).replace(/_/g,` `).replace(/./,e=>e.toUpperCase())},e))})]}),window.location.search.includes(`debug`)&&c===`full`&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(O,{name:`start`,label:`Start`,min:0,step:1,value:t.start,onChange:g}),(0,V.jsx)(O,{name:`limit`,label:`Limit`,min:0,step:1,value:t.limit,onChange:g}),(0,V.jsx)(O,{name:`batch`,label:`Batch`,min:0,step:1,value:t.batch,onChange:g})]})]}),c===`empty`?(0,V.jsx)(`div`,{className:`spacer`}):null,(0,V.jsx)(`button`,{className:`space-button button${e.processing?` processing`:``}${c===`empty`?` empty`:``}`,onClick:_,children:(0,V.jsx)(H,{...e.space||{},dimensions:e.dimensions})})]})]})]})}var rr=class{constructor(){this._listeners=new Map}on(e,t){let n=this._listeners.get(e);return n||(n=new Set,this._listeners.set(e,n)),n.add(t),this}off(e,t){let n=this._listeners.get(e);return n&&n.delete(t),this}once(e,t){let n=r=>{this.off(e,n),t(r)};return this.on(e,n)}emit(e,t){let n=this._listeners.get(e);if(n)for(let e of n)e(t);return this}removeAllListeners(e){return e?this._listeners.delete(e):this._listeners.clear(),this}},ir=class{constructor({fftSize:e=2048,volume:t=.8}={}){this.fftSize=e,this.volume=t,this.ctx=null,this.gain=null,this.mute=null,this.analyser=null,this.analyserFast=null,this.freqData=null,this.freqDataFast=null,this.timeData=null,this.splitter=null,this.analyserL=null,this.analyserR=null,this.timeDataL=null,this.timeDataR=null}ensureContext(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.gain=this.ctx.createGain(),this.gain.gain.value=this.volume,this.mute=this.ctx.createGain(),this.mute.gain.value=0,this.mute.connect(this.ctx.destination),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=this.fftSize,this.analyser.smoothingTimeConstant=.78,this.analyser.minDecibels=-100,this.analyser.maxDecibels=0,this.analyser.connect(this.mute),this.analyserFast=this.ctx.createAnalyser(),this.analyserFast.fftSize=this.fftSize,this.analyserFast.smoothingTimeConstant=.25,this.analyserFast.connect(this.mute),this.gain.connect(this.ctx.destination),this.gain.connect(this.analyser),this.gain.connect(this.analyserFast),this.freqData=new Uint8Array(this.analyser.frequencyBinCount),this.freqDataFast=new Uint8Array(this.analyserFast.frequencyBinCount),this.timeData=new Uint8Array(this.fftSize),this.splitter=this.ctx.createChannelSplitter(2),this.gain.connect(this.splitter),this.analyserL=this.ctx.createAnalyser(),this.analyserL.fftSize=this.fftSize,this.analyserR=this.ctx.createAnalyser(),this.analyserR.fftSize=this.fftSize,this.splitter.connect(this.analyserL,0),this.splitter.connect(this.analyserR,1),this.analyserL.connect(this.mute),this.analyserR.connect(this.mute),this.timeDataL=new Uint8Array(this.fftSize),this.timeDataR=new Uint8Array(this.fftSize)),this.ctx.state===`suspended`&&this.ctx.resume()}setVolume(e){this.volume=e,this.gain&&this.gain.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}get sampleRate(){return this.ctx?this.ctx.sampleRate:48e3}get binCount(){return this.fftSize/2}},ar=1/14,or=1/8,sr=1/6,cr=1.4,lr=class{constructor(e){this.fftSize=e,this.spectrum=new Uint8Array(e/2),this.rawRender=new Uint8Array(e/2),this.rawSpectrum=new Uint8Array(e/2),this.prevSpectrum=new Uint8Array(e/2),this.fluxWeights=null,this.spectrumFade=0,this.sub=0,this.bass=0,this.mid=0,this.treble=0,this.level=0}computeFluxWeights(e){let t=this.fftSize/2,n=Math.min(16e3,e*.45)/30;this.fluxWeights=new Float32Array(t);for(let e=0;e<t;e++){let r=30*n**+((e+.5)/t);this.fluxWeights[e]=1/(1+(r/550)**2)}}bandAvg(e,t,n,r){let i=Math.max(1,Math.floor(t/r)),a=Math.min(e.length-1,Math.ceil(n/r)),o=0;for(let t=i;t<=a;t++)o+=e[t];return o/((a-i+1)*255)}resampleLog(e,t,n){let r=t.length,i=n/this.fftSize,a=Math.min(16e3,n*.45)/30,o=e.length;for(let n=0;n<r;n++){let s=30*a**+(n/r),c=30*a**+((n+1)/r),l=Math.max(0,Math.min(o-1,Math.floor(s/i))),u=Math.max(l+1,Math.min(o,Math.ceil(c/i))),d=0;for(let t=l;t<u;t++)d+=e[t];t[n]=d/(u-l)}}process({freqData:e,timeData:t,freqDataFast:n,sampleRate:r,dt:i}){let a=r/this.fftSize,o=this.bandAvg(e,20,60,a),s=this.bandAvg(e,20,250,a),c=this.bandAvg(e,250,2e3,a),l=this.bandAvg(e,2e3,1e4,a),u=0;for(let e=0;e<t.length;e++){let n=(t[e]-128)/128;u+=n*n}let d=Math.min(1,Math.sqrt(u/t.length)*cr),f=1-Math.exp(-i/ar);this.sub+=(o-this.sub)*f,this.bass+=(s-this.bass)*f,this.mid+=(c-this.mid)*f,this.treble+=(l-this.treble)*f,this.level+=(d-this.level)*(1-Math.exp(-i/or)),this.spectrumFade+=(1-this.spectrumFade)*(1-Math.exp(-i/sr)),this.resampleLog(e,this.rawRender,r);for(let e=0;e<this.spectrum.length;e++)this.spectrum[e]=this.rawRender[e]*this.spectrumFade;this.resampleLog(n,this.rawSpectrum,r);let p=0;for(let e=0;e<this.rawSpectrum.length;e++){let t=this.rawSpectrum[e]-this.prevSpectrum[e];t>0&&(p+=this.fluxWeights[e]*t)}return p/=this.rawSpectrum.length*255,this.prevSpectrum.set(this.rawSpectrum),{spectrum:this.spectrum,sub:this.sub,bass:this.bass,mid:this.mid,treble:this.treble,level:this.level,flux:p}}decayIdle(e){let t=Math.exp(-e*3);this.sub*=t,this.bass*=t,this.mid*=t,this.treble*=t,this.level*=t,this.spectrumFade*=Math.exp(-e*2);for(let e=0;e<this.spectrum.length;e++)this.spectrum[e]*=this.spectrumFade;this.prevSpectrum.fill(0)}reset(){this.spectrumFade=0,this.sub=this.bass=this.mid=this.treble=this.level=0,this.prevSpectrum.fill(0),this.spectrum.fill(0)}},ur=.3,dr=.75,fr=.015,pr=Math.round(.45/fr),mr=.35,hr=.1,gr=.05,_r=.3,vr=90,yr=24,br=64,xr=class{constructor(e=2.2){this.sensitivityK=e,this.beatStrength=0,this.beatAge=10,this.beatCount=0,this.lastBeatAt=-10,this.fluxHist=[],this.onsetTimes=[],this.beatTimes=[],this.ioiHist=new Float32Array(pr),this._ioiSmooth=new Float32Array(pr),this._foldedIOIs=[],this.tempo=null,this.tempoConf=0,this.gridNext=null}setSensitivity(e){this.sensitivityK=e}process({flux:e,level:t,now:n,dt:r}){let i=!1,a=0,o=!1;if(this.fluxHist.push(e),this.fluxHist.length>vr&&this.fluxHist.shift(),this.sensitivityK!==null&&n-this.lastBeatAt>_r){let t=this.fluxHist.length,r=Array.from(this.fluxHist).sort((e,t)=>e-t)[t>>1],o=1.4826*Array.from(this.fluxHist,e=>Math.abs(e-r)).sort((e,t)=>e-t)[t>>1]+.002,s=r+this.sensitivityK*o+.003;if(t>=20&&e>s&&e>.01){this.lastBeatAt=n;let t=Math.max(0,(e-s)/(s+.01));if(this.beatStrength=Math.min(1,.3+.7*t),this.beatAge=0,this.beatCount++,this.beatTimes.push(n),this.beatTimes.length>br&&this.beatTimes.shift(),this.onsetTimes.push(n),this.onsetTimes.length>yr&&this.onsetTimes.shift(),this.updateTempo(),this.gridNext!==null){let e=Math.round((n-this.gridNext)/this.tempo),t=this.gridNext+e*this.tempo;Math.abs(n-t)<hr&&(this.gridNext=t+this.tempo)}i=!0,a=this.beatStrength}}return this.gridNext!==null&&this.tempoConf>=mr&&t>.04&&(n-this.gridNext>2*this.tempo?this.gridNext=n+this.tempo:n>=this.gridNext&&(n-this.lastBeatAt>_r&&(this.lastBeatAt=this.gridNext,this.beatStrength=.25+.35*this.tempoConf,this.beatAge=0,this.beatCount++,this.beatTimes.push(this.gridNext),this.beatTimes.length>br&&this.beatTimes.shift(),i=!0,a=this.beatStrength,o=!0),this.gridNext+=this.tempo)),this.gridNext!==null&&this.onsetTimes.length&&n-this.onsetTimes[this.onsetTimes.length-1]>4&&(this.gridNext=null,this.tempoConf=0),{beatFired:i,strength:a,ghost:o}}phase(e){if(this.gridNext===null||this.tempo===null)return null;let t=1-(this.gridNext-e)/this.tempo;return t<0?0:t>1?1:t}updateTempo(){let e=this.onsetTimes;if(this.tempoConf=0,e.length<6){this.gridNext=null;return}let t=this.ioiHist;t.fill(0);let n=this._foldedIOIs;n.length=0;let r=0;for(let i=1;i<e.length;i++){let a=e[i]-e[i-1];for(;a>dr;)a/=2;for(;a<ur;)a*=2;let o=Math.floor((a-ur)/fr);o>=0&&o<pr&&(t[o]++,r++,n.push(a))}if(r<5){this.gridNext=null;return}let i=this._ioiSmooth,a=0,o=-1;for(let e=0;e<pr;e++){let n=e=>e<0||e>=pr?0:t[e];i[e]=n(e-2)+2*n(e-1)+3*n(e)+2*n(e+1)+n(e+2),i[e]>o&&(o=i[e],a=e)}if(this.tempoConf=o/(3*r),this.tempoConf<mr){this.gridNext=null;return}let s=ur+(a+.5)*fr,c=0,l=0;for(let e of n)Math.abs(e-s)<=gr&&(c+=e,l++);let u=l>=3?c/l:s,d=this.tempo===null||Math.abs(u-this.tempo)/this.tempo>.12;d&&(this.tempo=u),(d||this.gridNext===null)&&(this.gridNext=e[e.length-1]+this.tempo)}decayIdle(e){this.beatStrength*=Math.exp(-e*4),this.fluxHist.length=0}resetGrid(){this.onsetTimes.length=0,this.beatTimes.length=0,this.ioiHist.fill(0),this.tempo=null,this.tempoConf=0,this.gridNext=null,this.fluxHist.length=0}reset(){this.resetGrid(),this.beatStrength=0,this.beatAge=10,this.beatCount=0,this.lastBeatAt=-10}},Sr=1.5,Cr=12,wr=8,Tr=.02,Er=.045,Dr=-.06,Or=.07,kr=4,Ar=3,jr=.9,Mr=.4,Nr=.7,Pr=.45,Fr=.15,Ir=-.002,Lr=.5,Rr=3.5,zr=.3,Br=.7,Vr=class{constructor(){this.eShort=0,this.eSlow=0,this.prevGap=0,this.gapRate=0,this.gapRateSlow=0,this.sectionTime=0,this.dropEnv=0,this.dropHold=0,this.buildTension=0,this.calm=0,this.lastDropAt=-10,this.section=`groove`}process({level:e,now:t,dt:n}){this.sectionTime+=n,this.eShort+=(e-this.eShort)*(1-Math.exp(-n/Sr)),this.eSlow+=(e-this.eSlow)*(1-Math.exp(-n/Cr));let r=this.eShort-this.eSlow,i=n>0?(r-this.prevGap)/n:0;this.gapRate+=(i-this.gapRate)*(1-Math.exp(-n/Lr)),this.gapRateSlow+=(i-this.gapRateSlow)*(1-Math.exp(-n/Rr)),this.prevGap=r,this.dropEnv*=Math.exp(-n/jr),this.dropHold>0&&(this.dropHold-=n);let a=!1,o=this.section;if(this.sectionTime>wr){if(this.eShort>Or&&this.gapRate>Tr&&t-this.lastDropAt>kr&&(this.lastDropAt=t,this.dropEnv=1,this.dropHold=Ar,this.buildTension=0,this.calm=0,a=!0),this.dropHold>0)this.section=`drop`;else if(r<Dr)this.section=`breakdown`,this.calm=Math.min(1,this.calm+n*zr),this.buildTension=Math.max(0,this.buildTension-n*Nr);else if(this.eShort>Or){let e=t-this.lastDropAt>kr,i=r>Er&&this.gapRateSlow>Ir&&e;this.buildTension=i?Math.min(1,this.buildTension+n*Mr):Math.max(0,this.buildTension-n*Nr),this.buildTension>(this.section===`build`?Fr:Pr)?(this.section=`build`,this.calm=Math.max(0,this.calm-n*Br)):(this.section=`groove`,this.calm=Math.max(0,this.calm-n*Br))}else this.section=`groove`,this.buildTension=Math.max(0,this.buildTension-n*Nr),this.calm=Math.max(0,this.calm-n*Br)}else this.section=`groove`;return{sectionChanged:this.section!==o,from:o,to:this.section,dropFired:a,gap:r}}reset(){this.eShort=0,this.eSlow=0,this.prevGap=0,this.gapRate=0,this.gapRateSlow=0,this.sectionTime=0,this.dropEnv=0,this.dropHold=0,this.buildTension=0,this.calm=0,this.lastDropAt=-10,this.section=`groove`}},Hr=.3,Ur=.5,Wr=.4,Gr=.4,Kr=.4,qr=.3,Jr=1.2,Yr=2.8,Xr=25,Zr=8,Qr=.6,$r=30,ei=.02,ti=class{constructor(){this.brightness=0,this.dynamics=0,this.activity=0,this.tonality=0,this.rolloff=0,this.percussiveness=0,this._mag=null,this._magLut=null,this._lutMin=null,this._lutMax=null}process({freqData:e,timeData:t,flux:n,sampleRate:r,fftSize:i,minDecibels:a,maxDecibels:o,dt:s}){let c=r/i,l=0,u=0;for(let t=1;t<e.length;t++){let n=e[t];n>0&&(l+=t*c*n,u+=n)}let d=0;if(u>0){let e=Math.min(16e3,r*.45),t=Math.max(30,Math.min(e,l/u));d=Math.log(t/30)/Math.log(e/30)}this.brightness+=(d-this.brightness)*(1-Math.exp(-s/Hr));let f=0,p=0;for(let e=0;e<t.length;e++){let n=Math.abs((t[e]-128)/128);n>f&&(f=n),p+=n*n}let m=Math.sqrt(p/t.length),h=m>1e-4?f/m:0,g=Math.max(0,Math.min(1,(h-Jr)/Yr));this.dynamics+=(g-this.dynamics)*(1-Math.exp(-s/Ur));let _=Math.max(0,Math.min(1,n*Xr));if(this.activity+=(_-this.activity)*(1-Math.exp(-s/Wr)),this._lutMin!==a||this._lutMax!==o){this._lutMin=a,this._lutMax=o,this._magLut=new Float32Array(256);let e=(o-a)/255;for(let t=0;t<256;t++)this._magLut[t]=10**((a+t*e)/20)}let v=this._magLut,y=this._mag&&this._mag.length===e.length?this._mag:this._mag=new Float32Array(e.length),b=m<=1e-4,x=0,S=0;for(let t=1;t<e.length;t++){let n=v[e[t]];y[t]=n,x+=n,n>S&&(S=n)}let C=0,ee=0,w=0,te=S*ei;for(let t=1;t<e.length;t++){let e=y[t];e>te&&(C+=Math.log(e),ee+=e,w++)}let ne=0;if(!b&&w>1&&ee>0){let e=Math.exp(C/w)/(ee/w);ne=Math.max(0,Math.min(1,1-e))}this.tonality+=(ne-this.tonality)*(1-Math.exp(-s/Gr));let T=0;if(!b&&x>0){let t=.85*x,n=0,i=$r;for(let r=1;r<e.length;r++)if(n+=y[r],n>=t){i=r*c;break}let a=Math.min(16e3,r*.45);i=Math.max($r,Math.min(a,i)),T=Math.log(i/$r)/Math.log(a/$r)}this.rolloff+=(T-this.rolloff)*(1-Math.exp(-s/Kr));let re=0,E=Math.floor(t.length/Zr);if(E>0){let e=0,n=0;for(let r=0;r<Zr;r++){let i=0,a=r*E;for(let e=a;e<a+E;e++){let n=(t[e]-128)/128;i+=n*n}let o=Math.sqrt(i/E);e+=o,n+=o*o}let r=e/Zr;if(r>1e-4){let e=Math.max(0,n/Zr-r*r),t=Math.sqrt(e)/r;re=Math.min(1,t/Qr)}}this.percussiveness+=(re-this.percussiveness)*(1-Math.exp(-s/qr))}decayIdle(e){let t=Math.exp(-e*3);this.brightness*=t,this.dynamics*=t,this.activity*=t,this.tonality*=t,this.rolloff*=t,this.percussiveness*=t}reset(){this.brightness=0,this.dynamics=0,this.activity=0,this.tonality=0,this.rolloff=0,this.percussiveness=0}},ni=.4,ri=.25,ii=.08,ai=2.5,oi=1e-9,si=class{constructor(){this.width=0,this.panorama=.5,this.levelL=0,this.levelR=0}process({timeDataL:e,timeDataR:t,dt:n}){let r=e.length,i=0,a=0;for(let n=0;n<r;n++)i+=e[n],a+=t[n];let o=i/r,s=a/r,c=0,l=0,u=0;for(let n=0;n<r;n++){let r=(e[n]-o)/128,i=(t[n]-s)/128;c+=r*r,l+=i*i,u+=r*i}c/=r,l/=r,u/=r;let d=1-u/(Math.sqrt(c*l)+oi);d<0?d=0:d>1&&(d=1);let f=.5+.5*((l-c)/(l+c+oi));f<0?f=0:f>1&&(f=1),this.width+=(d-this.width)*(1-Math.exp(-n/ni)),this.panorama+=(f-this.panorama)*(1-Math.exp(-n/ri));let p=Math.min(1,Math.sqrt(c)*ai),m=Math.min(1,Math.sqrt(l)*ai),h=1-Math.exp(-n/ii);this.levelL+=(p-this.levelL)*h,this.levelR+=(m-this.levelR)*h}decayIdle(e){let t=Math.exp(-e*3);this.width*=t,this.panorama=.5+(this.panorama-.5)*t,this.levelL*=t,this.levelR*=t}reset(){this.width=0,this.panorama=.5,this.levelL=0,this.levelR=0}},ci=class{constructor(e,{onEnded:t}={}){this.graph=e,this.onEnded=t,this.buffer=null,this.source=null,this.playing=!1,this.loop=!1,this.offset=0,this.startedAt=0}async loadArrayBuffer(e){this.graph.ensureContext();let t=await this.graph.ctx.decodeAudioData(e);this.stopSource(),this.buffer=t,this.offset=0,this.play()}async loadUrl(e){this.graph.ensureContext();let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status}`);return this.loadArrayBuffer(await t.arrayBuffer())}play(){if(!this.buffer)return;this.graph.ensureContext(),this.stopSource();let e=this.graph.ctx,t=e.createBufferSource();t.buffer=this.buffer,t.loop=this.loop,t.connect(this.graph.gain),t.onended=()=>{this.source===t&&!this.loop&&(this.playing=!1,this.offset=0,this.source=null,this.onEnded&&this.onEnded())};let n=Math.min(this.offset,this.buffer.duration);t.start(0,n),this.source=t,this.startedAt=e.currentTime-n,this.playing=!0}pause(){this.playing&&=(this.offset=this.currentTime,this.stopSource(),!1)}stopSource(){if(this.source){this.source.onended=null;try{this.source.stop()}catch{}this.source.disconnect(),this.source=null}}toggle(){this.playing?this.pause():this.play()}seek(e){this.buffer&&(e=Math.max(0,Math.min(e,this.buffer.duration-.01)),this.playing?(this.offset=e,this.play()):this.offset=e)}setLoop(e){this.loop=e,this.source&&(this.source.loop=e)}get currentTime(){let e=this.graph.ctx;return e?this.playing?e.currentTime-this.startedAt:this.offset:0}get duration(){return this.buffer?this.buffer.duration:0}},li={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},ui=class{constructor(e){this.graph=e,this.systemActive=!1,this.systemStream=null,this.systemSource=null,this.micActive=!1,this.micStream=null,this.micSource=null}async findSystemDevice(){let e=e=>e.find(e=>e.kind===`audioinput`&&/loopback/i.test(e.label)),t=await navigator.mediaDevices.enumerateDevices(),n=e(t);if(!n&&t.some(e=>e.kind===`audioinput`&&e.label===``)){try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(e=>e.stop())}catch{return null}t=await navigator.mediaDevices.enumerateDevices(),n=e(t)}return n||null}async startSystemAudio(e){this.graph.ensureContext();let t=await navigator.mediaDevices.getUserMedia({audio:{...e?{deviceId:{exact:e}}:{},...li}});return this.systemStream=t,this.systemSource=this.graph.ctx.createMediaStreamSource(t),this.systemSource.connect(this.graph.analyser),this.systemSource.connect(this.graph.analyserFast),this.systemActive=!0,t}stopSystemAudio(){this.systemSource&&=(this.systemSource.disconnect(),null),this.systemStream&&=(this.systemStream.getTracks().forEach(e=>e.stop()),null),this.systemActive=!1}async startMic(){this.graph.ensureContext();let e=await navigator.mediaDevices.getUserMedia({audio:{...li}});return this.micStream=e,this.micSource=this.graph.ctx.createMediaStreamSource(e),this.micSource.connect(this.graph.analyser),this.micSource.connect(this.graph.analyserFast),this.micActive=!0,e}stopMic(){this.micSource&&=(this.micSource.disconnect(),null),this.micStream&&=(this.micStream.getTracks().forEach(e=>e.stop()),null),this.micActive=!1}};function di(e){return{spectrum:e.spectrum,sub:e.sub,bass:e.bass,mid:e.mid,treble:e.treble,level:e.level,brightness:e.brightness,dynamics:e.dynamics,activity:e.activity,tonality:e.tonality,rolloff:e.rolloff,percussiveness:e.percussiveness,stereoWidth:e.stereoWidth,panorama:e.panorama,levelL:e.levelL,levelR:e.levelR,beatStrength:e.beatStrength,beatAge:e.beatAge,tempo:e.tempo,bpm:e.tempo!==null&&e.tempo!==void 0?60/e.tempo:null,tempoConf:e.tempoConf,beatPhase:e.beatPhase,section:e.section,dropEnv:e.dropEnv,buildTension:e.buildTension,calm:e.calm}}function fi(e){return di({spectrum:e,sub:0,bass:0,mid:0,treble:0,level:0,brightness:0,dynamics:0,activity:0,tonality:0,rolloff:0,percussiveness:0,stereoWidth:0,panorama:.5,levelL:0,levelR:0,beatStrength:0,beatAge:10,tempo:null,tempoConf:0,beatPhase:null,section:`groove`,dropEnv:0,buildTension:0,calm:0})}var pi={off:null,lo:3,med:2.2,hi:1.4},mi=class extends rr{constructor(e={}){super();let{sensitivity:t=`med`,volume:n=.8,loop:r=!1,fftSize:i=2048}=e;this.graph=new ir({fftSize:i,volume:n}),this.playback=new ci(this.graph,{onEnded:()=>this._onEnded()}),this.capture=new ui(this.graph),this.spectrum=new lr(i),this.rhythm=new xr(this._resolveSens(t)),this.sections=new Vr,this.atmosphere=new ti,this.stereo=new si,this.playback.loop=r,this._externalNodes=[],this._lastPerf=0,this._clockStarted=!1,this._weightsReady=!1}_resolveSens(e){return typeof e==`number`?e:pi[e]??pi.med}get context(){return this.graph.ctx}get gainNode(){return this.graph.gain}get fftSize(){return this.graph.fftSize}_ensureWeights(){!this._weightsReady&&this.graph.ctx&&(this.spectrum.computeFluxWeights(this.graph.sampleRate),this._weightsReady=!0)}_onEnded(){this.resetAnalysis(),this.emit(`ended`,{time:this.graph.ctx?this.graph.ctx.currentTime:0})}async loadArrayBuffer(e){await this.playback.loadArrayBuffer(e),this.resetAnalysis()}async loadUrl(e){await this.playback.loadUrl(e),this.resetAnalysis()}async startMic(){return this.capture.startMic()}stopMic(){this.capture.stopMic()}async findSystemDevice(){return this.capture.findSystemDevice()}async startSystemAudio(e){return this.capture.startSystemAudio(e)}stopSystemAudio(){this.capture.stopSystemAudio()}connect(e){this.graph.ensureContext(),e.connect(this.graph.analyser),e.connect(this.graph.analyserFast),this._externalNodes.push(e)}disconnect(e){let t=this._externalNodes.indexOf(e);t>=0&&this._externalNodes.splice(t,1),e.disconnect()}play(){this.playback.play()}pause(){this.playback.pause()}toggle(){this.playback.toggle()}seek(e){this.playback.seek(e),this.resetAnalysis()}setVolume(e){this.graph.setVolume(e)}setLoop(e){this.playback.setLoop(e)}setSensitivity(e){this.rhythm.setSensitivity(typeof e==`number`||e===null?e:this._resolveSens(e))}get playing(){return this.playback.playing}get loop(){return this.playback.loop}get volume(){return this.graph.volume}get buffer(){return this.playback.buffer}get currentTime(){return this.playback.currentTime}get duration(){return this.playback.duration}get systemActive(){return this.capture.systemActive}get micActive(){return this.capture.micActive}get tempo(){return this.rhythm.tempo}get bpm(){return this.rhythm.tempo===null?null:60/this.rhythm.tempo}get tempoConf(){return this.rhythm.tempoConf}get beatPhase(){return this.rhythm.phase(this._now())}get beatStrength(){return this.rhythm.beatStrength}get beatAge(){return this.rhythm.beatAge}get sensitivityK(){return this.rhythm.sensitivityK}get section(){return this.sections.section}get dropEnv(){return this.sections.dropEnv}get buildTension(){return this.sections.buildTension}get calm(){return this.sections.calm}get eShort(){return this.sections.eShort}get eSlow(){return this.sections.eSlow}get gap(){return this.sections.eShort-this.sections.eSlow}get gapRate(){return this.sections.gapRate}get gapRateSlow(){return this.sections.gapRateSlow}get level(){return this.spectrum.level}get sub(){return this.spectrum.sub}get bass(){return this.spectrum.bass}get mid(){return this.spectrum.mid}get treble(){return this.spectrum.treble}get stereoWidth(){return this.stereo.width}get panorama(){return this.stereo.panorama}get levelL(){return this.stereo.levelL}get levelR(){return this.stereo.levelR}_now(){return this.graph.ctx?this.graph.ctx.currentTime:0}resetAnalysis(){this.rhythm.resetGrid(),this.sections.reset()}reset(){this.resetAnalysis(),this.rhythm.reset(),this.spectrum.reset(),this.atmosphere.reset(),this.stereo.reset()}update(e){let t=this.graph.ctx;if(!t)return fi(this.spectrum.spectrum);let n=t.currentTime,r=performance.now()/1e3,i;this._clockStarted?(i=r-this._lastPerf,this._lastPerf=r):(this._clockStarted=!0,this._lastPerf=r,i=0),i>0||(i=0),i>.1&&(i=.1);let a=this.playback.playing||this.capture.systemActive||this.capture.micActive||this._externalNodes.length>0;if(this._ensureWeights(),a){let e=this.graph;e.analyser.getByteFrequencyData(e.freqData),e.analyser.getByteTimeDomainData(e.timeData),e.analyserFast.getByteFrequencyData(e.freqDataFast),e.analyserL.getByteTimeDomainData(e.timeDataL),e.analyserR.getByteTimeDomainData(e.timeDataR);let t=this.spectrum.process({freqData:e.freqData,timeData:e.timeData,freqDataFast:e.freqDataFast,sampleRate:e.sampleRate,dt:i}),r=this.rhythm.process({flux:t.flux,level:t.level,now:n,dt:i});r.beatFired&&this.emit(`beat`,{strength:r.strength,time:n,ghost:r.ghost});let a=this.sections.process({level:t.level,now:n,dt:i});return a.dropFired&&this.emit(`drop`,{time:n}),a.sectionChanged&&this.emit(`section`,{from:a.from,to:a.to,time:n}),this.atmosphere.process({freqData:e.freqData,timeData:e.timeData,flux:t.flux,sampleRate:e.sampleRate,fftSize:e.fftSize,minDecibels:e.analyser.minDecibels,maxDecibels:e.analyser.maxDecibels,dt:i}),this.stereo.process({timeDataL:e.timeDataL,timeDataR:e.timeDataR,dt:i}),this.rhythm.beatAge=Math.min(this.rhythm.beatAge+i,10),di({spectrum:t.spectrum,sub:t.sub,bass:t.bass,mid:t.mid,treble:t.treble,level:t.level,brightness:this.atmosphere.brightness,dynamics:this.atmosphere.dynamics,activity:this.atmosphere.activity,tonality:this.atmosphere.tonality,rolloff:this.atmosphere.rolloff,percussiveness:this.atmosphere.percussiveness,stereoWidth:this.stereo.width,panorama:this.stereo.panorama,levelL:this.stereo.levelL,levelR:this.stereo.levelR,beatStrength:this.rhythm.beatStrength,beatAge:this.rhythm.beatAge,tempo:this.rhythm.tempo,tempoConf:this.rhythm.tempoConf,beatPhase:this.rhythm.phase(n),section:this.sections.section,dropEnv:this.sections.dropEnv,buildTension:this.sections.buildTension,calm:this.sections.calm})}return this.spectrum.decayIdle(i),this.rhythm.decayIdle(i),this.rhythm.resetGrid(),this.sections.reset(),this.atmosphere.decayIdle(i),this.stereo.decayIdle(i),this.rhythm.beatAge=Math.min(this.rhythm.beatAge+i,10),di({spectrum:this.spectrum.spectrum,sub:this.spectrum.sub,bass:this.spectrum.bass,mid:this.spectrum.mid,treble:this.spectrum.treble,level:this.spectrum.level,brightness:this.atmosphere.brightness,dynamics:this.atmosphere.dynamics,activity:this.atmosphere.activity,tonality:this.atmosphere.tonality,rolloff:this.atmosphere.rolloff,percussiveness:this.atmosphere.percussiveness,stereoWidth:this.stereo.width,panorama:this.stereo.panorama,levelL:this.stereo.levelL,levelR:this.stereo.levelR,beatStrength:this.rhythm.beatStrength,beatAge:this.rhythm.beatAge,tempo:this.rhythm.tempo,tempoConf:this.rhythm.tempoConf,beatPhase:null,section:this.sections.section,dropEnv:this.sections.dropEnv,buildTension:this.sections.buildTension,calm:this.sections.calm})}},hi=[2,3,4,5,6,7,8,9,10],gi=[28,22,16,11,8,6,4,3,2],_i=[2,3,4,5,6],vi=[58,19,12,7,4],yi=[2,3,4],bi=[78,14,8],xi=[2,3,4,5,6,7,8,9],Si=[2,40,40,4,.5,.5,.5,.5],Ci=[1,0,`m`,`c`,`s`,`b`,`d`],wi=[46,46,3,3,.7,.7,.6],Ti=(e,t)=>{let n=Math.random()*t.reduce((e,t)=>e+t,0);for(let r=0;r<e.length;r++)if(n-=t[r],n<0)return e[r];return e[e.length-1]},Ei=(e,t=null)=>{let n=e=>t!==null&&e.length===t.length&&e.every((e,n)=>e.every((e,r)=>e===t[n][r])),r=e>4,i;for(let t=0;t<12;t++){let t=[];for(let n=0;n<e;n++){let i=[];for(let a=0;a<e;a++)n===a?i.push(1):a<n?i.push(t[a][n]):n===0?i.push(Ti(hi,gi)):r?i.push(Ti(yi,bi)):i.push(Ti(_i,vi));t.push(i)}if(i=t,!n(i))return i}return i},Di=()=>Ti(xi,Si),Oi=e=>Array(e).fill().map(()=>Ti(Ci,wi)),ki=[3,4],Ai=10,ji=e=>{let t=e.map(e=>e.map(()=>1));return pe(xe(e,t)).type===`affine`},Mi=(e,t=null)=>{if(ki.includes(e))for(let n=0;n<Ai;n++){let n=Ei(e,t);if(ji(n))return n}return Ei(e,t)},Ni=12e-5,Pi=[1.6,4.2],Fi=.0022,Ii=.94,Li=.85,Ri=.3,zi=.3,Bi=4,Vi=.3,Hi=.9,Ui=.75,Wi=.55,Gi=.98,Ki=.15,qi=2e4,Ji=2e4,Yi=30,Xi=10,Zi=1.5,Qi=4,$i=34,ea=34,ta=3e3,na=200,ra=25e3,ia=1500,aa={drop:[`disco`,`neon`,`flare`,`colorful`],build:[`synthwave`,`lights`,`facets`,`reflection`],breakdown:[`cathedral`,`monochrome`,`pure`,`glass`],groove:[`harlequin`,`checkerboard`,`shape`]},oa=(e,t,n)=>e<t?t:e>n?n:e,sa=([e,t])=>e+Math.random()*(t-e),ca=.45,la=e=>{let t=k.slice(0,e),n=t.filter(()=>Math.random()<ca);n.length===t.length&&n.splice(Math.random()*n.length|0,1);let r=[`vertex`,`edge`,`face`].filter(e=>t.includes(e));return r.length===3&&r.every(e=>n.includes(e))&&n.splice(n.indexOf(r[Math.random()*r.length|0]),1),n},ua=(e,t,n,r)=>{if(n<=0)return 0;if(!r||!e||!t)return Math.random()*n|0;let i=t.findIndex((e,n)=>t[n][n]<0),a=t.length,o=[];for(let t=0;t<n&&t<e.length;t++){let n=e[t][0],r=e[t][1];n>=0&&r>=0&&n<a&&r<a&&n!==i&&r!==i&&o.push(t)}return o.length&&Math.random()<Li?o[Math.random()*o.length|0]:Math.random()*n|0},da=({interactRef:e,runtime:t,params:n,updateParams:i,rotations:a})=>{let[o,s]=(0,A.useState)({phase:`idle`,source:null,error:null}),c=(0,A.useRef)(null),l=(0,A.useRef)(null),u=(0,A.useRef)(n);u.current=n;let d=(0,A.useRef)(i);d.current=i;let f=(0,A.useRef)(t);f.current=t;let p=(0,A.useRef)(a);p.current=a;let m=(0,A.useRef)({speeds:[],driftPlane:-1,driftSign:1,nextDrift:0,pulse:0,pendingDimensions:null,shapeHoldUntil:0,lastAmbianceChange:0,frameTimes:[],lastFrameTime:0,lastLimitBump:0,enumerationReadyAt:0}),h=(0,A.useCallback)(({strength:t})=>{let n=e.current;if(!n)return;let{animation:r,local:i}=n,a=r.current.speed,o=m.current,s=a.length-2;if(s<=0)return;if(o.speeds.length===a.length){let e=f.current.space,n=ua(p.current.combinations,e&&e.metric,s,!!(e&&e.type===`hyperbolic`)),r=Math.random()<.5?-1:1;o.speeds[n]+=r*Fi*(.4+t)}o.pulse=Math.min(o.pulse+Vi*(.4+t),Ui);let c=i.current.zoom,l=1+(Math.random()*2-1)*Ri*(.5+.5*t);r.current.zoom=oa(c*l,zi,Bi),n.startLoop()},[e]),g=(0,A.useCallback)(()=>{let t=e.current,n=m.current,i=f.current;n.enumerationReadyAt=performance.now()+ia;let{coxeter:a}=u.current,o=Di();n.pendingDimensions=o,i&&i.camera&&i.camera.center(),d.current({dimensions:o,coxeter:Mi(o,a),mirrors:Oi(o),matrix:r(o),centered:!0}),t?.startLoop()},[e]),_=(0,A.useCallback)(t=>{let n=e.current;if(!n)return;let{animation:r,local:i}=n,a=i.current.zoom,o=Math.random()<.5?.55:1.75;r.current.zoom=oa(a*o,zi,Bi);let s=r.current.speed,c=m.current,l=s.length-2,u=f.current,d=u&&u.space,h=!!(d&&d.type===`hyperbolic`);if(l>0&&c.speeds.length===s.length)for(let e=0;e<2;e++){let e=ua(p.current.combinations,d&&d.metric,l,h),t=Math.random()<.5?-1:1;c.speeds[e]+=t*Fi*1.6}c.pulse=Math.min(c.pulse+Vi*1.6,Ui);let _=performance.now();!t&&_<c.shapeHoldUntil?n.startLoop():g()},[e,g]),v=(0,A.useCallback)(()=>_(!1),[_]),y=(0,A.useCallback)(({to:e})=>{let t=m.current,n=t.pendingDimensions??u.current.dimensions;t.pendingDimensions=null;let{ambiance:r}=u.current,i=performance.now(),a={hidden:la(n)};if(i-t.lastAmbianceChange>=Ji){t.lastAmbianceChange=i;let n=(aa[e]||aa.groove).filter(e=>e!==r);a.ambiance=n.length?n[Math.random()*n.length|0]:r}d.current(a)},[]),b=(0,A.useCallback)(t=>{let n=c.current,r=e.current;if(n&&r){let e=n.update(),i=oa(Wi+(e.level+e.activity)*.15+e.beatStrength*.15+e.dropEnv*.2-e.calm*.25,Wi,Gi);z.afterImage+=(i-z.afterImage)*Ki;let{animation:a}=r,o=a.current.speed,s=m.current,c=o.length-2;if(s.pulse*=Hi,s.pulse<.001&&(s.pulse=0),z.sizePulse=1+s.pulse,s.speeds.length!==o.length&&(s.speeds=Array(o.length).fill(0),s.driftPlane=-1),c>0){for(let e=0;e<s.speeds.length;e++)s.speeds[e]*=Ii;if(t>=s.nextDrift||s.driftPlane<0||s.driftPlane>=c){let e=f.current.space;s.driftPlane=ua(p.current.combinations,e&&e.metric,c,!!(e&&e.type===`hyperbolic`)),s.driftSign=Math.random()<.5?-1:1,s.nextDrift=t+sa(Pi)*1e3}let n=.5+e.level+e.activity;s.speeds[s.driftPlane]+=s.driftSign*Ni*n*.06000000000000005;for(let e=0;e<c;e++)o[e]=Math.abs(s.speeds[e])<1e-7?0:s.speeds[e]}let l=t-s.lastFrameTime;s.lastFrameTime=t,l>0&&l<100&&(s.frameTimes.push(l),s.frameTimes.length>Yi&&s.frameTimes.shift());let h=f.current;if(h&&h.space&&(h.space.type===`hyperbolic`||h.space.type===`affine`)&&h.paused&&!h.capped&&u.current.limit<ra&&t>=s.enumerationReadyAt&&t-s.lastLimitBump>na&&s.frameTimes.length>=Xi){let e=1/0,n=0;for(let t=0;t<s.frameTimes.length;t++){let r=s.frameTimes[t];r<e&&(e=r),n+=r}let r=oa(e,Qi,$i),i=n/s.frameTimes.length;i<Zi*r&&i<ea&&(s.lastLimitBump=t,d.current({limit:Math.min(u.current.limit+ta,ra)},!1,!0))}r.startLoop()}l.current=requestAnimationFrame(b)},[e]),x=(0,A.useCallback)(async()=>{s({phase:`starting`,source:null,error:null});try{let e=c.current;e||(e=new mi({sensitivity:`med`}),c.current=e,e.on(`beat`,h),e.on(`drop`,v),e.on(`section`,y));let t=null;try{let n=await e.findSystemDevice();n&&(await e.startSystemAudio(n.deviceId),t=`system`)}catch{}t||=(await e.startMic(),`mic`),m.current.speeds=[],m.current.driftPlane=-1,m.current.nextDrift=0,m.current.pendingDimensions=null,m.current.pulse=0,m.current.frameTimes=[],m.current.lastFrameTime=0,m.current.lastLimitBump=0,m.current.enumerationReadyAt=0;let n=performance.now();m.current.shapeHoldUntil=n+qi,m.current.lastAmbianceChange=n,z.afterImage=Wi,z.sizePulse=1,s({phase:`active`,source:t,error:null}),l.current||=requestAnimationFrame(b)}catch(e){console.error(`music capture failed:`,e),s({phase:`error`,source:null,error:e.message||String(e)})}},[h,v,y,b]),S=(0,A.useCallback)(()=>{let t=c.current;t&&(t.stopSystemAudio(),t.stopMic()),l.current&&=(cancelAnimationFrame(l.current),null);let n=e.current;if(n){let e=n.animation.current.speed,t=e.length-2;for(let n=0;n<t;n++)e[n]=0}z.afterImage=0,z.sizePulse=1;let r=f.current;r&&r.meshes&&(r.meshes.vertex.uniforms.thickness.update(r.sizeVertex),r.meshes.edge.uniforms.thickness.update(r.sizeEdge)),s({phase:`idle`,source:null,error:null})},[e]),C=(0,A.useCallback)(()=>{o.phase===`active`?S():(o.phase===`idle`||o.phase===`error`)&&x()},[o.phase,x,S]);return(0,A.useEffect)(()=>{if(o.phase!==`active`)return;let e=e=>{if(e.code!==`Space`)return;let{tagName:t}=e.target;t!==`INPUT`&&t!==`TEXTAREA`&&(e.preventDefault(),_(!0))};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[o.phase,_]),(0,A.useEffect)(()=>{o.phase===`active`&&t.error&&g()},[t.error,o.phase,g]),(0,A.useEffect)(()=>()=>{let e=c.current;e&&(e.stopSystemAudio(),e.stopMic()),l.current&&cancelAnimationFrame(l.current)},[]),(0,A.useEffect)(()=>{window.__music={engineRef:c,musicRef:m,toggle:C,getState:()=>o}},[o,C]),{...o,toggle:C}};function fa({params:e,updateParams:t}){let[n,r]=(0,A.useState)({...e,space:null,shape:null,processing:!0,detail:`medium`,iteration:0,polytope:null,shaper:null,paused:!1,capped:!1,error:null}),[i,a]=(0,A.useState)(!1);(0,A.useEffect)(()=>{if(!n.gl&&n.error)return;let e=e=>{console.error(`WebGL context lost`,e),r(e=>({...e,gl:null,error:Error(`WebGL context lost`)})),e.preventDefault()},t=()=>{console.warn(`WebGL context restored`),r(n=>({...n,...Bt(n,e,t),error:null}))};r(n=>{try{return n.gl?n:Bt(n,e,t)}catch(e){return console.error(e),{...n,error:e}}})},[n.gl,n.error]);let[o,s]=(0,A.useState)({shift:0,maxShift:0,combinations:[],auto:`damp`,lock:!1});(0,A.useEffect)(()=>{r(t=>({...t,...T(e).params}))},[e]),(0,A.useEffect)(()=>{n.space&&s(t=>({...t,shift:0,...ge(e.dimensions,n.space)}))},[e.dimensions,n.space]);let c=(0,A.useCallback)((e,t)=>{s(n=>({...n,[e]:t}))},[s]),l=(0,A.useRef)(null),u=da({interactRef:l,runtime:n,params:e,updateParams:t,rotations:o});return window.__interactRef=l,(0,V.jsxs)(V.Fragment,{children:[n.error?(0,V.jsxs)(`aside`,{className:`global-error`,children:[(0,V.jsxs)(`div`,{children:[n.error.toString(),` `,(0,V.jsxs)(`button`,{onClick:()=>a(e=>!e),children:[i?`Hide`:`Show`,` stack`]})]}),n.error.stack&&i?(0,V.jsx)(`pre`,{children:n.error.stack}):null]}):null,n.gl?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(nr,{runtime:n,params:e,rotations:o,setRuntime:r,updateRotations:c,updateParams:t,music:u}),(0,V.jsx)(mn,{runtime:n,rotations:o,setRuntime:r,updateRotations:c,updateParams:t,interactRef:l})]}):null]})}var $=(e,t)=>{let n=t,r=0;for(;e.quotientMap[n];)r++,n=e.quotientMap[n];return r>1&&(e.quotientMap[t]=n),n},pa=(e,t,n)=>{let r=t,i=[[t,n]];for(;i.length>0;)if([t,n]=i.pop(),t>n&&([t,n]=[n,t]),t=$(e,t),n=$(e,n),t!==n){e.quotientMap[n]=t,e.seen.has(n)&&!e.seen.has(t)&&e.seen.add(t);let r=e.cosets.get(t),a=e.cosets.get(n);e.cosets.delete(n);for(let[e,t]of a)r.has(e)?i.push([r.get(e),t]):r.set(e,t)}return $(e,r)},ma=(e,t,n,r)=>{t=$(e,t);let i=e.cosets.get(t);i.has(n)?pa(e,i.get(n),r):i.set(n,r)},ha=(e,t,n,r)=>{t=$(e,t);let i,a=e.cosets.get(t);return a.has(n)?(i=$(e,a.get(n)),r!==void 0&&i!==r&&pa(e,r,i)):(r?i=r:(i=e.nextVertex++,e.cosets.set(i,new Map),e.unvisited.push(i)),ma(e,t,n,i),ma(e,i,Ee(n),t)),i},ga=function(e,t,n){let r=n;for(let n=t.length-1;n>0;n--)r=ha(e,r,t[n]);ha(e,r,t[0],n)},_a=function(e){if(!e.words){let t=$(e,1);e.words=new Map,e.words.set(t,``),(e.compound||!e.dual)&&(e.currentWords=new Map,e.currentWords.set(t,``)),(e.compound||e.dual)&&(e.dualCurrentWords=new Map,e.dualCurrentWords.set(t,``)),e.lastCoset=t,e.remaining=[t],e.rootVertex&&e.rootNormals&&e.metric&&(e.vertices=new Map,e.vertices.set(t,e.rootVertex))}let t=new Set;for(;e.remaining.length>0;){let n=e.remaining[0],r=$(e,n),i=e.cosets.get(r),a=e.words.get(r);if(a===void 0){if(t.has(n)){console.warn(`Failed to find word for coset`,n);return}e.remaining.push(e.remaining.shift()),t.add(n);continue}if(i.size<e.gens.length*2)return;let o=[];for(let t=0;t<e.gens.length;t++){let n=e.gens[t],r=$(e,i.get(n));if(!e.words.has(r)){if(e.cosets.get(r).size<e.gens.length*2)return;o.push([n,r])}}e.remaining.shift();for(let t=0;t<o.length;t++){let[n,i]=o[t],s=n+a;if(e.words.set(i,s),e.currentWords?.set(i,s),e.dualCurrentWords?.set(i,s),e.lastCoset=i,e.remaining.push(i),e.vertices){let t=e.vertices.get(r);for(let r=0;r<e.transforms[n].length;r++){let i=e.transforms[n][r];t=se(t,e.rootNormals[i],e.metric)}e.vertices.set(i,t)}}}},va=e=>{if(e.cosets)e.unvisited.splice(0,e.pointer),e.pointer=0;else{e.unvisited=[1],e.pointer=0,e.cosets=new Map([[1,new Map]]),e.nextVertex=2,e.seen=new Set,e.quotientMap={};for(let t=0;t<e.subgens.length;t++)ga(e,e.subgens[t],1)}e.limit=e.limit||1e3,e.done=!1;for(let t=0;t<e.limit;t++){let t=null;for(;e.unvisited.length-e.pointer>0;){let n=e.unvisited[e.pointer++],r=$(e,n);if(!e.seen.has(r)){e.seen.add(r),t=r;break}}if(t===null){e.done=!0;break}for(let n=0;n<e.gens.length;n++)ha(e,t,e.gens[n].toUpperCase()),ha(e,t,e.gens[n]);for(let n=0;n<e.rels.length;n++)ga(e,e.rels[n],t)}},ya=e=>(va(e),_a(e),e),ba=()=>{let{location:e}=window;if(e.hash)try{let t=JSON.parse(atob(e.hash.slice(1)));return T({...ye,...t}).params}catch(t){console.warn(t),e.hash=``}return T(ye).params},xa=(e,t=!1)=>{let n=`#`+btoa(JSON.stringify(e));window.history[t?`replaceState`:`pushState`](null,null,n)};De.createRoot(document.getElementById(`root`)).render((0,V.jsx)(()=>{let[e,t]=(0,A.useState)(ba()),n=(0,A.useCallback)(n=>{let r=ba();r&&(Object.entries(r).forEach(([t,n])=>{Array.isArray(n)&&de(n,e[t])&&(r[t]=e[t])}),t(r))},[e]),r=(0,A.useCallback)((e,n=!1,r=!1)=>{t(t=>{if(!Object.entries(e).filter(([e,n])=>Array.isArray(n)&&!n._reset?!de(n,t[e]):t[e]!==n).length)return t;let{params:i,badParams:a}=T(n?e:{...t,...e},n?[]:Object.keys(e),t);return a.length||xa(i,r||Object.keys(e).length===1&&e.matrix),i})},[]);return(0,A.useEffect)(()=>(window.addEventListener(`popstate`,n),()=>{window.removeEventListener(`popstate`,n)}),[n]),(0,V.jsx)(fa,{params:e,updateParams:r})},{})),window.ToddCoxeter=ya,window.bench=()=>{let e=performance.now(),t=ya({gens:`abcdef`,subgens:`c`,rels:[`aa`,`bb`,`cc`,`dd`,`ee`,`ff`,`abababab`,`acac`,`bcbcbc`,`adad`,`bdbd`,`cdcdcd`,`aeae`,`bebe`,`cece`,`dedede`,`afaf`,`bfbf`,`cfcf`,`dfdf`,`efefef`],limit:1e5});return console.warn(performance.now()-e,t.words.length),t.tc};