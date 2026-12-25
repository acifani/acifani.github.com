var Ce=.03333333333333333,it=7,pe=7,Tt=5,_t=5.6,$e=64,so=52,no=112,Mt=20,Ge=22,Se={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},ce={reach:165,spreads:420,push:750,lasts:3,birds:8,within:70,haste:70},le={arrives:1.4,stays:5,leaves:5,haste:45},io=Math.PI*2,Ee=(e,t,a)=>Math.max(t,Math.min(a,e)),Ue=e=>{let t=Ee(e,0,1);return t*t*(3-2*t)};function Lt({birds:e,half:t,top:a,isTall:c}){let i=new Float32Array(e*it),[s,o,n,d,f,p,y,A,B,N,I,k]=Array.from({length:12},()=>new Float32Array(e)),ee=new Int32Array(e*pe),ve=new Uint8Array(e),me=new Float32Array(pe),_=Array.from({length:3},()=>new Float32Array($e+1)),_e=-t-120,Me=480,oe=Math.ceil((t*2+240)/Ge)+2,$=Math.ceil((a+90)/Ge)+2,re=Math.ceil(840/Ge)+2,M=new Int32Array(oe*$*re+1),D=new Int32Array(e),Le=new Int32Array(e),O=e,U=40,ae=0,z=5,G=null,E=null,q=[];function g(r){let v=t*(c?.24:.46),b=Math.sin(r/15-.6)**3,S=[v*Math.sin(r/5.9)+t*.1*Math.sin(r/2.5)-t*.06,a*(.54+.19*b+.07*Math.sin(r/3.6+1)),900+170*Math.sin(r/5+2)+40*Math.sin(r/1.9)];for(let C of q){let h=r-C.at,R=Ue(h/le.arrives)*Ue((le.arrives+le.stays+le.leaves-h)/le.leaves);S[0]+=(C.x+45*Math.sin(r*1.3)-S[0])*R,S[1]+=(C.y+18*Math.sin(r*.9)-S[1])*R,S[2]+=(900+60*Math.cos(r*1.3)-S[2])*R}return S}function V(){let r=_t*(.68+.32*Math.sin(U/6.3));for(let v=0;v<=$e;v++){let b=g(U-v/$e*r);for(let S=0;S<3;S++)_[S][v]=b[S]}}function Ne(){V();for(let r=0;r<e;r++){I[r]=Math.random()**1.25*($e-1);let v=Math.floor(I[r]),b=20+(c?125:150)*Math.random()**1.6,S=Math.random()*io,C=Math.random()*2-1,h=Math.sqrt(1-C*C)*b;y[r]=Math.cos(S)*h,A[r]=C*b*.5,B[r]=Math.sin(S)*h,s[r]=_[0][v]+y[r],o[r]=_[1][v]+A[r],n[r]=_[2][v]+B[r],d[r]=_[0][v]-_[0][v+1]+Math.random()-.5,f[r]=Math.random()-.5,p[r]=_[2][v]-_[2][v+1]+Math.random()-.5;let R=75/Math.hypot(d[r],f[r],p[r]);d[r]*=R,f[r]*=R,p[r]*=R,k[r]=Se.rests}}function se(){M.fill(0);for(let r=0;r<O;r++){let v=Ee((s[r]-_e)/Ge|0,1,oe-2),b=Ee((o[r]/Ge|0)+1,1,$-2),S=Ee((n[r]-Me)/Ge|0,1,re-2);D[r]=(S*$+b)*oe+v,M[D[r]]++}for(let r=1;r<M.length;r++)M[r]+=M[r-1];for(let r=0;r<O;r++)Le[--M[D[r]]]=r}function Ie(r){let v=r*pe,b=0;for(let S=-1;S<=1;S++)for(let C=-1;C<=1;C++){let h=D[r]+(S*$+C)*oe-1,R=M[h+3];for(let H=M[h];H<R;H++){let j=Le[H],we=s[j]-s[r],xe=o[j]-o[r],ye=n[j]-n[r],Y=we*we+xe*xe+ye*ye;if(b===pe&&Y>=me[pe-1]||j===r)continue;let L=b<pe?b++:pe-1;for(;L>0&&me[L-1]>Y;)me[L]=me[L-1],ee[v+L]=ee[v+L-1],L--;me[L]=Y,ee[v+L]=j}}ve[r]=b}function m(r){for(let v=0;v<ve[r];v++)k[ee[r*pe+v]]=0;k[r]=0}function T(r,v,b){let S=900/n[r];return Math.hypot(s[r]*S-v.x,o[r]*S-v.y)<b}function ne(){let r=Ce;U+=r,V(),se();for(let h=ae%Tt;h<O;h+=Tt)Ie(h);ae++,z-=r,z<0&&(z=5+Math.random()*7,m(Math.floor(Math.random()*O))),E&&(E.age+=r)>ce.lasts&&(E=null);let v=E?E.age*ce.spreads:0,b=E?ce.push*Math.exp(-E.age*3):0,S=U-(q.at(-1)?.at??-1/0),C=no+(E?ce.haste*Ue(1-E.age/ce.lasts):0)+le.haste*Ue(S/.6)*Ue((le.arrives+le.stays-S)/3);for(let h=0;h<O;h++){let R=s[h],H=o[h],j=n[h],we=d[h],xe=f[h],ye=p[h],Y=0,L=0,Pe=0,l=0,u=ve[h];if(u){let J=0,ie=0,X=0,be=0,Be=0,St=0,Et=0,Rt=0,gt=0;for(let He=h*pe,ao=He+u;He<ao;He++){let Ae=ee[He],Ye=R-s[Ae],We=H-o[Ae],Xe=j-n[Ae];J+=Ye,ie+=We,X+=Xe,be+=d[Ae],Be+=f[Ae],St+=p[Ae];let st=Math.sqrt(Ye*Ye+We*We+Xe*Xe)+.1;if(st<Mt){let nt=(1-st/Mt)/st;Et+=Ye*nt,Rt+=We*nt,gt+=Xe*nt}k[Ae]>Se.copiesAfter&&k[Ae]<Se.copiesUntil&&l++}Y=-J/u*1.2+(be/u-we)*2.3+Et*95,L=-ie/u*1.2+(Be/u-xe)*2.3+Rt*95,Pe=-X/u*1.2+(St/u-ye)*2.3+gt*95}let w=I[h]|0,x=I[h]-w,P=_[0][w]+(_[0][w+1]-_[0][w])*x+y[h]-R,W=_[1][w]+(_[1][w+1]-_[1][w])*x+A[h]-H,K=_[2][w]+(_[2][w+1]-_[2][w])*x+B[h]-j,he=Math.sqrt(P*P+W*W+K*K)+1,Fe=Math.min(110,he*.55)/he;Y+=P*Fe,L+=W*Fe*1.7,Pe+=K*Fe,Y+=Math.sin(H/55+j/90+U*.6)*15,L+=Math.cos(R/80+U*.5)*17;let Z=900/j;if(H<40&&(L+=(40-H)*4),H*Z>a&&(L-=(H*Z-a)*4),R*Z<-t&&(Y+=90),R*Z>t&&(Y-=90),G){let J=R*Z-G.x,ie=H*Z-G.y,X=Math.sqrt(J*J+ie*ie)+1;if(X<115){let be=(1-X/115)*520/X;Y+=J*be,L+=ie*be,X<60&&k[h]>Se.rests&&(k[h]=0)}}if(E){let J=R*Z-E.x,ie=H*Z-E.y,X=Math.sqrt(J*J+ie*ie)+1;if(X<v){let be=E.reach*(.8+.3*(B[h]/170)+(J*ie*E.slant+J*J*E.width)/(X*X));if(X<be){let Be=(1-X/be)*b/X;Y+=J*Be,L+=ie*Be}X>v-ce.spreads*r*1.01&&k[h]>Se.lasts&&(k[h]=0)}}k[h]+=r,l>1&&k[h]>Se.rests&&(k[h]=0);let Oe=we+Y*r,rt=xe+L*r,ze=ye+Pe*r,bt=Math.sqrt(Oe*Oe+rt*rt+ze*ze)||1,at=Ee(bt,so,C)/bt;d[h]=Oe*at,f[h]=rt*at,p[h]=ze*at;let oo=Math.sqrt(Oe*Oe+ze*ze)+1,ro=(Pe*Oe-Y*ze)/oo,At=Ee(ro/85,-1,1);k[h]<Se.lasts&&(At+=Math.sin(k[h]/Se.lasts*Math.PI)*1.25),N[h]+=(At-N[h])*.22}for(let h=0,R=0;h<O;h++)i[R++]=s[h]+=d[h]*r,i[R++]=o[h]+=f[h]*r,i[R++]=n[h]+=p[h]*r,i[R++]=d[h],i[R++]=f[h],i[R++]=p[h],i[R++]=N[h]}return Ne(),{state:i,step:ne,get count(){return O},setPointer(r){G=r},touch(r){let v=0;for(let b=0;b<O&&v<ce.birds;b++)T(b,r,ce.within)&&v++;if(v===ce.birds){E={x:r.x,y:r.y,age:0,reach:ce.reach*(c?.75:1),slant:Math.random()-.5,width:Math.random()*.4};return}q=q.filter(({at:b})=>U-b<le.arrives+le.stays+le.leaves+_t),q.push({x:Ee(r.x,-t*.85,t*.85),y:Ee(r.y,a*.25,a*.85),at:U})},hasBirdsAt(r){for(let v=0;v<O;v++)if(T(v,r,ce.within/2))return!0;return!1},thin(){return O<=e*.4?!1:(O=Math.round(O*.8),ve.fill(0),!0)}}}var ke=`
precision highp float;
in vec2 uv;
out vec4 result;

uniform sampler2D clouds; // four soft noises that repeat
uniform sampler2D paper;  // the grain of the paper
uniform float seconds;
uniform float ratio;      // of the painting, width / height
uniform float grain;      // how often the paper tile repeats across the painting
uniform float crop;       // the top part of the painting that isn't visible
uniform float waterline;  // from the top of the painting, for something infinitely far away
uniform vec2 pan;         // moves the view a little. Near things move more than far ones.

const float SKY_PAN = .35;

vec2 onPainting() {
  return vec2(uv.x, crop + uv.y * (1. - crop));
}

// Where a point of the painting is on a layer that was drawn earlier.
vec2 onLayer(vec2 at) {
  return vec2(at.x, 1. - (at.y - crop) / (1. - crop));
}

float mistOver(vec2 at) {
  vec2 square = vec2(at.x * ratio, at.y);
  float wisps = texture(clouds, square * vec2(.5, 2.2) + vec2(-seconds * .0042, seconds * .0009)).r * .6
    + texture(clouds, square * vec2(1.1, 4.) + vec2(-seconds * .0071, 0.)).g * .4;
  float height = (at.y - waterline + .012) / (at.y < waterline ? .065 : .03);
  return exp(-height * height) * smoothstep(.40, .72, wisps);
}
`,qe=`#version 300 es
${ke}
uniform sampler2D painting;
uniform sampler2D mask;
uniform vec4 sun;     // its place, and how far around it the sky stays still
uniform vec2 calmTop;  // from here down to here, the wind picks up

void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec4 swirl = texture(clouds, square * .45 + vec2(seconds * .0007, 0.));
  vec2 billow = texture(clouds, square * 1.3 - vec2(0., seconds * .0012)).ba - .5;
  vec2 wind = vec2(.085, -.006) + (swirl.xy - .5) * vec2(.09, .10) + billow * .028;
  wind *= vec2(1. / ratio, 1.) * smoothstep(calmTop.x, calmTop.y, at.y);

  // Nothing moves close to the land, so the mountain is never dragged along
  wind *= smoothstep(.90, 1., min(textureLod(mask, at, 5.).r, textureLod(mask, at, 6.).r));
  wind *= smoothstep(sun.z, sun.w, distance(square, vec2(sun.x * ratio, sun.y)));

  float turn = seconds / 40. + swirl.b * .6;
  vec2 phase = fract(vec2(turn, turn + .5));
  vec3 first = texture(painting, at - wind * (phase.x - .5)).rgb;
  vec3 second = texture(painting, at - wind * (phase.y - .5)).rgb;
  result = vec4(mix(first, second, smoothstep(.12, .88, abs(phase.x * 2. - 1.))), 1.);
}`,Ke=`${ke}
uniform sampler2D painting;
uniform sampler2D mask;     // how much of each pixel is sky (red) and water (green). For blue, see the scenes.
uniform sampler2D skyNow;   // the sky as it is at this moment
uniform sampler2D light;    // where light falls at this moment, see the scenes
uniform float detail;       // the level of the images that matches the pixels on screen
uniform float pixels;       // the height of the whole painting on screen

vec2 paperBumps(vec2 at) {
  return texture(paper, vec2(at.x, at.y / ratio) * grain).rg;
}

// Pigment settles in the dips of the paper. The paper itself never moves.
vec3 addGrain(vec3 color, vec2 bumps) {
  float brightness = dot(color, vec3(.3, .59, .11));
  float pigment = (bumps.r - .5) * .68 * (1.05 - brightness) + (bumps.g - .5) * (.95 - brightness) * .9;
  return color - (color - color * color) * pigment * .55;
}

struct Sea {
  vec2 at;      // x to the side, y away from the viewer
  float below;  // how far below the horizon
  float level;  // of the noise. Far away it is so small that it has to be blurred.
};

Sea seaAt(vec2 at) {
  float below = max(0., at.y - waterline + .012);
  float away = .09 / (below + .012);
  return Sea(vec2((at.x - .5) * ratio * away, away), below, log2(256. * away * away / .09 / pixels));
}

vec4 noiseOn(Sea sea, vec2 scale, vec2 drift) {
  return textureLod(clouds, sea.at * scale + drift * seconds, sea.level + log2(scale.y));
}

// How far the water moves what it reflects.
vec2 waterRipple(Sea sea) {
  float swell = noiseOn(sea, vec2(.16, .30), vec2(.008, .022)).r - .5;
  float waves = noiseOn(sea, vec2(.42, .95), vec2(-.015, .044)).g - .5;
  vec2 chop = noiseOn(sea, vec2(.9, 2.3), vec2(.024, .062)).ba - .5;
  return vec2(chop.y * .9 + waves * .3, swell * .7 + waves * .6 + chop.x * .35) * (.0035 + sea.below * .055) * vec2(1.3 / ratio, 1.);
}

vec3 waterAt(vec2 at) {
  return textureLod(painting, at, detail).rgb;
}

float waterGlints(Sea sea, vec2 bumps) {
  float a = noiseOn(sea, vec2(1.9, 3.1), vec2(.017, .043)).r;
  float b = noiseOn(sea, vec2(2.7, 3.7), vec2(-.023, -.029)).g;
  return smoothstep(.62, .78, a * .5 + b * .5 + (bumps.r - .5) * .30);
}
`,je=`
uniform float shore[48]; // where the beach meets the water, from the horizon down
uniform float waveGap;
uniform vec4 foamColor;
uniform vec4 shadeColor; // the hollow in front of a wave
uniform vec4 sheetColor; // the thin water that runs up the sand

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .999) * 47.;
  int i = int(place);
  return mix(shore[i], shore[i + 1], fract(place));
}

// foam, hollow, and thin water on the sand
vec3 surfAt(vec2 at, float brush) {
  float near = at.y - waterline + .03;
  float fromShore = (at.x - shoreAt(at.y)) * ratio / near;
  float along = log(near);
  float level = max(0., log2(.0032 / near) + 3.);
  float beat = seconds / 8. + (textureLod(clouds, vec2(along * .16, .37), 1.).r - .5) * 1.6;
  float bend = (textureLod(clouds, vec2(along * .23 + .2, fromShore * .035 + seconds * .003), 1.).g - .5) * 1.25
    + (textureLod(clouds, vec2(along * .9, fromShore * .10), level).b - .5) * .75;
  float wave = fromShore / waveGap + bend * smoothstep(0., .8, fromShore) + beat;
  float behind = fract(wave), which = floor(wave);
  float soft = max(.035, fwidth(wave) * 1.6), softer = max(.02, fwidth(fromShore) * 1.3); // no steps along the edges

  float lace = textureLod(clouds, vec2(wave * .42, along * 1.15) + brush * .05, level).r * .6
    + textureLod(clouds, vec2(wave * 1.05, along * 2.9) + brush * .09, level + .8).g * .4;
  float whole = textureLod(clouds, vec2(along * .42 + which * .37, which * .23), 1.).b;
  float reach = smoothstep(4.4, 1.6, fromShore / waveGap) * smoothstep(.02, .07, near - .03);
  float width = mix(.20, .62, smoothstep(2.4, .2, fromShore / waveGap));
  float foam = smoothstep(0., soft, behind) * smoothstep(width, .02, behind);
  float breaks = smoothstep(.36, .52, whole + .16 * smoothstep(1.6, .4, fromShore / waveGap));
  foam *= smoothstep(.68 - .40 * foam, .80 - .40 * foam, lace + brush * .12) * breaks * reach;
  // behind its front the foam tears into threads, and the water shows through
  float threads = textureLod(clouds, vec2(wave * 2.6, along * 9.) + brush * .06, max(0., level + .5)).b;
  foam *= mix(1., smoothstep(.34, .62, threads + brush * .12), smoothstep(.02, .16, behind)) * mix(1., .55, smoothstep(.04, .45, behind));
  float hollow = smoothstep(.70, .97, behind) * reach * (.4 + .6 * breaks);

  float arrived = fract(beat);
  float edge = -.14 * smoothstep(0., .24, arrived) * (1. - smoothstep(.30, .98, arrived)) + (lace - .5) * .16;
  float inside = smoothstep(edge - softer, edge + softer, fromShore);
  float rim = inside * smoothstep(edge + .13 + softer, edge + .01, fromShore) * smoothstep(.30, .46, lace + .1);
  float sheet = inside * smoothstep(.03, -.03, fromShore);
  float water = smoothstep(-softer, softer, fromShore);
  return vec3(max(foam * water, rim * smoothstep(.01, .04, near - .03)), hollow * water, sheet);
}

vec3 paintSurf(vec3 color, vec2 at, vec2 bumps) {
  float brush = (bumps.r - .5) * .6; // the tooth of the paper
  vec3 surf = surfAt(at, brush);
  color = mix(color, sheetColor.rgb, surf.z * sheetColor.a);
  color = mix(color, shadeColor.rgb, surf.y * shadeColor.a);
  float thick = smoothstep(.06, .72, surf.x);
  vec3 foam = mix(mix(foamColor.rgb, shadeColor.rgb, .30), foamColor.rgb, smoothstep(.1, .85, surf.x + brush * .3));
  return mix(color, foam, thick * foamColor.a);
}
`;var Ze=`
uniform vec4 rings[6]; // place on the sea in metres, seconds since the touch, strength
uniform float ringCount;
const vec2 METRES = vec2(30., 22.); // per unit of Sea.at

// how far the water moves what it reflects, and how much light it catches
vec3 ringsAt(Sea sea, vec2 bumps) {
  vec3 sum = vec3(0.);
  vec2 here = sea.at * METRES;
  for (int i = 0; i < 6; i++) {
    if (float(i) >= ringCount) break;
    vec4 ring = rings[i];
    float size = pow(ring.y / 10., .7);
    vec2 aside = (here - ring.xy) / size;
    float distance = length(aside);
    float inside = .15 + ring.z * 1.2 - distance;
    if (inside < -.3 || inside > 5.) continue;
    float wave = sin(inside * 5.6) * smoothstep(-.3, .1, inside) * exp(-max(0., inside) * .8);
    wave *= ring.w * exp(-ring.z * .42) * smoothstep(${4.2.toFixed(1)}, ${3 .toFixed(1)}, ring.z);
    sum += vec3(aside / (distance + .1), 1.) * wave;
  }
  sum.xy *= vec2(.35 / ratio, 1.) * (.003 + sea.below * .035);
  sum.z *= .75 + (bumps.r - .5) * 1.6; // the tooth of the paper
  return sum;
}
`;function Je({sea:e,ratio:t}){let{horizon:a,shore:c}=e,i=new Float32Array(24),s=[],o=null;function n(f,p){let y=(p-a)/(1-a)*(c.length-1);return y>0&&f>(c[Math.floor(y)]??1)}function d(f,p,y=1){if(!n(f,p))return;if(s.length===6){if(y<1)return;s.shift()}let A=.09/(Math.max(.035,p-a)+.024);s.push([(f-.5)*t*A*30,A*22,0,y])}return{add:d,follow(f){f&&o&&Math.hypot((f[0]-o[0])*t,f[1]-o[1])<.11||(f&&o&&d(...f,.3),o=f)},step(f){for(let p of s)p[2]+=f/1e3;s=s.filter(([,,p])=>p<4.2)},get view(){return s.forEach((f,p)=>i.set(f,p*4)),{rings:i,ringCount:s.length}}}}var co=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function F(e,t,a){let c=e.createProgram();for(let[s,o]of[[e.VERTEX_SHADER,t??co],[e.FRAGMENT_SHADER,a]]){let n=e.createShader(s);e.shaderSource(n,o.trim()),e.compileShader(n),e.attachShader(c,n)}e.linkProgram(c);let i={};return{async ready(){let s=e.getExtension("KHR_parallel_shader_compile");for(;s&&!e.isContextLost()&&!e.getProgramParameter(c,s.COMPLETION_STATUS_KHR);)await new Promise(o=>setTimeout(o,10));if(!e.getProgramParameter(c,e.LINK_STATUS)){let o=(e.getAttachedShaders(c)??[]).map(n=>e.getShaderInfoLog(n));throw new Error([e.getProgramInfoLog(c),...o].join(`
`))}for(let o=0;o<e.getProgramParameter(c,e.ACTIVE_UNIFORMS);o++){let{name:n,type:d}=e.getActiveUniform(c,o);i[n.replace("[0]","")]={type:d,location:e.getUniformLocation(c,n)}}},use(s){e.useProgram(c);let o=0;for(let[n,d]of Object.entries(s)){if(!i[n])continue;let{location:f,type:p}=i[n];p===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,d),e.uniform1i(f,o++)):p===e.FLOAT?d.length?e.uniform1fv(f,d):e.uniform1f(f,d):p===e.FLOAT_VEC2?e.uniform2fv(f,d):p===e.FLOAT_VEC4&&e.uniform4fv(f,d)}}}}function ct(e,{minify:t,magnify:a=e.LINEAR,wrap:c}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,c)}async function Nt(e){let t=await fetch(e);if(!t.ok)throw new Error(`${e}: ${t.status}`);return createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Qe(e,t){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),ct(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),a}function fe(e,{blurs:t=!1}={}){let a=e.createTexture(),c=e.createFramebuffer(),i=0,s=0;return{texture:a,resize(o,n){i=Math.max(1,Math.round(o)),s=Math.max(1,Math.round(n)),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,i,s,0,e.RGBA,e.UNSIGNED_BYTE,null),ct(e,{minify:t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(o){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,i,s),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),o(),e.bindFramebuffer(e.FRAMEBUFFER,null),t&&(e.bindTexture(e.TEXTURE_2D,a),e.generateMipmap(e.TEXTURE_2D))}}}function te(e,t,a,c,i=!1){let s=c.reduce((n,d)=>n+d,0)*4,o=0;e.bindBuffer(e.ARRAY_BUFFER,t);for(let n of c)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,n,e.FLOAT,!1,s,o),e.vertexAttribDivisor(a,i?1:0),o+=n*4,a++}async function et(e){let a=F(e,null,`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
out vec4 color;
uniform float isPaper;

float hash(ivec2 p, int seed) {
  uint h = uint(p.x) * 374761393u + uint(p.y) * 668265263u + uint(seed) * 1440662683u;
  h = (h ^ (h >> 13)) * 1274126177u;
  return float((h ^ (h >> 16)) & 0xffffffu) / 16777215.;
}

float bumps(vec2 position, int period, int seed) {
  vec2 p = position * float(period);
  ivec2 cell = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  ivec2 next = (cell + 1) % period;
  return mix(
    mix(hash(cell, seed), hash(ivec2(next.x, cell.y), seed), f.x),
    mix(hash(ivec2(cell.x, next.y), seed), hash(next, seed), f.x),
    f.y);
}

float cloud(int seed) {
  float sum = 0., weight = .5, total = 0.;
  for (int octave = 0; octave < 5; octave++) {
    sum += weight * bumps(uv, 5 << octave, seed + octave);
    total += weight;
    weight *= .5;
  }
  return clamp((sum / total - .5) * 1.5 + .5, 0., 1.);
}

void main() {
  color = isPaper > .5
    ? vec4(bumps(uv, 107, 1) * .55 + bumps(uv, 48, 2) * .25 + bumps(uv, 243, 3) * .2, bumps(uv, 153, 4), 0., 1.)
    : vec4(cloud(10), cloud(20), cloud(30), cloud(40));
}`);await a.ready();let c=(i,s)=>{let o=fe(e,{blurs:!0});return o.resize(i,i),o.draw(()=>{a.use({isPaper:s}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,o.texture),ct(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),o.texture};return{clouds:c(256,0),paper:c(512,1)}}var It={wide:[[.52,.007,.024,.00135,2],[.875,.009,.035,-.00225,2],[.632,.017,.048,.00315,1],[.555,.031,.07,.0049,0]],tall:[[.965,.007,.024,-.0024,2],[.89,.013,.036,.0042,1],[.69,.024,.052,.00675,0]]},lo=`#version 300 es
precision highp float;
layout(location = 0) in vec4 boat; // see BOATS
layout(location = 1) in float picture;
uniform float seconds, ratio, crop, waterline, cape;
uniform vec2 pan;
out vec2 at;     // on the boat: x to its bow, y up from the water, in boat heights
flat out float which;
flat out float clear; // how far it has come out of the haze
flat out float sailed; // in boat heights
flat out vec2 rock;    // the bow going up and down, the whole boat going up and down

void main() {
  at = vec2(mix(-1.9, .7, float(gl_VertexID & 1)), mix(-.95, 1.26, float(gl_VertexID >> 1)));
  float from = cape - .02, span = 1.02 + 2. * boat.z / ratio - from; // until the wake is out of sight too
  float x = from + mod(boat.x - from + boat.w * seconds, span);
  sailed = abs(boat.w) * seconds * ratio / boat.z;
  rock = vec2(sin(seconds * .80 + boat.x * 50.) * .034 + sin(seconds * 1.27 + boat.x * 20.) * .014, sin(seconds * 1.05 + boat.x * 30.) * .018);
  vec2 screen = vec2(x + at.x * sign(boat.w) * boat.z / ratio, waterline + boat.y - at.y * boat.z);
  which = picture;
  clear = smoothstep(cape - .02, cape + .07, x);
  vec2 shown = screen - pan;
  gl_Position = vec4(shown.x * 2. - 1., 1. - (shown.y - crop) / (1. - crop) * 2., 0., 1.);
}`,ho=`#version 300 es
precision highp float;
in vec2 at;
flat in float which;
flat in float clear;
flat in float sailed;
flat in vec2 rock;
uniform sampler2D sails; // the colors in the upper half, how solid they are in the lower half
uniform sampler2D clouds;
uniform float seconds;
out vec4 color;

const float WATER = -.02;

// The size of a pixel is passed in, because the picture jumps where the reflection starts
vec4 boatAt(vec2 at, vec2 dx, vec2 dy) {
  at.y -= rock.y;
  at += vec2(at.y, -at.x) * -rock.x;
  vec2 place = vec2(.5 + at.x * .72, .93 - at.y * .72);
  vec2 inside = step(vec2(.012), place) * step(place, vec2(.988));
  place = clamp(place, .012, .988);
  vec2 scale = vec2(.72 / 3., -.36);
  vec2 spot = vec2((which + place.x) / 3., place.y * .5);
  float solid = textureGrad(sails, spot + vec2(0., .5), dx * scale, dy * scale).r * inside.x * inside.y;
  return vec4(textureGrad(sails, spot, dx * scale, dy * scale).rgb, 1.) * solid;
}

void main() {
  vec2 dx = dFdx(at), dy = dFdy(at);
  float depth = WATER - at.y;

  // the reflection, out of focus and pulled apart by the ripples
  float ripple = texture(clouds, vec2(at.x * .08 + which * .3, at.y * .85 - seconds * .035)).r - .5;
  float gaps = texture(clouds, vec2(at.x * .16 + which * .2, at.y * 1.7 + seconds * .05)).g;
  color = boatAt(vec2(at.x + ripple * .42 * min(1., depth * 3.), WATER + depth * 1.25), dx * 3., dy * 3.);
  color *= .58 * smoothstep(.90, .06, depth) * smoothstep(.28, .60, gaps + .18 - depth * .12);

  // the wake stays where the boat has passed, spreads and fades
  float behind = .45 - at.x;
  float spread = .025 + max(0., behind) * .035;
  float foam = texture(clouds, vec2((at.x + sailed) * .21 + which * .4, depth * 1.1 + seconds * .01)).b;
  float line = smoothstep(spread, spread * .3, abs(depth - spread * .9));
  float wake = line * smoothstep(.36, .54, foam) * smoothstep(0., .25, behind) * smoothstep(2.3, .7, behind) * .75;
  color = mix(color, vec4(.98, .95, .89, 1.), wake);
  color *= smoothstep(0., .02, depth);

  vec4 boat = boatAt(at, dx, dy) * smoothstep(-.035, -.02, at.y - WATER);
  color = (boat + color * (1. - boat.a)) * clear;
}`;function Pt(e,{isTall:t,picture:a,cape:c}){let i=F(e,lo,ho),s=t?It.tall:It.wide,o=e.createVertexArray();return e.bindVertexArray(o),te(e,e.createBuffer(),0,[4,1],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s.flat()),e.STATIC_DRAW),e.bindVertexArray(null),{ready:i.ready,draw(n){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(o),i.use({...n,sails:a,cape:c}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,s.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var Ft=48,fo=`#version 300 es
precision highp float;
layout(location = 0) in vec4 one; // how far down, which light, how far to the side, a random number
layout(location = 1) in vec3 two; // strength, two random numbers

uniform float seconds, ratio, crop, waterline;
uniform float shore[${Ft}]; // where the beach meets the water, from the horizon down
uniform vec2 pan;
uniform vec4 colors[2];

out vec2 at;
out vec4 color;
out vec3 character;
out vec2 screen;

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .9999) * ${Ft-1}.;
  int i = int(place);
  return mix(shore[i], shore[i + 1], fract(place));
}

void main() {
  at = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  character = vec3(one.w, two.yz);
  float scale = .03 * exp(one.x * log((1.03 - waterline) / .03));
  vec2 place = vec2(one.y + one.z * (.35 + scale * 2.6) / ratio, waterline + scale - .03);
  float glint = sin(seconds * (.5 + two.y * 1.1) + one.w * 40.);
  float strength = two.x * smoothstep(.05, .75, glint) * smoothstep(.0, .05, place.x - shoreAt(place.y));
  vec2 size = (vec2(.0032, .0009) + scale * vec2(.052, .0095)) * (.6 + .8 * two.z) * (.6 + .4 * strength);
  color = mix(colors[0], colors[1], two.z);
  color.a *= min(1., strength);
  size = max(size, vec2(.0016, .0009));
  vec2 point = place * vec2(ratio, 1.) + at * size;
  screen = vec2(point.x / ratio, point.y);
  vec2 shown = screen - pan;
  gl_Position = strength > .02 ? vec4(shown.x * 2. - 1., 1. - (shown.y - crop) / (1. - crop) * 2., 0., 1.) : vec4(2., 2., 0., 1.);
}`,uo=`#version 300 es
precision mediump float;
in vec2 at;
in vec4 color;
in vec3 character;
in highp vec2 screen;
uniform sampler2D paper;
uniform sampler2D mask;
uniform highp float ratio, grain;
out vec4 result;
void main() {
  // the hairs of the brush leave lines, and run dry at the end
  float hairs = texture(paper, vec2(at.x * .012 + character.x, at.y * .055 + character.y)).r;
  float tooth = texture(paper, vec2(screen.x, screen.y / ratio) * grain).r;
  float edge = 1. - abs(at.y) - (hairs - .3) * .55;
  float ends = 1. - abs(at.x + (hairs - .5) * .5);
  float shape = smoothstep(0., .45, edge) * smoothstep(0., .5, ends);
  shape *= smoothstep(.22, .55, tooth + color.a * .35);
  result = vec4(color.rgb, shape * color.a * (1. - texture(mask, screen).r));
}`,ue=(e,t)=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255,t],mo={morning:[ue(16772292,.75),ue(16768164,.7)],night:[ue(15775589,.6),ue(16767900,.6)]},po={morning:{foamColor:ue(16775920,.94),shadeColor:ue(7315360,.38),sheetColor:ue(12898248,.5)},night:{foamColor:ue(8886210,.55),shadeColor:ue(1189447,.5),sheetColor:ue(3491438,.5)}};function tt({sea:e,time:t,isTall:a}){return{shore:new Float32Array(e.shore),waveGap:a?1:1.55,...po[t]}}function ot(e,{sea:t,time:a}){let c=F(e,fo,uo),i=[],s=(...f)=>i.push(f),{random:o}=Math;for(let[f,p]of t.lights){let y=a==="morning"?420:p>1?80:14*p+4,A=a==="morning"?1:p>1?.8:.28+p*.3;for(let B=0;B<y;B++){let N=o()*A,I=(o()+o()+o()-1.5)*(a==="morning"?.17:p>1?.045:.028);s(N,f,I,o(),Math.min(1,p)*(1-.75*N/A)*(.6+.4*o())*(1-Math.abs(I)*(a==="morning"?2.5:9)),o(),o())}}let n=e.createVertexArray();e.bindVertexArray(n),te(e,e.createBuffer(),0,[4,3],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(i.flat()),e.STATIC_DRAW),e.bindVertexArray(null);let d={shore:new Float32Array(t.shore),colors:new Float32Array(mo[a].flat())};return{ready:c.ready,draw(f){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(n),c.use({...f,...d}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var kt={wide:{ratio:2560/1250,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:625,flightHeight:.5,imageWidth:2560,sun:[.755,.547]},tall:{ratio:1100/1340,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:766,flightHeight:.52,imageWidth:1100,sun:[.8,.547]}},Ot=16,vo=90,zt=(()=>{let e=[1,0,0,0],t=[-1.15,0,0,0],i=[e,[.1,0,.17,0],t,e,[.2,0,-.17,0],t];for(let s of[-1,1]){let o=[.55,s*.12,.05,0],n=[-.3,s*.12,-.05,0],d=[.72,s*.9,.1,.45],f=[.16,s*.85,0,.42],p=[-.3,s*2.05,.06,1.15];i.push(o,d,n,d,f,n,d,p,f),i.push([-.2,s*.02,0,0],[-1.3,s*.2,0,0],t)}return new Float32Array(i.flat())})(),wo=zt.length/4,Gt=`
precision highp float;
layout(location = 1) in vec3 position;
layout(location = 2) in vec3 velocity;
layout(location = 3) in float roll;
layout(location = 4) in vec3 character; // size, wing phase, wing speed

uniform vec2 toScreen;    // painting widths and heights per unit
uniform float crop;       // the top part of the painting that isn't visible
uniform float behind;     // seconds until this position is reached
uniform float birdSize;
uniform vec2 pan;
uniform float waterline;

vec2 project(vec3 world, float depth) {
  return vec2(
    .5 + world.x * depth * toScreen.x,
    waterline - (world.y - ${Ot}.) * depth * toScreen.y) - pan * 1.5 * depth;
}

vec4 onScreen(vec2 at) {
  return vec4(at.x * 2. - 1., 1. - (at.y - crop) / (1. - crop) * 2., 0., 1.);
}

// far birds dissolve in the haze
float inkOf(vec3 world) {
  return mix(1., .42, smoothstep(780., 1250., world.z)) * mix(.82, 1., fract(character.y));
}
`,xo=`#version 300 es
${Gt}
layout(location = 0) in vec4 point; // see BIRD
uniform float seconds;
uniform vec2 paperScale;
out vec2 onPaper;
out float strength;

void main() {
  vec3 forward = normalize(velocity);
  vec3 right = normalize(cross(vec3(0., 1., 0.), forward));
  vec3 up = cross(forward, right);
  vec3 rolledRight = right * cos(roll) - up * sin(roll);
  vec3 rolledUp = up * cos(roll) + right * sin(roll);

  // a few beats, then a short glide
  float cycle = seconds * character.z + character.y;
  float beating = smoothstep(-.75, -.25, sin(cycle * .13 + character.y * 7.));
  float wing = mix(.25, sin(cycle), beating);
  float narrow = 1. - .22 * point.w * (1. - abs(wing)) * (1. - beating);

  vec3 world = position - velocity * behind + birdSize * character.x * (
    forward * (point.x + point.w * wing * .3) +
    rolledRight * point.y * narrow +
    rolledUp * (point.z + point.w * wing * .95 + abs(point.y) * .12));

  vec2 at = project(world, ${900}. / world.z);
  onPaper = at * paperScale;
  strength = inkOf(world);
  gl_Position = onScreen(at);
}`,yo=`#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`,bo=`#version 300 es
${Gt}
uniform highp float mirrored;
uniform float top; // how high the birds fly
out vec2 dab;
out float strength;

void main() {
  dab = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vec3 world = position - velocity * behind;
  float depth = ${900}. / world.z;
  vec2 size = vec2(20.);
  strength = inkOf(world) * 24.; // the same amount of ink, over a larger area
  if (mirrored > .5) {
    float height = max(0., world.y);
    size = vec2(9. + height * depth * .03, 8. + height * depth * .08);
    strength *= .21 * smoothstep(top * 1.15, top * .2, height);
    world.y *= -.62;
  }
  strength /= size.x * size.y;
  gl_Position = onScreen(project(world, depth) + dab * size * toScreen);
}`,Ao=`#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`,So=`#version 300 es
${ke}
uniform vec4 sun;
void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec2 fromSun = square - vec2(sun.x * ratio, sun.y);
  float across = atan(fromSun.x, abs(fromSun.y) + .25); // the light fans out from the sun
  float beams = texture(clouds, vec2(across * .42 - seconds * .0022, seconds * .0011)).r * .65
    + texture(clouds, vec2(across * 1.1 + seconds * .0031, .4)).g * .35;
  float shine = smoothstep(.47, .72, beams) * smoothstep(1.3, .1, length(fromSun));
  float shade = smoothstep(.5, .75, texture(clouds, square * vec2(.36, .5) + vec2(-seconds * .0038, 0.)).b);
  result = vec4(shine, shade, mistOver(at), 1.);
}`,Eo=`#version 300 es
${Ke}
${je}
${Ze}
uniform sampler2D dabs; // see DABS_VERTEX

void main() {
  vec2 at = onPainting();
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);
  vec3 masks = texture(mask, near).rgb;
  vec3 lit = texture(light, onLayer(at)).rgb * masks.b;

  vec3 color = texture(painting, near).rgb;

  if (masks.r > 0.) {
    color = mix(color, addGrain(texture(skyNow, onLayer(at + pan * SKY_PAN)).rgb, bumps), masks.r);
  }

  if (masks.g > 0.) {
    Sea sea = seaAt(at);
    vec2 ripple = waterRipple(sea);
    vec3 rings = ringsAt(sea, bumps);
    ripple = (ripple + rings.xy) * smoothstep(.6, 1., textureLod(mask, near, 3.).g);
    vec3 surface = waterAt(near + ripple);

    // reflections of the birds, broken up by the water
    float bands = noiseOn(sea, vec2(.55, 2.1), vec2(-.008, .030)).g;
    float shift = noiseOn(sea, vec2(.10, 1.1), vec2(.005, -.019)).r - .5;
    float mirrored = texture(dabs, onLayer(at + vec2(shift * (.004 + sea.below * .16) / ratio, ripple.y * 1.5))).g;
    mirrored = 1. - exp(-mirrored * 5.);
    mirrored *= mix(1., smoothstep(.68, .38, bands), .3 + sea.below * 2.2);
    surface *= mix(vec3(1.), vec3(.60, .55, .66), mirrored);

    // the odd glint where a ripple catches the sun
    float bright = smoothstep(.70, .90, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .985, .95), waterGlints(sea, bumps) * bright * (.8 - sea.below * 2.));
    surface = rings.z > 0. ? mix(surface, vec3(1., .985, .94), min(.8, rings.z * 1.1)) : surface * (1. + rings.z * vec3(.42, .34, .28));
    color = mix(color, surface, masks.g);
  }
  if (at.y > waterline) color = mix(color, paintSurf(color, near, bumps), (1. - masks.r) * mix(.45, 1., masks.b));

  color = 1. - (1. - color) * (1. - vec3(1., .86, .6) * lit.r * .17);
  color *= 1. - vec3(.075, .07, .04) * lit.g * (1. - masks.r * .8);
  color = mix(color, vec3(.985, .945, .885), lit.b * .22);

  // a soft wash around the flock, as if it were painted wet
  float wash = texture(dabs, onLayer(at)).r;
  color *= mix(vec3(1.), vec3(.74, .71, .80), smoothstep(0., 1.5, wash) * .55);

  result = vec4(color, 1.);
}`,Ro=Math.PI*2,go=()=>new Promise(e=>setTimeout(e));async function Ct(e,{isTall:t,images:a,birdCount:c,sea:i}){let{canvas:s}=e,o=t?kt.tall:kt.wide,{ratio:n,grain:d}=o,f=i.horizon,p=[...o.sun,.03,.14],y=c??o.birds,A=o.unitsPerHeight*n/2,B=o.unitsPerHeight*o.flightHeight,N={birds:F(e,xo,yo),dabs:F(e,bo,Ao),sky:F(e,null,qe),light:F(e,null,So),scene:F(e,null,Eo)},I=ot(e,{sea:i,time:"morning"}),k=tt({sea:i,time:"morning",isTall:t}),ee=Je({sea:i,ratio:n}),{clouds:ve,paper:me}=await et(e);await Promise.all([...Object.values(N),I].map(m=>m.ready()));let[_,_e,Me]=a.map(m=>Qe(e,m)),oe=Pt(e,{isTall:t,picture:Me,cape:i.cape});await oe.ready();let $=fe(e),re=fe(e),M=fe(e),D=Lt({birds:y,half:A,top:B,isTall:t});for(let m=0;m<vo;m++)D.step(),m%3===2&&await go();let Le=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,Le),e.bufferData(e.ARRAY_BUFFER,zt,e.STATIC_DRAW);let O=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,O),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:y},()=>[.72+Math.random()**2*.6,Math.random()*Ro,11+Math.random()*4]).flat()),e.STATIC_DRAW);let U=Array.from({length:3},()=>{let m=e.createVertexArray(),T=e.createBuffer();return e.bindVertexArray(m),te(e,Le,0,[4]),te(e,T,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,D.state,e.DYNAMIC_DRAW),te(e,O,4,[3],!0),e.bindVertexArray(null),{birds:m,positions:T}}),ae=0,z,G,E,q=0,g=0,V=0,Ne=[0,0],se=m=>[m.x/z,E+m.y/G*(1-E)],Ie=m=>({x:(m.x/z-.5)*A*2,y:(f-E-m.y/G*(1-E))*o.unitsPerHeight+Ot});return{resize(m){z=s.offsetWidth,G=s.offsetHeight,E=1-G/(z/n),this.setSharpness(m)},setSharpness(m){s.width=Math.round(z*m),s.height=Math.round(G*m),re.resize(s.width/2,s.height/2);let T=Math.min(1,(t?260:640)/s.width);$.resize(s.width*T,s.height*T),M.resize(s.width*T/2,s.height*T/2),V=0},step(m){q+=m/1e3,ee.step(m),g=Math.min(g+m/1e3,Ce*3);let T=!1;for(;g>=Ce;)D.step(),g-=Ce,T=!0;T&&(ae=(ae+1)%U.length,e.bindBuffer(e.ARRAY_BUFFER,U[ae].positions),e.bufferSubData(e.ARRAY_BUFFER,0,D.state,0,D.count*it))},draw(){let m={clouds:ve,paper:me,crop:E,pan:Ne,seconds:q,ratio:n,grain:d,waterline:f,sun:p,painting:_,mask:_e},T={...m,top:B,toScreen:[1/(A*2),1/o.unitsPerHeight],behind:Ce-g,birdSize:o.birdSize,paperScale:[d,d/n]};(V===0||V%4===1)&&re.draw(()=>{N.sky.use({...m,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(V===0||V%4===3)&&M.draw(()=>{N.light.use(m),e.drawArrays(e.TRIANGLES,0,3)}),V++,e.bindVertexArray(U[ae].birds),e.enable(e.BLEND),$.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let ne of[0,1])N.dabs.use({...T,mirrored:ne}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,D.count)}),e.viewport(0,0,s.width,s.height),e.disable(e.BLEND),N.scene.use({...m,...k,...ee.view,detail:Math.max(0,Math.log2(o.imageWidth/s.width)),pixels:s.width/n,skyNow:re.texture,light:M.texture,dabs:$.texture}),e.drawArrays(e.TRIANGLES,0,3),I.draw(m),oe.draw(m),e.bindVertexArray(U[ae].birds),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),N.birds.use(T),e.drawArraysInstanced(e.TRIANGLES,0,wo,D.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(m,T){Ne=[m,T]},setPointer(m){D.setPointer(m&&Ie(m)),ee.follow(m&&se(m))},touch(m){let[T,ne]=se(m),r=Ie(m);ne<f||D.hasBirdsAt(r)?D.touch(r):ee.add(T,ne)},thin:D.thin}}var Bt=[[1,0],[2,1],[0,2],[1,2],[2,2]],Ut=[[1,0],[2,0],[0,1],[1,1],[1,2]];function Vt(e,t){let a=Uint8Array.from({length:e*t},()=>Math.random()<.2?1:0),c=new Uint8Array(a.length),i=0,s=(n,d)=>(d+t)%t*e+(n+e)%e;function o(){i=0;for(let n=0;n<t;n++)for(let d=0;d<e;d++){let f=0;for(let y=-1;y<=1;y++)for(let A=-1;A<=1;A++)(A||y)&&(f+=a[s(d+A,n+y)]);let p=n*e+d;c[p]=f===3||f===2&&a[p]?1:0,i+=c[p]}[a,c]=[c,a]}for(let n=0;n<40;n++)o();return{step:o,isAlive:n=>a[n]===1,get density(){return i/a.length},add(n,d,f){for(let[p,y]of n)a[s(d+p,f+y)]=1}}}var Ht={wide:{ratio:2560/1700,grain:2560/256,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},Re=.19,lt=.62,To=1.15,_o=1.5,ht=4,Mo=`#version 300 es
precision highp float;
layout(location = 0) in vec4 place;  // position on the painting, brightness, variation
layout(location = 1) in vec4 life;   // see FLOATS_PER_STAR

uniform float seconds;
uniform float phase;     // between two generations, from 0 to 1
uniform float cell;      // the width of one cell, as a part of the painting
uniform float starSize;
uniform float ratio;
uniform vec4 hand;       // where the pointer is, and how much the stars around it brighten

out vec2 at;
out vec4 light;          // premultiplied colour of the glow, and how much of it there is
out float heart;

void main() {
  at = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  float vary = place.w;

  // every star has its own moment to appear or go out
  float turn = smoothstep(0., .45, phase - vary * .55);
  float sinceLit = seconds - life.w;
  float presence = mix(life.x, life.y, turn) * smoothstep(0., .5, sinceLit);
  float justLit = exp(-max(0., sinceLit) * 1.6);
  float old = min(1., life.z / 14.);
  float twinkle = .86 + .14 * sin(seconds * (1. + vary * 2.) + vary * 40.);
  vec2 fromHand = (place.xy - hand.xy) * vec2(ratio, 1.) / .13;
  float near = hand.z * exp(-dot(fromHand, fromHand));
  float strength = presence * place.z * twinkle * (1. - .36 * old) * (1. + near * .7);

  vec3 warm = vec3(1., .933, .769), amber = vec3(1., .812, .541), cool = vec3(.663, .776, 1.);
  light = vec4(mix(vary > .6 ? amber : warm, cool, smoothstep(.3, .7, old)), 1.) * min(1., strength * (1. + justLit * .5));
  heart = strength * (1. - .25 * old);

  float size = cell * starSize * (.75 + .75 * vary * vary) * (.6 + .4 * presence) * (1. - .28 * old) * (1. + justLit * .6 + near * .35);
  vec2 center = place.xy + at * size * vec2(.5, .5 * ratio);
  gl_Position = strength > .01 ? vec4(center.x * 2. - 1., 1. - center.y * 2., 0., 1.) : vec4(2., 2., 0., 1.);
}`,Lo=`#version 300 es
precision highp float;
in vec2 at;
in vec4 light;
in float heart;
out vec4 color;
void main() {
  float distance = length(at);
  float glow = .62 * exp(-distance * distance * 14.) + .20 * exp(-distance * distance * 3.6);
  glow *= smoothstep(1., .7, distance);
  // the heart is a dab of white, a little squarer than a circle
  float dab = smoothstep(.30, .16, pow(dot(pow(abs(at), vec2(2.6)), vec2(1.)), 1. / 2.6) * 1.35);
  color = light * glow;
  color = color * (1. - dab * heart * .92) + vec4(1., .99, .955, 1.) * dab * heart * .92;
}`,No=`#version 300 es
precision highp float;
layout(location = 0) in vec4 place; // position on the painting, brightness, variation
uniform float seconds;
uniform float pixels;               // per CSS pixel
out vec4 light;
void main() {
  gl_Position = vec4(place.x * 2. - 1., 1. - place.y * 2., 0., 1.);
  gl_PointSize = max(1.5, (.9 + pow(place.w, 5.) * 2.6) * pixels);
  float twinkle = .75 + .25 * sin(seconds * (.6 + place.w * 1.7) + place.w * 90.);
  light = vec4(fract(place.w * 7.) < .3 ? vec3(1., .914, .769) : vec3(.902, .933, 1.), 1.) * place.z * twinkle;
}`,Io=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`,Po=`#version 300 es
precision highp float;
uniform vec4 path;     // from and to, on the painting
uniform float progress;
uniform float thickness;
uniform float ratio;
out vec2 at;           // along the tail (0 is the head) and across it
void main() {
  at = vec2(gl_VertexID >> 1, (gl_VertexID & 1) * 2 - 1);
  vec2 from = path.xy * vec2(ratio, 1.), to = path.zw * vec2(ratio, 1.);
  float eased = 1. - (1. - progress) * (1. - progress);
  float tail = max(0., eased - .55 * sin(progress * 3.1416) - .02);
  vec2 along = normalize(to - from);
  vec2 position = mix(from, to, mix(eased, tail, at.x)) - along * (at.x * 2. - 1.) * thickness;
  position += vec2(-along.y, along.x) * at.y * thickness;
  gl_Position = vec4(position.x / ratio * 2. - 1., 1. - position.y * 2., 0., 1.);
}`,Fo=`#version 300 es
precision highp float;
in vec2 at;
uniform float strength;
out vec4 color;
void main() {
  float tail = pow(1. - at.x, 1.8);
  float width = mix(.05, .28, tail);
  float line = exp(-at.y * at.y / (width * width) * 2.) * tail;
  float glow = exp(-at.y * at.y * 7.) * tail * tail * .35;
  color = vec4(1., .95, .84, 1.) * (line + glow) * strength * smoothstep(1., .85, abs(at.y));
}`,Yt=`
uniform sampler2D stars; // premultiplied, with blurred versions
uniform float softness;  // how much to blur them for the same look at any sharpness

vec4 starsAt(vec2 at, float blur) {
  return textureLod(stars, onLayer(at), max(0., softness + blur));
}
`,ko=`#version 300 es
${ke}
${Yt}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, 1.);
}`,Do=`#version 300 es
${ke}
${Yt}
uniform sampler2D mask;
const float SQUASH = .55; // the sea shows more sky than a mirror would

void main() {
  float below = max(0., uv.y - waterline + .012);
  vec2 source = vec2(uv.x, waterline - (uv.y - waterline) / SQUASH);
  vec3 shine = vec3(0.);
  for (int i = -4; i <= 4; i++) {
    float along = float(i) / 4.;
    vec2 from = source + vec2(0., along * (.012 + below * .42));
    shine += starsAt(from, .4 + below * 5.).rgb * textureLod(mask, from + pan, 1.).r * (1.15 - abs(along));
  }
  float glow = dot(starsAt(vec2(source.x, source.y - .05), 5.).rgb, vec3(.33));
  result = vec4(shine * .30, glow * .28);
}`,Oo=`#version 300 es
${Ke}
${je}
${Ze}
uniform vec4 couple;   // where they sit, their size, and how much a shooting star lights them up
uniform vec2 landing;  // where it went out
uniform vec4 tail;     // of the cat: where it starts, its size, and how much the cat is enjoying itself
uniform sampler2D stars;
uniform sampler2D mirror; // see MIRROR_FRAGMENT

void main() {
  vec2 at = uv;
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);

  // a cat that is petted leans over
  if (tail.w > 0.) {
    vec2 onCat = (near - tail.xy) * vec2(ratio, 1.) / tail.z;
    float up = clamp(-onCat.y / 1.8, 0., 1.);
    near.x += tail.w * (.30 + .10 * sin(seconds * 3.4)) * up * up * smoothstep(1.45, .8, abs(onCat.x - .15)) * smoothstep(-3.2, -2.2, onCat.y) * tail.z / ratio;
  }

  // now and then it moves the end of its tail
  vec2 onTail = (near - tail.xy) * vec2(ratio, 1.) / tail.z;
  float far = clamp(-onTail.x / .75, 0., 1.2);
  float swing = sin(seconds * 2.6) * smoothstep(.1, .8, sin(seconds * .43) + sin(seconds * .29) + tail.w * 2.);
  near.y += swing * far * far * .22 * tail.z * smoothstep(-1.15, -.85, onTail.x) * smoothstep(.75, .45, abs(onTail.y));

  vec3 masks = texture(mask, near).rgb;
  vec3 lit = texture(light, onLayer(at)).rgb;
  vec3 color = texture(painting, near).rgb * (1. - vec3(.048, .051, .060) * (1. - masks.r)); // a little darker than painted, for the stars

  if (masks.r > 0.) {
    // the dusk, still wet and slowly running
    vec3 sky = addGrain(texture(skyNow, onLayer(at + pan * SKY_PAN)).rgb, bumps);
    color = mix(color, sky, masks.r * smoothstep(.10, .17, at.y));
  }

  if (masks.g > 0.) {
    Sea sea = seaAt(at);
    vec2 ripple = waterRipple(sea);
    vec3 rings = ringsAt(sea, bumps);
    ripple = (ripple + rings.xy) * smoothstep(.6, 1., textureLod(mask, near, 3.).g);
    vec3 surface = waterAt(near + ripple);

    // the light of the stars on the water, broken up by the ripples
    float bands = noiseOn(sea, vec2(.8, 2.6), vec2(-.010, .040)).g;
    float shift = noiseOn(sea, vec2(.10, 1.3), vec2(.005, -.023)).r - .5;
    vec4 shine = texture(mirror, onLayer(at + vec2((shift * (.004 + sea.below * .34) + ripple.x) / ratio, ripple.y * 1.3)));
    float broken = mix(1., smoothstep(.36, .66, bands) * 1.6, .35 + sea.below * 2.);
    surface = 1. - (1. - surface) * (1. - min((shine.rgb * broken + shine.a) * vec3(1., .87, .68), .8));
    float dusk = smoothstep(.40, .62, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .90, .80), waterGlints(sea, bumps) * dusk * .55);
    surface += rings.z > 0. ? rings.z * vec3(.30, .34, .40) : rings.z * surface * .45;
    color = mix(color, surface, masks.g);
  }
  if (at.y > waterline) color = mix(color, paintSurf(color, near, bumps), (1. - masks.r) * smoothstep(1., .93, at.y) * masks.b);

  color += color * lit * (1. - masks.r) * (1. - masks.g) * 1.5;
  // for a moment the two of them catch the light of a shooting star, most of all on the side that faces it
  if (couple.w > 0.) {
    vec2 aside = (near - couple.xy) * vec2(ratio, 1.) / (couple.z * 4.2);
    vec2 toStar = normalize((landing - couple.xy) * vec2(ratio, 1.)) * vec2(1. / ratio, 1.);
    float figure = (1. - masks.b) * (1. - masks.r);
    float side = clamp(texture(mask, near + toStar * couple.z * .16).b - masks.b, 0., 1.);
    float gleam = couple.w * exp(-dot(aside, aside));
    color += gleam * (figure * color * .32 + side * vec3(.36, .32, .25) + (1. - figure) * (1. - masks.g) * (1. - masks.r) * color * .20);
  }

  if (masks.r > 0.) {
    vec4 star = textureLod(stars, onLayer(at + pan * SKY_PAN), 0.) * masks.r;
    color = color * (1. - star.a) + star.rgb;
  }
  result = vec4(color, 1.);
}`,Q=(e,t)=>e+Math.random()*(t-e),de=(e,t,a)=>Math.max(t,Math.min(a,e));async function Wt(e,{isTall:t,images:a,sea:c}){let{canvas:i}=e,s=t?Ht.tall:Ht.wide,{columns:o,ratio:n}=s,d=c.horizon,f=1/o,p=f*n,y=Math.floor((lt-Re)/p),A={stars:F(e,Mo,Lo),faintStars:F(e,No,Io),shootingStar:F(e,Po,Fo),sky:F(e,null,qe),light:F(e,null,ko),mirror:F(e,null,Do),scene:F(e,null,Oo)},B=ot(e,{sea:c,time:"night"}),N=tt({sea:c,time:"night",isTall:t}),I=Je({sea:c,ratio:n}),{clouds:k,paper:ee}=await et(e);await Promise.all([...Object.values(A),B].map(l=>l.ready()));let[ve,me]=a.map(l=>Qe(e,l)),_=fe(e),_e=fe(e,{blurs:!0}),Me=fe(e),oe=fe(e),$=Vt(o,y),re=o*y,M=new Float32Array(re*ht).fill(-100),D=new Float32Array(Array.from({length:re},(l,u)=>{let w=(u%o+.5+Q(-.17,.17))*f,x=Re+(Math.floor(u/o)+.5+Q(-.17,.17))*p;return[w,x,de((x-Re+.01)/.15,0,1),Math.random()]}).flat()),Le=new Float32Array(Array.from({length:s.faint},()=>{let l=Math.random(),u=Math.random()<.5?.47-(l-.3)*.45+Q(-.06,.06)+Q(-.06,.06):Q(.17,.62);return[l,u,de((u-.17)/.15,0,1)*Q(.25,.85),Math.random()]}).flat()),O=e.createVertexArray();e.bindVertexArray(O),te(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,D,e.STATIC_DRAW);let U=e.createBuffer();te(e,U,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,M,e.DYNAMIC_DRAW);let ae=e.createVertexArray();e.bindVertexArray(ae),te(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,Le,e.STATIC_DRAW),e.bindVertexArray(null);let z,G,E,q=0,g=0,V=1,Ne=[0,0],se=[],Ie=5,m=[.7,.4],T=0,ne=0,r=[0,0,0,0],v=!1,b=null,S=0,C=-100;function h({isNewGeneration:l}){for(let u=0,w=0;u<re;u++,w+=ht){let x=$.isAlive(u)?1:0;if(l){let P=Math.max(0,M[w+1]);M[w+2]=P&&x?Math.max(0,M[w+2])+1:0,M[w]=P}M[w+1]=x}e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferSubData(e.ARRAY_BUFFER,0,M)}function R(){$.step(),$.density<.05&&$.add(Bt,Math.floor(Q(0,o)),Math.floor(Q(0,y))),h({isNewGeneration:!0})}function H(l,u,w){$.add([[0,0]],l,u);let x=(u*o+(l+o)%o)*ht;M[x]=1,M[x+2]=0,M[x+3]=w}let j=(l,u)=>[de(Math.floor(l/f),0,o-1),de(Math.floor((u-Re)/p),0,y-1)];function we(l,u,w=g){let[x,P]=j(l,u);for(let[W,K]of Ut)H(x-1+W,de(P-1,0,y-3)+K,w);h({isNewGeneration:!1})}function xe(l,u,w=Q(1.1,1.5)){let x=l<.3?!1:l>.7?!0:Math.random()<.5,P=Math.min(Q(.28,.42)*(t?.8:1),(u-Re+.05)/.6),W=l+(x?-1:1)*P/Math.max(1,n)*1.1;se.push({path:[W,u-P*.6,l,u],startedAt:g,lasts:w}),Ie=g+Q(14,26)}let ye=()=>xe(Q(.36,.68),Q(.42,.53));function Y(){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(ae),A.faintStars.use({seconds:g,pixels:E*(t?.9:Math.max(.8,z/1280))}),e.drawArrays(e.POINTS,0,s.faint),e.bindVertexArray(O),A.stars.use({seconds:g,phase:V,cell:f,ratio:n,starSize:s.starSize,hand:r}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,re),e.bindVertexArray(null);for(let{path:l,startedAt:u,lasts:w}of se){let x=de((g-u)/w,0,1);A.shootingStar.use({path:l,progress:x,ratio:n,thickness:t?.006:.008,strength:Math.min(1,x*6)*Math.min(1,(1-x)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}h({isNewGeneration:!0}),R();let L=l=>[l.x/z,l.y/G];function Pe(l,[u,w],x){return Math.hypot(l.x-u*z,l.y-w*G)<Math.max(22,x*G)}return{resize(l){z=i.offsetWidth,G=i.offsetHeight,this.setSharpness(l)},setSharpness(l){i.width=Math.round(z*l),i.height=Math.round(G*l),_.resize(i.width/2,i.height/2),E=Math.min(l,_o),_e.resize(z*E,G*E);let u=Math.min(1,(t?220:480)/i.width);oe.resize(i.width*u,i.height*u),Me.resize(i.width*u/2,i.height*u/2),q=0},step(l){g+=l/1e3,V+=l/1e3/To,b||g<S?V=Math.min(V,1):V>=1&&(V%=1,R());for(let u of se)u.hasLanded||g<u.startedAt+u.lasts*.8||(u.hasLanded=!0,m=u.path.slice(2),T=1,we(...m));se=se.filter(({startedAt:u,lasts:w})=>g<u+w),!se.length&&g>Ie&&ye(),T*=Math.exp(-l/1100),ne+=(T-ne)*(1-Math.exp(-l/130)),r[2]+=((v?1:0)-r[2])*(1-Math.exp(-l/260)),I.step(l)},draw(){let l={clouds:k,paper:ee,mask:me,seconds:g,pan:Ne,ratio:n,grain:s.grain,waterline:d,crop:0,painting:ve,sun:[0,2,0,.01],stars:_e.texture,softness:Math.log2(z*E/s.softAt)},u=q++===0;_e.draw(Y),(u||q%4===1)&&_.draw(()=>{A.sky.use({...l,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(u||q%4===3)&&Me.draw(()=>{A.light.use(l),e.drawArrays(e.TRIANGLES,0,3)}),(u||q%2===0)&&oe.draw(()=>{A.mirror.use(l),e.drawArrays(e.TRIANGLES,0,3)});let w=g-C,x=de(w/.5,0,1)*de((3.4-w)/1.2,0,1);e.viewport(0,0,i.width,i.height),A.scene.use({...l,...N,...I.view,tail:[...c.tail,x*x*(3-2*x)],landing:m,couple:[...c.couple,ne>.004?ne:0],detail:Math.max(0,Math.log2(s.imageWidth/i.width)),pixels:i.width/n,skyNow:_.texture,light:Me.texture,mirror:oe.texture}),e.drawArrays(e.TRIANGLES,0,3),B.draw(l)},setPan(l,u){Ne=[l,u]},setPointer(l){v=!!l,I.follow(l&&L(l)),l&&(r=[...L(l),r[2],0])},drag(l,{isStill:u=!1}={}){let[w,x]=L(l);if(!b&&(x<Re||x>lt))return;let[P,W]=j(w,x),[K,he]=b??[P,W],Fe=Math.max(1,Math.abs(P-K),Math.abs(W-he));if(!(b&&P===K&&W===he)){for(let Z=1;Z<=Fe;Z++)H(Math.round(K+(P-K)*Z/Fe),Math.round(he+(W-he)*Z/Fe),u?g-1:g);b=[P,W],h({isNewGeneration:!1})}},release(){b&&(S=g+.9),b=null},touch(l,{isStill:u=!1}={}){let[w,x]=L(l),[P,W,K]=c.tail;if(u)x>Re&&x<d&&we(w,x,g-1);else if(Pe(l,[P+.2*K/n,W-.9*K],K*1.4)){let he=g-C;he>.5&&(C=g-.5*de((3.4-he)/1.2,0,1))}else Pe(l,c.couple,c.couple[2]*2)?ye():x<d?xe(w,de(x,Re+.05,lt),.95):I.add(w,x)}}}var Xt={"morning-wide":{horizon:.635,shore:[.07,.0741,.0813,.0905,.1012,.1135,.127,.1419,.1576,.1737,.1902,.2071,.2246,.2433,.2627,.2829,.3037,.3252,.3483,.3726,.3963,.4195,.4416,.4638,.4875,.512,.5367,.5619,.5875,.6139,.6411,.668,.6951,.7232,.7521,.7814,.8118,.8445,.8792,.9143,.9495,.9845,1.0204,1.0567,1.0917,1.126,1.1602,1.1943],lights:[[.755,4]],cape:.445},"morning-tall":{horizon:.635,shore:[.05,.054,.0611,.0701,.0809,.0934,.1077,.1236,.1401,.1563,.1724,.1882,.2046,.2226,.2416,.2615,.2821,.3034,.3281,.3547,.3792,.4014,.4202,.4384,.4599,.4823,.5049,.5278,.551,.5756,.6016,.6263,.6506,.677,.7047,.733,.7633,.7988,.8387,.879,.9191,.9581,.9988,1.04,1.0776,1.1127,1.1471,1.1807],lights:[[.8,4]],cape:.62},"night-wide":{horizon:.625,shore:[.07,.0785,.0901,.1033,.1178,.1334,.15,.1677,.1865,.2056,.2244,.2431,.2616,.2805,.3003,.3208,.3417,.3629,.3848,.4088,.4332,.4561,.4776,.4971,.5173,.5391,.5611,.5832,.6054,.628,.6516,.6751,.6978,.7213,.7457,.7706,.7961,.824,.855,.8865,.918,.9488,.9802,1.0121,1.0421,1.0705,1.0984,1.1258],lights:[[.3521,.63],[.0291,.64],[.1587,.37],[.1296,.72],[.1636,.35],[.2211,.43],[.3705,.36],[.2887,.48],[.2437,.84],[.0326,.6],[.4221,.48],[.2395,.36],[.0545,.37],[.4107,.36],[.1255,.55],[.3017,.46],[.2648,.36],[.3776,.37],[.2185,.54],[.3998,.72],[.026,.4],[.2673,.4],[.3053,.44],[.3009,.81],[.0803,.41],[.4016,.36],[.2348,.38],[.2216,.42],[.2628,.65],[.3364,.41],[.0597,.51],[.3581,.58],[.0231,.35],[.3361,.87],[.6,1.32],[.665,1.51],[.765,1.27],[.84,1.42],[.93,1.31]],tail:[.5104,.8511,.0215],couple:[.4607,.8167,.0215],cape:.47},"night-tall":{horizon:.625,shore:[.05,.0583,.0698,.0828,.0971,.1128,.1299,.1486,.1692,.1896,.2085,.2265,.2432,.2603,.2792,.2991,.3196,.3404,.3624,.3893,.4169,.4401,.4592,.4729,.488,.5069,.5258,.5445,.5633,.5827,.6044,.6256,.6442,.6645,.6871,.7104,.735,.7656,.8038,.843,.882,.9187,.9569,.9962,1.0302,1.0599,1.0882,1.1149],lights:[[.1129,.48],[.28,.46],[.4588,.41],[.4401,.49],[.185,.35],[.0206,.41],[.4908,.41],[.0217,.57],[.0958,.65],[.1271,.39],[.0836,.45],[.0086,.55],[.3724,.5],[.001,.45],[.0396,.36],[.3808,.48],[.3215,.84],[.043,.6],[.5568,.48],[.3159,.36],[.0719,.37],[.5417,.36],[.1655,.55],[.398,.46],[.3493,.36],[.4981,.37],[.2882,.54],[.5274,.72],[.0343,.4],[.3526,.4],[.4027,.44],[.397,.81],[.106,.41],[.5297,.36],[.7,1.28],[.765,1.42],[.83,1.26],[.9,1.36],[.965,1.28]],tail:[.4842,.8648,.0165],couple:[.3866,.8384,.0165],cape:.62}};var zo={wide:1.5,tall:2},Go=.7,Co={wide:2560,tall:1100},jt=[1,.8,.6],Bo=21,Uo=30,Vo=10,ft={x:.0045,y:.006},Ho=420,wt=matchMedia("(max-width: 760px)"),Zt=matchMedia("(prefers-reduced-motion: reduce)"),Te=[{name:"morning",create:Ct,antialias:!0},{name:"night",create:Wt,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),Ve=0,De=0,mt=0,ge=16,pt=0,$t=1/0,ut=!0,vt={x:0,y:0};function xt(){let e=wt.matches?"tall":"wide",t=Math.min(devicePixelRatio||1,zo[e],Co[e]/innerWidth);return Math.max(Math.min(t,Go),t*jt[Ve])}async function Yo(e){let{canvas:t,name:a,create:c,antialias:i}=e,s=wt.matches,o=t.getContext("webgl2",{alpha:!1,antialias:i,depth:!1,powerPreference:"low-power"});if(!o)return;let n=document.querySelector(".painting img"),{pathname:d,search:f}=new URL(n.currentSrc||n.src),p=d.endsWith(".avif")?"avif":"webp",y=`${a}-${s?"tall":"wide"}`,A=[`${y}.${p}`,`${y}-mask.webp`];a==="morning"&&A.push("boats.webp");let B=await Promise.all(A.map(I=>Nt(`/img/${I}${f}`))),N=await c(o,{isTall:s,images:B,sea:Xt[y]});for(let I of B)I.close();e.canvas===t&&(e.scene=N,N.resize(xt()),N.step(0),N.draw(),t.classList.add("ready"),yt())}function Wo(e){e.hasStarted=!0,Yo(e).catch(t=>console.warn(`The ${e.name} painting stays still.`,t))}function Jt(e){let{canvas:t}=e,a=t.cloneNode();a.classList.remove("ready"),eo.unobserve(t),t.replaceWith(a),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:a,scene:null,isVisible:!1,hasStarted:!1}),to(e)}function Qt(e){De=requestAnimationFrame(Qt);let t=Math.min(100,e-mt);mt=e,ge+=(Math.min(t,50)-ge)*.06;let a=Math.abs(t-ge)<ge*.3?ge:t;$o();for(let c of Te)!c.isVisible||!c.scene||(Xo(c,a),c.scene.step(a),c.scene.draw())}function Xo({canvas:e,scene:t,pan:a},c){let i=e.getBoundingClientRect(),s=Math.max(-1,Math.min(1,(innerHeight/2-(i.top+i.height/2))/innerHeight)),o=1-Math.exp(-c/Ho);a[0]+=(vt.x*ft.x-a[0])*o,a[1]+=(vt.y*ft.y*.5+s*ft.y-a[1])*o,t.setPan(a[0],a[1])}function yt(){let e=!Zt.matches&&Te.some(({isVisible:t,scene:a})=>t&&a);e&&!De?(mt=performance.now(),pt=0,De=requestAnimationFrame(Qt)):!e&&De&&(cancelAnimationFrame(De),De=0)}function qt(e){Ve=e;for(let{scene:t}of Te)t?.setSharpness(xt())}function $o(){if(!(!ut||++pt<Uo||ge<Bo)){if(pt=0,ge>$t*.93){ut=!1,qt(Ve-1);return}Ve<jt.length-1?($t=ge,qt(Ve+1)):ut=Te[0].scene?.thin()??!1}}function dt(e,t){let a=e.getBoundingClientRect();return{x:t.clientX-a.left,y:t.clientY-a.top}}var eo=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:a}of e){let c=Te.find(({canvas:i})=>i===t);c&&(c.isVisible=a)}yt()});function to(e){let{canvas:t}=e;eo.observe(t);let a=new IntersectionObserver(([{isIntersecting:o}])=>{o&&(a.disconnect(),e.canvas===t&&Wo(e))},{rootMargin:"100% 0%"});a.observe(t);let c=null,i=!1,s=(o,...n)=>{let d=!De;e.scene?.[o]?.(...n,{isStill:d}),d&&e.scene?.draw()};t.addEventListener("pointerdown",o=>{!o.isPrimary||o.button||(c=dt(t,o),i=!1)}),t.addEventListener("pointermove",o=>{if(!o.isPrimary)return;let n=dt(t,o);if(e.scene?.setPointer(n),!(!c||!e.scene?.drag)){if(!i){let d=Math.abs(n.x-c.x);if(d<Vo||d<Math.abs(n.y-c.y))return;i=!0,t.setPointerCapture(o.pointerId),s("drag",c)}s("drag",n)}});for(let o of["pointerleave","pointerup","pointercancel"])t.addEventListener(o,n=>{n.isPrimary&&(c=null,i&&e.scene?.release(),(o!=="pointerup"||n.pointerType!=="mouse")&&e.scene?.setPointer(null))});t.addEventListener("click",o=>{i||s("touch",dt(t,o)),i=!1}),t.addEventListener("webglcontextlost",()=>{e.canvas===t&&++e.losses<4&&Jt(e)})}for(let e of Te)to(e);var Kt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Kt){Kt=innerWidth;for(let{scene:e}of Te)e?.resize(xt()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(vt={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});wt.addEventListener("change",()=>Te.forEach(Jt));Zt.addEventListener("change",yt);
