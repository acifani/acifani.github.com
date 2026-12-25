var De=.03333333333333333,rt=7,ue=7,St=5,eo=5.6,He=64,to=52,oo=112,Et=20,Fe=22,Ee={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},ne={reach:165,spreads:420,push:750,lasts:3,birds:8,within:70,haste:70},ro=Math.PI*2,ke=(e,t,a)=>Math.max(t,Math.min(a,e)),ao=e=>{let t=ke(e,0,1);return t*t*(3-2*t)};function Rt({birds:e,half:t,top:a,isTall:l}){let c=new Float32Array(e*rt),[s,o,i,u,m,p,E,A,G,k,T,M]=Array.from({length:12},()=>new Float32Array(e)),le=new Int32Array(e*ue),re=new Uint8Array(e),ae=new Float32Array(ue),g=Array.from({length:3},()=>new Float32Array(He+1)),D=-t-120,de=480,se=Math.ceil((t*2+240)/Fe)+2,q=Math.ceil((a+90)/Fe)+2,he=Math.ceil(840/Fe)+2,_=new Int32Array(se*q*he+1),me=new Int32Array(e),pe=new Int32Array(e),N=e,K=40,ve=0,U=5,O=null,y=null;function W(r){let n=t*(l?.24:.46),v=Math.sin(r/15-.6)**3;return[n*Math.sin(r/5.9)+t*.1*Math.sin(r/2.5)-t*.06,a*(.54+.19*v+.07*Math.sin(r/3.6+1)),900+170*Math.sin(r/5+2)+40*Math.sin(r/1.9)]}function R(){let r=eo*(.68+.32*Math.sin(K/6.3));for(let n=0;n<=He;n++){let v=W(K-n/He*r);for(let x=0;x<3;x++)g[x][n]=v[x]}}function z(){R();for(let r=0;r<e;r++){T[r]=Math.random()**1.25*(He-1);let n=Math.floor(T[r]),v=20+(l?125:150)*Math.random()**1.6,x=Math.random()*ro,f=Math.random()*2-1,S=Math.sqrt(1-f*f)*v;E[r]=Math.cos(x)*S,A[r]=f*v*.5,G[r]=Math.sin(x)*S,s[r]=g[0][n]+E[r],o[r]=g[1][n]+A[r],i[r]=g[2][n]+G[r],u[r]=g[0][n]-g[0][n+1]+Math.random()-.5,m[r]=Math.random()-.5,p[r]=g[2][n]-g[2][n+1]+Math.random()-.5;let I=75/Math.hypot(u[r],m[r],p[r]);u[r]*=I,m[r]*=I,p[r]*=I,M[r]=Ee.rests}}function _e(){_.fill(0);for(let r=0;r<N;r++){let n=ke((s[r]-D)/Fe|0,1,se-2),v=ke((o[r]/Fe|0)+1,1,q-2),x=ke((i[r]-de)/Fe|0,1,he-2);me[r]=(x*q+v)*se+n,_[me[r]]++}for(let r=1;r<_.length;r++)_[r]+=_[r-1];for(let r=0;r<N;r++)pe[--_[me[r]]]=r}function V(r){let n=r*ue,v=0;for(let x=-1;x<=1;x++)for(let f=-1;f<=1;f++){let S=me[r]+(x*q+f)*se-1,I=_[S+3];for(let Q=_[S];Q<I;Q++){let ee=pe[Q],xe=s[ee]-s[r],be=o[ee]-o[r],B=i[ee]-i[r],H=xe*xe+be*be+B*B;if(v===ue&&H>=ae[ue-1]||ee===r)continue;let P=v<ue?v++:ue-1;for(;P>0&&ae[P-1]>H;)ae[P]=ae[P-1],le[n+P]=le[n+P-1],P--;ae[P]=H,le[n+P]=ee}}re[r]=v}function J(r){for(let n=0;n<re[r];n++)M[le[r*ue+n]]=0;M[r]=0}function we(r,n,v){let x=900/i[r];return Math.hypot(s[r]*x-n.x,o[r]*x-n.y)<v}function Me(){let r=De;K+=r,R(),_e();for(let f=ve%St;f<N;f+=St)V(f);ve++,U-=r,U<0&&(U=5+Math.random()*7,J(Math.floor(Math.random()*N))),y&&(y.age+=r)>ne.lasts&&(y=null);let n=y?y.age*ne.spreads:0,v=y?ne.push*Math.exp(-y.age*3):0,x=oo+(y?ne.haste*ao(1-y.age/ne.lasts):0);for(let f=0;f<N;f++){let S=s[f],I=o[f],Q=i[f],ee=u[f],xe=m[f],be=p[f],B=0,H=0,P=0,ze=0,h=re[f];if(h){let $=0,oe=0,C=0,Ae=0,Oe=0,xt=0,bt=0,yt=0,At=0;for(let Be=f*ue,Qt=Be+h;Be<Qt;Be++){let Se=le[Be],Ce=S-s[Se],Ue=I-o[Se],Ve=Q-i[Se];$+=Ce,oe+=Ue,C+=Ve,Ae+=u[Se],Oe+=m[Se],xt+=p[Se];let tt=Math.sqrt(Ce*Ce+Ue*Ue+Ve*Ve)+.1;if(tt<Et){let ot=(1-tt/Et)/tt;bt+=Ce*ot,yt+=Ue*ot,At+=Ve*ot}M[Se]>Ee.copiesAfter&&M[Se]<Ee.copiesUntil&&ze++}B=-$/h*1.2+(Ae/h-ee)*2.3+bt*95,H=-oe/h*1.2+(Oe/h-xe)*2.3+yt*95,P=-C/h*1.2+(xt/h-be)*2.3+At*95}let d=T[f]|0,b=T[f]-d,w=g[0][d]+(g[0][d+1]-g[0][d])*b+E[f]-S,F=g[1][d]+(g[1][d+1]-g[1][d])*b+A[f]-I,Y=g[2][d]+(g[2][d+1]-g[2][d])*b+G[f]-Q,fe=Math.sqrt(w*w+F*F+Y*Y)+1,ye=Math.min(110,fe*.55)/fe;B+=w*ye,H+=F*ye*1.7,P+=Y*ye,B+=Math.sin(I/55+Q/90+K*.6)*15,H+=Math.cos(S/80+K*.5)*17;let j=900/Q;if(I<40&&(H+=(40-I)*4),I*j>a&&(H-=(I*j-a)*4),S*j<-t&&(B+=90),S*j>t&&(B-=90),O){let $=S*j-O.x,oe=I*j-O.y,C=Math.sqrt($*$+oe*oe)+1;if(C<115){let Ae=(1-C/115)*520/C;B+=$*Ae,H+=oe*Ae,C<60&&M[f]>Ee.rests&&(M[f]=0)}}if(y){let $=S*j-y.x,oe=I*j-y.y,C=Math.sqrt($*$+oe*oe)+1;if(C<n){let Ae=y.reach*(.8+.3*(G[f]/170)+($*oe*y.slant+$*$*y.width)/(C*C));if(C<Ae){let Oe=(1-C/Ae)*v/C;B+=$*Oe,H+=oe*Oe}C>n-ne.spreads*r*1.01&&M[f]>Ee.lasts&&(M[f]=0)}}M[f]+=r,ze>1&&M[f]>Ee.rests&&(M[f]=0);let te=ee+B*r,Qe=xe+H*r,Pe=be+P*r,vt=Math.sqrt(te*te+Qe*Qe+Pe*Pe)||1,et=ke(vt,to,x)/vt;u[f]=te*et,m[f]=Qe*et,p[f]=Pe*et;let Zt=Math.sqrt(te*te+Pe*Pe)+1,Jt=(P*te-B*Pe)/Zt,wt=ke(Jt/85,-1,1);M[f]<Ee.lasts&&(wt+=Math.sin(M[f]/Ee.lasts*Math.PI)*1.25),k[f]+=(wt-k[f])*.22}for(let f=0,S=0;f<N;f++)c[S++]=s[f]+=u[f]*r,c[S++]=o[f]+=m[f]*r,c[S++]=i[f]+=p[f]*r,c[S++]=u[f],c[S++]=m[f],c[S++]=p[f],c[S++]=k[f]}return z(),{state:c,step:Me,get count(){return N},setPointer(r){O=r},scareAt(r){let n=0;for(let v=0;v<N&&n<ne.birds;v++)we(v,r,ne.within)&&n++;return n<ne.birds?!1:(y={x:r.x,y:r.y,age:0,reach:ne.reach*(l?.75:1),slant:Math.random()-.5,width:Math.random()*.4},!0)},thin(){return N<=e*.4?!1:(N=Math.round(N*.8),re.fill(0),!0)}}}var Le=`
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
`,We=`#version 300 es
${Le}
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
}`,Ye=`${Le}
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
`,$e=`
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
  float softer = max(.02, fwidth(fromShore) * 1.3); // no steps along the edges
  if (fromShore > 4.4 * waveGap || fromShore < -.3 - softer) return vec3(0.); // too far out, or dry sand
  float along = log(near);
  float level = max(0., log2(.0032 / near) + 3.);
  float beat = seconds / 8. + (textureLod(clouds, vec2(along * .16, .37), 1.).r - .5) * 1.6;
  float bend = (textureLod(clouds, vec2(along * .23 + .2, fromShore * .035 + seconds * .003), 1.).g - .5) * 1.25
    + (textureLod(clouds, vec2(along * .9, fromShore * .10), level).b - .5) * .75;
  float wave = fromShore / waveGap + bend * smoothstep(0., .8, fromShore) + beat;
  float behind = fract(wave), which = floor(wave);
  float soft = max(.035, fwidth(wave) * 1.6);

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
`;var Xe=`
uniform vec4 rings[6]; // place on the sea in metres, seconds since the touch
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
    wave *= exp(-ring.z * .42) * smoothstep(${4.2.toFixed(1)}, ${3 .toFixed(1)}, ring.z);
    sum += vec3(aside / (distance + .1), 1.) * wave;
  }
  sum.xy *= vec2(.35 / ratio, 1.) * (.003 + sea.below * .035);
  sum.z *= .75 + (bumps.r - .5) * 1.6; // the tooth of the paper
  return sum;
}
`;function qe({sea:e,ratio:t}){let{horizon:a,shore:l}=e,c=new Float32Array(24),s=[];function o(u,m){let p=(m-a)/(1-a)*(l.length-1);return p>0&&u>(l[Math.floor(p)]??1)}function i(u,m){if(!o(u,m))return;s.length===6&&s.shift();let p=.09/(Math.max(.035,m-a)+.024);s.push([(u-.5)*t*p*30,p*22,0])}return{add:i,step(u){for(let m of s)m[2]+=u/1e3;s=s.filter(([,,m])=>m<4.2)},get view(){return s.forEach((u,m)=>c.set(u,m*4)),{rings:c,ringCount:s.length}}}}var so=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function L(e,t,a){let l=e.createProgram();for(let[s,o]of[[e.VERTEX_SHADER,t??so],[e.FRAGMENT_SHADER,a]]){let i=e.createShader(s);e.shaderSource(i,o.trim()),e.compileShader(i),e.attachShader(l,i)}e.linkProgram(l);let c={};return{async ready(){let s=e.getExtension("KHR_parallel_shader_compile");for(;s&&!e.isContextLost()&&!e.getProgramParameter(l,s.COMPLETION_STATUS_KHR);)await new Promise(o=>setTimeout(o,10));if(!e.getProgramParameter(l,e.LINK_STATUS)){let o=(e.getAttachedShaders(l)??[]).map(i=>e.getShaderInfoLog(i));throw new Error([e.getProgramInfoLog(l),...o].join(`
`))}for(let o=0;o<e.getProgramParameter(l,e.ACTIVE_UNIFORMS);o++){let{name:i,type:u}=e.getActiveUniform(l,o);c[i.replace("[0]","")]={type:u,location:e.getUniformLocation(l,i)}}},use(s){e.useProgram(l);let o=0;for(let[i,u]of Object.entries(s)){if(!c[i])continue;let{location:m,type:p}=c[i];p===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,u),e.uniform1i(m,o++)):p===e.FLOAT?u.length?e.uniform1fv(m,u):e.uniform1f(m,u):p===e.FLOAT_VEC2?e.uniform2fv(m,u):p===e.FLOAT_VEC4&&e.uniform4fv(m,u)}}}}function at(e,{minify:t,magnify:a=e.LINEAR,wrap:l}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,l)}async function gt(e){let t=await fetch(e);if(!t.ok)throw new Error(`${e}: ${t.status}`);return createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Ke(e,t){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),at(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),a}function ie(e,{blurs:t=!1}={}){let a=e.createTexture(),l=e.createFramebuffer(),c=0,s=0;return{texture:a,resize(o,i){c=Math.max(1,Math.round(o)),s=Math.max(1,Math.round(i)),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,c,s,0,e.RGBA,e.UNSIGNED_BYTE,null),at(e,{minify:t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(o){e.bindFramebuffer(e.FRAMEBUFFER,l),e.viewport(0,0,c,s),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),o(),e.bindFramebuffer(e.FRAMEBUFFER,null),t&&(e.bindTexture(e.TEXTURE_2D,a),e.generateMipmap(e.TEXTURE_2D))}}}function Z(e,t,a,l,c=!1){let s=l.reduce((i,u)=>i+u,0)*4,o=0;e.bindBuffer(e.ARRAY_BUFFER,t);for(let i of l)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,i,e.FLOAT,!1,s,o),e.vertexAttribDivisor(a,c?1:0),o+=i*4,a++}async function je(e){let a=L(e,null,`#version 300 es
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
}`);await a.ready();let l=(c,s)=>{let o=ie(e,{blurs:!0});return o.resize(c,c),o.draw(()=>{a.use({isPaper:s}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,o.texture),at(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),o.texture};return{clouds:l(256,0),paper:l(512,1)}}var Tt={wide:[[.52,.007,.024,.00135,2],[.875,.009,.035,-.00225,2],[.632,.017,.048,.00315,1],[.555,.031,.07,.0049,0]],tall:[[.965,.007,.024,-.0024,2],[.89,.013,.036,.0042,1],[.69,.024,.052,.00675,0]]},no=`#version 300 es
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
}`,io=`#version 300 es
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
}`;function _t(e,{isTall:t,cape:a}){let l=L(e,no,io),c=t?Tt.tall:Tt.wide,s=e.createVertexArray();return e.bindVertexArray(s),Z(e,e.createBuffer(),0,[4,1],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c.flat()),e.STATIC_DRAW),e.bindVertexArray(null),{ready:l.ready,draw(o){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(s),l.use({...o,cape:a}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var Mt=48,co=`#version 300 es
precision highp float;
layout(location = 0) in vec4 one; // how far down, which light, how far to the side, a random number
layout(location = 1) in vec3 two; // strength, two random numbers

uniform float seconds, ratio, crop, waterline;
uniform float shore[${Mt}]; // where the beach meets the water, from the horizon down
uniform vec2 pan;
uniform vec4 colors[2];

out vec2 at;
out vec4 color;
out vec3 character;
out vec2 screen;

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .9999) * ${Mt-1}.;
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
}`,lo=`#version 300 es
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
}`,ce=(e,t)=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255,t],ho={morning:[ce(16772292,.75),ce(16768164,.7)],night:[ce(15775589,.6),ce(16767900,.6)]},fo={morning:{foamColor:ce(16775920,.94),shadeColor:ce(7315360,.38),sheetColor:ce(12898248,.5)},night:{foamColor:ce(8886210,.55),shadeColor:ce(1189447,.5),sheetColor:ce(3491438,.5)}};function Ze({sea:e,time:t,isTall:a}){return{shore:new Float32Array(e.shore),waveGap:a?1:1.55,...fo[t]}}function Je(e,{sea:t,time:a}){let l=L(e,co,lo),c=[],s=(...m)=>c.push(m),{random:o}=Math;for(let[m,p]of t.lights){let E=a==="morning"?420:p>1?80:14*p+4,A=a==="morning"?1:p>1?.8:.28+p*.3;for(let G=0;G<E;G++){let k=o()*A,T=(o()+o()+o()-1.5)*(a==="morning"?.17:p>1?.045:.028);s(k,m,T,o(),Math.min(1,p)*(1-.75*k/A)*(.6+.4*o())*(1-Math.abs(T)*(a==="morning"?2.5:9)),o(),o())}}let i=e.createVertexArray();e.bindVertexArray(i),Z(e,e.createBuffer(),0,[4,3],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c.flat()),e.STATIC_DRAW),e.bindVertexArray(null);let u={shore:new Float32Array(t.shore),colors:new Float32Array(ho[a].flat())};return{ready:l.ready,draw(m){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(i),l.use({...m,...u}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var Lt={wide:{ratio:2560/1250,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:625,flightHeight:.5,imageWidth:2560,sun:[.755,.547]},tall:{ratio:1100/1340,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:766,flightHeight:.52,imageWidth:1100,sun:[.8,.547]}},It=16,uo=90,mo=8,Pt=(()=>{let e=[1,0,0,0],t=[-1.15,0,0,0],c=[e,[.1,0,.17,0],t,e,[.2,0,-.17,0],t];for(let s of[-1,1]){let o=[.55,s*.12,.05,0],i=[-.3,s*.12,-.05,0],u=[.72,s*.9,.1,.45],m=[.16,s*.85,0,.42],p=[-.3,s*2.05,.06,1.15];c.push(o,u,i,u,m,i,u,p,m),c.push([-.2,s*.02,0,0],[-1.3,s*.2,0,0],t)}return new Float32Array(c.flat())})(),po=Pt.length/4,Ft=`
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
    waterline - (world.y - ${It}.) * depth * toScreen.y) - pan * 1.5 * depth;
}

vec4 onScreen(vec2 at) {
  return vec4(at.x * 2. - 1., 1. - (at.y - crop) / (1. - crop) * 2., 0., 1.);
}

// far birds dissolve in the haze
float inkOf(vec3 world) {
  return mix(1., .42, smoothstep(780., 1250., world.z)) * mix(.82, 1., fract(character.y));
}
`,vo=`#version 300 es
${Ft}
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
}`,wo=`#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`,xo=`#version 300 es
${Ft}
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
}`,bo=`#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`,yo=`#version 300 es
${Le}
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
}`,Ao=`#version 300 es
${Ye}
${$e}
${Xe}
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
}`,So=Math.PI*2,Eo=()=>new Promise(e=>setTimeout(e));async function kt(e,{isTall:t,images:a,birdCount:l,sea:c}){let{canvas:s}=e,o=t?Lt.tall:Lt.wide,{ratio:i,grain:u}=o,m=c.horizon,p=[...o.sun,.03,.14],E=l??o.birds,A=o.unitsPerHeight*i/2,G=1-s.offsetHeight/(s.offsetWidth/i),k=o.unitsPerHeight*Math.min(o.flightHeight,m-G-.03),T={birds:L(e,vo,wo),dabs:L(e,xo,bo),sky:L(e,null,We),light:L(e,null,yo),scene:L(e,null,Ao)},M=Je(e,{sea:c,time:"morning"}),le=Ze({sea:c,time:"morning",isTall:t}),re=qe({sea:c,ratio:i}),ae=_t(e,{isTall:t,cape:c.cape}),g=je(e),D=Rt({birds:E,half:A,top:k,isTall:t}),de=performance.now();for(let n=0;n<uo;n++)D.step(),!(performance.now()-de<mo)&&(await Eo(),de=performance.now());let{clouds:se,paper:q}=await g;await Promise.all([...Object.values(T),M,ae].map(n=>n.ready()));let[he,_,me]=(await a).map(n=>Ke(e,n)),pe=ie(e),N=ie(e),K=ie(e),ve=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ve),e.bufferData(e.ARRAY_BUFFER,Pt,e.STATIC_DRAW);let U=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:E},()=>[.72+Math.random()**2*.6,Math.random()*So,11+Math.random()*4]).flat()),e.STATIC_DRAW);let O=Array.from({length:3},()=>{let n=e.createVertexArray(),v=e.createBuffer();return e.bindVertexArray(n),Z(e,ve,0,[4]),Z(e,v,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,D.state,e.DYNAMIC_DRAW),Z(e,U,4,[3],!0),e.bindVertexArray(null),{birds:n,positions:v}}),y=0,W,R,z,_e=0,V=0,J=0,we=[0,0],Me=n=>[n.x/W,z+n.y/R*(1-z)],r=n=>({x:(n.x/W-.5)*A*2,y:(m-z-n.y/R*(1-z))*o.unitsPerHeight+It});return{resize(n){W=s.offsetWidth,R=s.offsetHeight,z=1-R/(W/i),this.setSharpness(n)},setSharpness(n){s.width=Math.round(W*n),s.height=Math.round(R*n),N.resize(s.width/2,s.height/2);let v=Math.min(1,(t?260:640)/s.width);pe.resize(s.width*v,s.height*v),K.resize(s.width*v/2,s.height*v/2),J=0},step(n){_e+=n/1e3,re.step(n),V=Math.min(V+n/1e3,De*3);let v=!1;for(;V>=De;)D.step(),V-=De,v=!0;v&&(y=(y+1)%O.length,e.bindBuffer(e.ARRAY_BUFFER,O[y].positions),e.bufferSubData(e.ARRAY_BUFFER,0,D.state,0,D.count*rt))},draw(){let n={clouds:se,paper:q,crop:z,pan:we,seconds:_e,ratio:i,grain:u,waterline:m,sun:p,painting:he,mask:_},v={...n,top:k,toScreen:[1/(A*2),1/o.unitsPerHeight],behind:De-V,birdSize:o.birdSize,paperScale:[u,u/i]};(J===0||J%4===1)&&N.draw(()=>{T.sky.use({...n,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(J===0||J%4===3)&&K.draw(()=>{T.light.use(n),e.drawArrays(e.TRIANGLES,0,3)}),J++,e.bindVertexArray(O[y].birds),e.enable(e.BLEND),pe.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let x of[0,1])T.dabs.use({...v,mirrored:x}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,D.count)}),e.viewport(0,0,s.width,s.height),e.disable(e.BLEND),T.scene.use({...n,...le,...re.view,detail:Math.max(0,Math.log2(o.imageWidth/s.width)),pixels:s.width/i,skyNow:N.texture,light:K.texture,dabs:pe.texture}),e.drawArrays(e.TRIANGLES,0,3),M.draw(n),ae.draw({...n,sails:me}),e.bindVertexArray(O[y].birds),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),T.birds.use(v),e.drawArraysInstanced(e.TRIANGLES,0,po,D.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(n,v){we=[n,v]},setPointer(n){D.setPointer(n&&r(n))},touch(n){let[v,x]=Me(n),f=r(n);D.scareAt(f)||re.add(v,x)},thin:D.thin}}var Dt=[[1,0],[2,1],[0,2],[1,2],[2,2]],Ot=[[1,0],[2,0],[0,1],[1,1],[1,2]];function Gt(e,t){let a=Uint8Array.from({length:e*t},()=>Math.random()<.2?1:0),l=new Uint8Array(a.length),c=0,s=(i,u)=>(u+t)%t*e+(i+e)%e;function o(){c=0;for(let i=0;i<t;i++)for(let u=0;u<e;u++){let m=0;for(let E=-1;E<=1;E++)for(let A=-1;A<=1;A++)(A||E)&&(m+=a[s(u+A,i+E)]);let p=i*e+u;l[p]=m===3||m===2&&a[p]?1:0,c+=l[p]}[a,l]=[l,a]}for(let i=0;i<40;i++)o();return{step:o,isAlive:i=>a[i]===1,get density(){return c/a.length},add(i,u,m){for(let[p,E]of i)a[s(u+p,m+E)]=1}}}var zt={wide:{ratio:2560/1700,grain:2560/256,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},Re=.19,st=.62,Ro=1.15,go=1.5,nt=4,To=`#version 300 es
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
}`,_o=`#version 300 es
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
}`,Mo=`#version 300 es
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
}`,Lo=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`,No=`#version 300 es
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
}`,Io=`#version 300 es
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
}`,Bt=`
uniform sampler2D stars; // premultiplied, with blurred versions
uniform float softness;  // how much to blur them for the same look at any sharpness

vec4 starsAt(vec2 at, float blur) {
  return textureLod(stars, onLayer(at), max(0., softness + blur));
}
`,Po=`#version 300 es
${Le}
${Bt}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, 1.);
}`,Fo=`#version 300 es
${Le}
${Bt}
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
}`,ko=`#version 300 es
${Ye}
${$e}
${Xe}
uniform vec4 couple;   // where they sit, their size, and how much a shooting star lights them up
uniform vec2 landing;  // where it went out
uniform sampler2D stars;
uniform sampler2D mirror; // see MIRROR_FRAGMENT

void main() {
  vec2 at = uv;
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);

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
}`,X=(e,t)=>e+Math.random()*(t-e),Ne=(e,t,a)=>Math.max(t,Math.min(a,e));async function Ct(e,{isTall:t,images:a,sea:l}){let{canvas:c}=e,s=t?zt.tall:zt.wide,{columns:o,ratio:i}=s,u=l.horizon,m=1/o,p=m*i,E=Math.floor((st-Re)/p),A={stars:L(e,To,_o),faintStars:L(e,Mo,Lo),shootingStar:L(e,No,Io),sky:L(e,null,We),light:L(e,null,Po),mirror:L(e,null,Fo),scene:L(e,null,ko)},G=Je(e,{sea:l,time:"night"}),k=Ze({sea:l,time:"night",isTall:t}),T=qe({sea:l,ratio:i}),{clouds:M,paper:le}=await je(e);await Promise.all([...Object.values(A),G].map(h=>h.ready()));let[re,ae]=(await a).map(h=>Ke(e,h)),g=ie(e),D=ie(e,{blurs:!0}),de=ie(e),se=ie(e),q=Gt(o,E),he=o*E,_=new Float32Array(he*nt).fill(-100),me=new Float32Array(Array.from({length:he},(h,d)=>{let b=(d%o+.5+X(-.17,.17))*m,w=Re+(Math.floor(d/o)+.5+X(-.17,.17))*p;return[b,w,Ne((w-Re+.01)/.15,0,1),Math.random()]}).flat()),pe=new Float32Array(Array.from({length:s.faint},()=>{let h=Math.random(),d=Math.random()<.5?.47-(h-.3)*.45+X(-.06,.06)+X(-.06,.06):X(.17,.62);return[h,d,Ne((d-.17)/.15,0,1)*X(.25,.85),Math.random()]}).flat()),N=e.createVertexArray();e.bindVertexArray(N),Z(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,me,e.STATIC_DRAW);let K=e.createBuffer();Z(e,K,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,_,e.DYNAMIC_DRAW);let ve=e.createVertexArray();e.bindVertexArray(ve),Z(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,pe,e.STATIC_DRAW),e.bindVertexArray(null);let U,O,y,W=0,R=0,z=1,_e=[0,0],V=[],J=5,we=[.7,.4],Me=0,r=0,n=[0,0,0,0],v=!1,x=null,f=0;function S({isNewGeneration:h}){for(let d=0,b=0;d<he;d++,b+=nt){let w=q.isAlive(d)?1:0;if(h){let F=Math.max(0,_[b+1]);_[b+2]=F&&w?Math.max(0,_[b+2])+1:0,_[b]=F}_[b+1]=w}e.bindBuffer(e.ARRAY_BUFFER,K),e.bufferSubData(e.ARRAY_BUFFER,0,_)}function I(){q.step(),q.density<.05&&q.add(Dt,Math.floor(X(0,o)),Math.floor(X(0,E))),S({isNewGeneration:!0})}function Q(h,d,b){q.add([[0,0]],h,d);let w=(d*o+(h+o)%o)*nt;_[w]=1,_[w+2]=0,_[w+3]=b}let ee=(h,d)=>[Ne(Math.floor(h/m),0,o-1),Ne(Math.floor((d-Re)/p),0,E-1)];function xe(h,d,b=R){let[w,F]=ee(h,d);for(let[Y,fe]of Ot)Q(w-1+Y,Ne(F-1,0,E-3)+fe,b);S({isNewGeneration:!1})}function be(h,d,b=X(1.1,1.5)){let w=h<.3?!1:h>.7?!0:Math.random()<.5,F=Math.min(X(.28,.42)*(t?.8:1),(d-Re+.05)/.6),Y=h+(w?-1:1)*F/Math.max(1,i)*1.1;V.push({path:[Y,d-F*.6,h,d],startedAt:R,lasts:b}),J=R+X(14,26)}let B=()=>be(X(.36,.68),X(.42,.53));function H(){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(ve),A.faintStars.use({seconds:R,pixels:y*(t?.9:Math.max(.8,U/1280))}),e.drawArrays(e.POINTS,0,s.faint),e.bindVertexArray(N),A.stars.use({seconds:R,phase:z,cell:m,ratio:i,starSize:s.starSize,hand:n}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,he),e.bindVertexArray(null);for(let{path:h,startedAt:d,lasts:b}of V){let w=Ne((R-d)/b,0,1);A.shootingStar.use({path:h,progress:w,ratio:i,thickness:t?.006:.008,strength:Math.min(1,w*6)*Math.min(1,(1-w)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}S({isNewGeneration:!0}),I();let P=h=>[h.x/U,h.y/O];function ze(h,[d,b],w){return Math.hypot(h.x-d*U,h.y-b*O)<Math.max(22,w*O)}return{resize(h){U=c.offsetWidth,O=c.offsetHeight,this.setSharpness(h)},setSharpness(h){c.width=Math.round(U*h),c.height=Math.round(O*h),g.resize(c.width/2,c.height/2),y=Math.min(h,go),D.resize(U*y,O*y);let d=Math.min(1,(t?220:480)/c.width);se.resize(c.width*d,c.height*d),de.resize(c.width*d/2,c.height*d/2),W=0},step(h){R+=h/1e3,z+=h/1e3/Ro,x||R<f?z=Math.min(z,1):z>=1&&(z%=1,I());for(let d of V)d.hasLanded||R<d.startedAt+d.lasts*.8||(d.hasLanded=!0,we=d.path.slice(2),Me=1,xe(...we));V=V.filter(({startedAt:d,lasts:b})=>R<d+b),!V.length&&R>J&&B(),Me*=Math.exp(-h/1100),r+=(Me-r)*(1-Math.exp(-h/130)),n[2]+=((v?1:0)-n[2])*(1-Math.exp(-h/260)),T.step(h)},draw(){let h={clouds:M,paper:le,mask:ae,seconds:R,pan:_e,ratio:i,grain:s.grain,waterline:u,crop:0,painting:re,sun:[0,2,0,.01],stars:D.texture,softness:Math.log2(U*y/s.softAt)},d=W++===0;D.draw(H),(d||W%4===1)&&g.draw(()=>{A.sky.use({...h,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(d||W%4===3)&&de.draw(()=>{A.light.use(h),e.drawArrays(e.TRIANGLES,0,3)}),(d||W%2===0)&&se.draw(()=>{A.mirror.use(h),e.drawArrays(e.TRIANGLES,0,3)}),e.viewport(0,0,c.width,c.height),A.scene.use({...h,...k,...T.view,landing:we,couple:[...l.couple,r>.004?r:0],detail:Math.max(0,Math.log2(s.imageWidth/c.width)),pixels:c.width/i,skyNow:g.texture,light:de.texture,mirror:se.texture}),e.drawArrays(e.TRIANGLES,0,3),G.draw(h)},setPan(h,d){_e=[h,d]},setPointer(h){v=!!h,h&&(n=[...P(h),n[2],0])},drag(h,{isStill:d=!1}={}){let[b,w]=P(h);if(!x&&(w<Re||w>st))return;let[F,Y]=ee(b,w),[fe,ye]=x??[F,Y],j=Math.max(1,Math.abs(F-fe),Math.abs(Y-ye));if(!(x&&F===fe&&Y===ye)){for(let te=1;te<=j;te++)Q(Math.round(fe+(F-fe)*te/j),Math.round(ye+(Y-ye)*te/j),d?R-1:R);x=[F,Y],S({isNewGeneration:!1})}},release(){x&&(f=R+.9),x=null},touch(h,{isStill:d=!1}={}){let[b,w]=P(h);d?w>Re&&w<u&&xe(b,w,R-1):ze(h,l.couple,l.couple[2]*2)?B():w<u?be(b,Ne(w,Re+.05,st),.95):T.add(b,w)}}}var Ut={"morning-wide":{horizon:.635,shore:[.07,.0741,.0813,.0905,.1012,.1135,.127,.1419,.1576,.1737,.1902,.2071,.2246,.2433,.2627,.2829,.3037,.3252,.3483,.3726,.3963,.4195,.4416,.4638,.4875,.512,.5367,.5619,.5875,.6139,.6411,.668,.6951,.7232,.7521,.7814,.8118,.8445,.8792,.9143,.9495,.9845,1.0204,1.0567,1.0917,1.126,1.1602,1.1943],lights:[[.755,4]],cape:.445},"morning-tall":{horizon:.635,shore:[.05,.054,.0611,.0701,.0809,.0934,.1077,.1236,.1401,.1563,.1724,.1882,.2046,.2226,.2416,.2615,.2821,.3034,.3281,.3547,.3792,.4014,.4202,.4384,.4599,.4823,.5049,.5278,.551,.5756,.6016,.6263,.6506,.677,.7047,.733,.7633,.7988,.8387,.879,.9191,.9581,.9988,1.04,1.0776,1.1127,1.1471,1.1807],lights:[[.8,4]],cape:.62},"night-wide":{horizon:.625,shore:[.07,.0785,.0901,.1033,.1178,.1334,.15,.1677,.1865,.2056,.2244,.2431,.2616,.2805,.3003,.3208,.3417,.3629,.3848,.4088,.4332,.4561,.4776,.4971,.5173,.5391,.5611,.5832,.6054,.628,.6516,.6751,.6978,.7213,.7457,.7706,.7961,.824,.855,.8865,.918,.9488,.9802,1.0121,1.0421,1.0705,1.0984,1.1258],lights:[[.3521,.63],[.0291,.64],[.1587,.37],[.1296,.72],[.1636,.35],[.2211,.43],[.3705,.36],[.2887,.48],[.2437,.84],[.0326,.6],[.4221,.48],[.2395,.36],[.0545,.37],[.4107,.36],[.1255,.55],[.3017,.46],[.2648,.36],[.3776,.37],[.2185,.54],[.3998,.72],[.026,.4],[.2673,.4],[.3053,.44],[.3009,.81],[.0803,.41],[.4016,.36],[.2348,.38],[.2216,.42],[.2628,.65],[.3364,.41],[.0597,.51],[.3581,.58],[.0231,.35],[.3361,.87],[.6,1.32],[.665,1.51],[.765,1.27],[.84,1.42],[.93,1.31]],couple:[.4607,.8167,.0215],cape:.47},"night-tall":{horizon:.625,shore:[.05,.0583,.0698,.0828,.0971,.1128,.1299,.1486,.1692,.1896,.2085,.2265,.2432,.2603,.2792,.2991,.3196,.3404,.3624,.3893,.4169,.4401,.4592,.4729,.488,.5069,.5258,.5445,.5633,.5827,.6044,.6256,.6442,.6645,.6871,.7104,.735,.7656,.8038,.843,.882,.9187,.9569,.9962,1.0302,1.0599,1.0882,1.1149],lights:[[.1129,.48],[.28,.46],[.4588,.41],[.4401,.49],[.185,.35],[.0206,.41],[.4908,.41],[.0217,.57],[.0958,.65],[.1271,.39],[.0836,.45],[.0086,.55],[.3724,.5],[.001,.45],[.0396,.36],[.3808,.48],[.3215,.84],[.043,.6],[.5568,.48],[.3159,.36],[.0719,.37],[.5417,.36],[.1655,.55],[.398,.46],[.3493,.36],[.4981,.37],[.2882,.54],[.5274,.72],[.0343,.4],[.3526,.4],[.4027,.44],[.397,.81],[.106,.41],[.5297,.36],[.7,1.28],[.765,1.42],[.83,1.26],[.9,1.36],[.965,1.28]],couple:[.3866,.8384,.0165],cape:.62}};var Do={wide:1.5,tall:2},Oo=.7,Go={wide:2560,tall:1100},Yt=[1,.8,.6],zo=21,Bo=30,Co=10,it={x:.0045,y:.006},Uo=420,dt=matchMedia("(max-width: 760px) and (max-aspect-ratio: 3/2)"),$t=matchMedia("(prefers-reduced-motion: reduce)"),Te=[{name:"morning",create:kt,antialias:!0},{name:"night",create:Ct,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),Ge=0,Ie=0,ht=0,ge=16,ft=0,Vt=1/0,ct=!0,ut={x:0,y:0};function mt(){let e=dt.matches?"tall":"wide",t=Math.min(devicePixelRatio||1,Do[e],Go[e]/innerWidth);return Math.max(Math.min(t,Oo),t*Yt[Ge])}async function Vo(e){let{canvas:t,name:a,create:l,antialias:c}=e,s=dt.matches,o=t.getContext("webgl2",{alpha:!1,antialias:c,depth:!1,powerPreference:"low-power"});if(!o)return;let i=document.querySelector(".painting img"),{pathname:u,search:m}=new URL(i.currentSrc||i.src),p=u.endsWith(".avif")?"avif":"webp",E=`${a}-${s?"tall":"wide"}`,A=[`${E}.${p}`,`${E}-mask.webp`];a==="morning"&&A.push("boats.webp");let G=Promise.all(A.map(T=>gt(`/img/${T}${m}`))),k=await l(o,{isTall:s,images:G,sea:Ut[E]});for(let T of await G)T.close();e.canvas===t&&(e.scene=k,k.resize(mt()),k.step(0),k.draw(),t.classList.add("ready"),pt())}function Ho(e){e.hasStarted=!0,Vo(e).catch(t=>console.warn(`The ${e.name} painting stays still.`,t))}function Xt(e){let{canvas:t}=e,a=t.cloneNode();a.classList.remove("ready"),Kt.unobserve(t),t.replaceWith(a),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:a,scene:null,isVisible:!1,hasStarted:!1}),jt(e)}function qt(e){Ie=requestAnimationFrame(qt);let t=Math.max(0,Math.min(100,e-ht));ht=e,ge+=(Math.min(t,50)-ge)*.06;let a=Math.abs(t-ge)<ge*.3?ge:t;Yo();for(let l of Te)!l.isVisible||!l.scene||(Wo(l,a),l.scene.step(a),l.scene.draw())}function Wo({canvas:e,scene:t,pan:a},l){let c=e.getBoundingClientRect(),s=Math.max(-1,Math.min(1,(innerHeight/2-(c.top+c.height/2))/innerHeight)),o=1-Math.exp(-l/Uo);a[0]+=(ut.x*it.x-a[0])*o,a[1]+=(ut.y*it.y*.5+s*it.y-a[1])*o,t.setPan(a[0],a[1])}function pt(){let e=!$t.matches&&Te.some(({isVisible:t,scene:a})=>t&&a);e&&!Ie?(ht=performance.now(),ft=0,Ie=requestAnimationFrame(qt)):!e&&Ie&&(cancelAnimationFrame(Ie),Ie=0)}function Ht(e){Ge=e;for(let{scene:t}of Te)t?.setSharpness(mt())}function Yo(){if(!(!ct||++ft<Bo||ge<zo)){if(ft=0,ge>Vt*.93){ct=!1,Ht(Ge-1);return}Ge<Yt.length-1?(Vt=ge,Ht(Ge+1)):ct=Te[0].scene?.thin()??!1}}function lt(e,t){let a=e.getBoundingClientRect();return{x:t.clientX-a.left,y:t.clientY-a.top}}var Kt=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:a}of e){let l=Te.find(({canvas:c})=>c===t);l&&(l.isVisible=a)}pt()});function jt(e){let{canvas:t}=e;Kt.observe(t);let a=new IntersectionObserver(([{isIntersecting:o}])=>{o&&(a.disconnect(),e.canvas===t&&Ho(e))},{rootMargin:"100% 0%"});a.observe(t);let l=null,c=!1,s=(o,...i)=>{let u=!Ie;e.scene?.[o]?.(...i,{isStill:u}),u&&e.scene?.draw()};t.addEventListener("pointerdown",o=>{!o.isPrimary||o.button||(l=lt(t,o),c=!1)}),t.addEventListener("pointermove",o=>{if(!o.isPrimary)return;let i=lt(t,o);if(e.scene?.setPointer(i),!(!l||!e.scene?.drag)){if(!c){let u=Math.abs(i.x-l.x);if(u<Co||u<Math.abs(i.y-l.y))return;c=!0,t.setPointerCapture(o.pointerId),s("drag",l)}s("drag",i)}});for(let o of["pointerleave","pointerup","pointercancel"])t.addEventListener(o,i=>{i.isPrimary&&(l=null,c&&e.scene?.release(),(o!=="pointerup"||i.pointerType!=="mouse")&&e.scene?.setPointer(null))});t.addEventListener("click",o=>{c||s("touch",lt(t,o)),c=!1}),t.addEventListener("webglcontextlost",()=>{e.canvas===t&&++e.losses<4&&Xt(e)})}for(let e of Te)jt(e);var Wt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Wt){Wt=innerWidth;for(let{scene:e}of Te)e?.resize(mt()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(ut={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});dt.addEventListener("change",()=>Te.forEach(Xt));$t.addEventListener("change",pt);
