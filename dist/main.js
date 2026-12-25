var De=.03333333333333333,rt=7,ue=7,St=5,eo=5.6,He=64,to=52,oo=112,Et=20,Fe=22,Se={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},se={reach:165,spreads:420,push:750,lasts:3,birds:8,within:70,haste:70},ro=Math.PI*2,ke=(e,o,a)=>Math.max(o,Math.min(a,e)),ao=e=>{let o=ke(e,0,1);return o*o*(3-2*o)};function Rt({birds:e,half:o,top:a,isTall:c}){let i=new Float32Array(e*rt),[s,r,n,h,m,p,g,S,O,_,L,N]=Array.from({length:12},()=>new Float32Array(e)),K=new Int32Array(e*ue),ce=new Uint8Array(e),le=new Float32Array(ue),w=Array.from({length:3},()=>new Float32Array(He+1)),de=-o-120,Te=480,oe=Math.ceil((o*2+240)/Fe)+2,$=Math.ceil((a+90)/Fe)+2,he=Math.ceil(840/Fe)+2,T=new Int32Array(oe*$*he+1),re=new Int32Array(e),me=new Int32Array(e),I=e,j=40,pe=0,G=5,k=null,b=null;function V(t){let f=o*(c?.24:.46),y=Math.sin(t/15-.6)**3;return[f*Math.sin(t/5.9)+o*.1*Math.sin(t/2.5)-o*.06,a*(.54+.19*y+.07*Math.sin(t/3.6+1)),900+170*Math.sin(t/5+2)+40*Math.sin(t/1.9)]}function E(){let t=eo*(.68+.32*Math.sin(j/6.3));for(let f=0;f<=He;f++){let y=V(j-f/He*t);for(let A=0;A<3;A++)w[A][f]=y[A]}}function Z(){E();for(let t=0;t<e;t++){L[t]=Math.random()**1.25*(He-1);let f=Math.floor(L[t]),y=20+(c?125:150)*Math.random()**1.6,A=Math.random()*ro,u=Math.random()*2-1,R=Math.sqrt(1-u*u)*y;g[t]=Math.cos(A)*R,S[t]=u*y*.5,O[t]=Math.sin(A)*R,s[t]=w[0][f]+g[t],r[t]=w[1][f]+S[t],n[t]=w[2][f]+O[t],h[t]=w[0][f]-w[0][f+1]+Math.random()-.5,m[t]=Math.random()-.5,p[t]=w[2][f]-w[2][f+1]+Math.random()-.5;let P=75/Math.hypot(h[t],m[t],p[t]);h[t]*=P,m[t]*=P,p[t]*=P,N[t]=Se.rests}}function ae(){T.fill(0);for(let t=0;t<I;t++){let f=ke((s[t]-de)/Fe|0,1,oe-2),y=ke((r[t]/Fe|0)+1,1,$-2),A=ke((n[t]-Te)/Fe|0,1,he-2);re[t]=(A*$+y)*oe+f,T[re[t]]++}for(let t=1;t<T.length;t++)T[t]+=T[t-1];for(let t=0;t<I;t++)me[--T[re[t]]]=t}function z(t){let f=t*ue,y=0;for(let A=-1;A<=1;A++)for(let u=-1;u<=1;u++){let R=re[t]+(A*$+u)*oe-1,P=T[R+3];for(let J=T[R];J<P;J++){let Q=me[J],we=s[Q]-s[t],xe=r[Q]-r[t],B=n[Q]-n[t],U=we*we+xe*xe+B*B;if(y===ue&&U>=le[ue-1]||Q===t)continue;let F=y<ue?y++:ue-1;for(;F>0&&le[F-1]>U;)le[F]=le[F-1],K[f+F]=K[f+F-1],F--;le[F]=U,K[f+F]=Q}}ce[t]=y}function _e(t){for(let f=0;f<ce[t];f++)N[K[t*ue+f]]=0;N[t]=0}function Me(t,f,y){let A=900/n[t];return Math.hypot(s[t]*A-f.x,r[t]*A-f.y)<y}function ve(){let t=De;j+=t,E(),ae();for(let u=pe%St;u<I;u+=St)z(u);pe++,G-=t,G<0&&(G=5+Math.random()*7,_e(Math.floor(Math.random()*I))),b&&(b.age+=t)>se.lasts&&(b=null);let f=b?b.age*se.spreads:0,y=b?se.push*Math.exp(-b.age*3):0,A=oo+(b?se.haste*ao(1-b.age/se.lasts):0);for(let u=0;u<I;u++){let R=s[u],P=r[u],J=n[u],Q=h[u],we=m[u],xe=p[u],B=0,U=0,F=0,ze=0,l=ce[u];if(l){let W=0,te=0,C=0,ye=0,Oe=0,xt=0,bt=0,yt=0,At=0;for(let Be=u*ue,Qt=Be+l;Be<Qt;Be++){let Ae=K[Be],Ce=R-s[Ae],Ue=P-r[Ae],Ve=J-n[Ae];W+=Ce,te+=Ue,C+=Ve,ye+=h[Ae],Oe+=m[Ae],xt+=p[Ae];let tt=Math.sqrt(Ce*Ce+Ue*Ue+Ve*Ve)+.1;if(tt<Et){let ot=(1-tt/Et)/tt;bt+=Ce*ot,yt+=Ue*ot,At+=Ve*ot}N[Ae]>Se.copiesAfter&&N[Ae]<Se.copiesUntil&&ze++}B=-W/l*1.2+(ye/l-Q)*2.3+bt*95,U=-te/l*1.2+(Oe/l-we)*2.3+yt*95,F=-C/l*1.2+(xt/l-xe)*2.3+At*95}let d=L[u]|0,x=L[u]-d,v=w[0][d]+(w[0][d+1]-w[0][d])*x+g[u]-R,D=w[1][d]+(w[1][d+1]-w[1][d])*x+S[u]-P,H=w[2][d]+(w[2][d+1]-w[2][d])*x+O[u]-J,fe=Math.sqrt(v*v+D*D+H*H)+1,be=Math.min(110,fe*.55)/fe;B+=v*be,U+=D*be*1.7,F+=H*be,B+=Math.sin(P/55+J/90+j*.6)*15,U+=Math.cos(R/80+j*.5)*17;let X=900/J;if(P<40&&(U+=(40-P)*4),P*X>a&&(U-=(P*X-a)*4),R*X<-o&&(B+=90),R*X>o&&(B-=90),k){let W=R*X-k.x,te=P*X-k.y,C=Math.sqrt(W*W+te*te)+1;if(C<115){let ye=(1-C/115)*520/C;B+=W*ye,U+=te*ye,C<60&&N[u]>Se.rests&&(N[u]=0)}}if(b){let W=R*X-b.x,te=P*X-b.y,C=Math.sqrt(W*W+te*te)+1;if(C<f){let ye=b.reach*(.8+.3*(O[u]/170)+(W*te*b.slant+W*W*b.width)/(C*C));if(C<ye){let Oe=(1-C/ye)*y/C;B+=W*Oe,U+=te*Oe}C>f-se.spreads*t*1.01&&N[u]>Se.lasts&&(N[u]=0)}}N[u]+=t,ze>1&&N[u]>Se.rests&&(N[u]=0);let ee=Q+B*t,Qe=we+U*t,Pe=xe+F*t,vt=Math.sqrt(ee*ee+Qe*Qe+Pe*Pe)||1,et=ke(vt,to,A)/vt;h[u]=ee*et,m[u]=Qe*et,p[u]=Pe*et;let Zt=Math.sqrt(ee*ee+Pe*Pe)+1,Jt=(F*ee-B*Pe)/Zt,wt=ke(Jt/85,-1,1);N[u]<Se.lasts&&(wt+=Math.sin(N[u]/Se.lasts*Math.PI)*1.25),_[u]+=(wt-_[u])*.22}for(let u=0,R=0;u<I;u++)i[R++]=s[u]+=h[u]*t,i[R++]=r[u]+=m[u]*t,i[R++]=n[u]+=p[u]*t,i[R++]=h[u],i[R++]=m[u],i[R++]=p[u],i[R++]=_[u]}return Z(),{state:i,step:ve,get count(){return I},setPointer(t){k=t},scareAt(t){let f=0;for(let y=0;y<I&&f<se.birds;y++)Me(y,t,se.within)&&f++;return f<se.birds?!1:(b={x:t.x,y:t.y,age:0,reach:se.reach*(c?.75:1),slant:Math.random()-.5,width:Math.random()*.4},!0)},thin(){return I<=e*.4?!1:(I=Math.round(I*.8),ce.fill(0),!0)}}}var Le=`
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
`;function qe({sea:e,ratio:o}){let{horizon:a,shore:c}=e,i=new Float32Array(24),s=[];function r(h,m){let p=(m-a)/(1-a)*(c.length-1);return p>0&&h>(c[Math.floor(p)]??1)}function n(h,m){if(!r(h,m))return;s.length===6&&s.shift();let p=.09/(Math.max(.035,m-a)+.024);s.push([(h-.5)*o*p*30,p*22,0])}return{add:n,step(h){for(let m of s)m[2]+=h/1e3;s=s.filter(([,,m])=>m<4.2)},get view(){return s.forEach((h,m)=>i.set(h,m*4)),{rings:i,ringCount:s.length}}}}var so=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function M(e,o,a){let c=e.createProgram();for(let[s,r]of[[e.VERTEX_SHADER,o??so],[e.FRAGMENT_SHADER,a]]){let n=e.createShader(s);e.shaderSource(n,r.trim()),e.compileShader(n),e.attachShader(c,n)}e.linkProgram(c);let i={};return{async ready(){let s=e.getExtension("KHR_parallel_shader_compile");for(;s&&!e.isContextLost()&&!e.getProgramParameter(c,s.COMPLETION_STATUS_KHR);)await new Promise(r=>setTimeout(r,10));if(!e.getProgramParameter(c,e.LINK_STATUS)){let r=(e.getAttachedShaders(c)??[]).map(n=>e.getShaderInfoLog(n));throw new Error([e.getProgramInfoLog(c),...r].join(`
`))}for(let r=0;r<e.getProgramParameter(c,e.ACTIVE_UNIFORMS);r++){let{name:n,type:h}=e.getActiveUniform(c,r);i[n.replace("[0]","")]={type:h,location:e.getUniformLocation(c,n)}}},use(s){e.useProgram(c);let r=0;for(let[n,h]of Object.entries(s)){if(!i[n])continue;let{location:m,type:p}=i[n];p===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_2D,h),e.uniform1i(m,r++)):p===e.FLOAT?h.length?e.uniform1fv(m,h):e.uniform1f(m,h):p===e.FLOAT_VEC2?e.uniform2fv(m,h):p===e.FLOAT_VEC4&&e.uniform4fv(m,h)}}}}function at(e,{minify:o,magnify:a=e.LINEAR,wrap:c}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,c)}async function gt(e){let o=await fetch(e);if(!o.ok)throw new Error(`${e}: ${o.status}`);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Ke(e,o){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),at(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),a}function ne(e,{blurs:o=!1}={}){let a=e.createTexture(),c=e.createFramebuffer(),i=0,s=0;return{texture:a,resize(r,n){i=Math.max(1,Math.round(r)),s=Math.max(1,Math.round(n)),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,i,s,0,e.RGBA,e.UNSIGNED_BYTE,null),at(e,{minify:o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(r){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,i,s),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r(),e.bindFramebuffer(e.FRAMEBUFFER,null),o&&(e.bindTexture(e.TEXTURE_2D,a),e.generateMipmap(e.TEXTURE_2D))}}}function q(e,o,a,c,i=!1){let s=c.reduce((n,h)=>n+h,0)*4,r=0;e.bindBuffer(e.ARRAY_BUFFER,o);for(let n of c)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,n,e.FLOAT,!1,s,r),e.vertexAttribDivisor(a,i?1:0),r+=n*4,a++}async function je(e){let a=M(e,null,`#version 300 es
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
}`);await a.ready();let c=(i,s)=>{let r=ne(e,{blurs:!0});return r.resize(i,i),r.draw(()=>{a.use({isPaper:s}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,r.texture),at(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),r.texture};return{clouds:c(256,0),paper:c(512,1)}}var Tt={wide:[[.52,.007,.024,.00135,2],[.875,.009,.035,-.00225,2],[.632,.017,.048,.00315,1],[.555,.031,.07,.0049,0]],tall:[[.965,.007,.024,-.0024,2],[.89,.013,.036,.0042,1],[.69,.024,.052,.00675,0]]},no=`#version 300 es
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
}`;function _t(e,{isTall:o,cape:a}){let c=M(e,no,io),i=o?Tt.tall:Tt.wide,s=e.createVertexArray();return e.bindVertexArray(s),q(e,e.createBuffer(),0,[4,1],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(i.flat()),e.STATIC_DRAW),e.bindVertexArray(null),{ready:c.ready,draw(r){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(s),c.use({...r,cape:a}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var Mt=48,co=`#version 300 es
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
}`,ie=(e,o)=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255,o],ho={morning:[ie(16772292,.75),ie(16768164,.7)],night:[ie(15775589,.6),ie(16767900,.6)]},fo={morning:{foamColor:ie(16775920,.94),shadeColor:ie(7315360,.38),sheetColor:ie(12898248,.5)},night:{foamColor:ie(8886210,.55),shadeColor:ie(1189447,.5),sheetColor:ie(3491438,.5)}};function Ze({sea:e,time:o,isTall:a}){return{shore:new Float32Array(e.shore),waveGap:a?1:1.55,...fo[o]}}function Je(e,{sea:o,time:a}){let c=M(e,co,lo),i=[],s=(...m)=>i.push(m),{random:r}=Math;for(let[m,p]of o.lights){let g=a==="morning"?420:p>1?80:14*p+4,S=a==="morning"?1:p>1?.8:.28+p*.3;for(let O=0;O<g;O++){let _=r()*S,L=(r()+r()+r()-1.5)*(a==="morning"?.17:p>1?.045:.028);s(_,m,L,r(),Math.min(1,p)*(1-.75*_/S)*(.6+.4*r())*(1-Math.abs(L)*(a==="morning"?2.5:9)),r(),r())}}let n=e.createVertexArray();e.bindVertexArray(n),q(e,e.createBuffer(),0,[4,3],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(i.flat()),e.STATIC_DRAW),e.bindVertexArray(null);let h={shore:new Float32Array(o.shore),colors:new Float32Array(ho[a].flat())};return{ready:c.ready,draw(m){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(n),c.use({...m,...h}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var Lt={wide:{ratio:2560/1250,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:625,flightHeight:.5,imageWidth:2560,sun:[.755,.547]},tall:{ratio:1100/1340,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:766,flightHeight:.52,imageWidth:1100,sun:[.8,.547]}},It=16,uo=90,mo=8,Pt=(()=>{let e=[1,0,0,0],o=[-1.15,0,0,0],i=[e,[.1,0,.17,0],o,e,[.2,0,-.17,0],o];for(let s of[-1,1]){let r=[.55,s*.12,.05,0],n=[-.3,s*.12,-.05,0],h=[.72,s*.9,.1,.45],m=[.16,s*.85,0,.42],p=[-.3,s*2.05,.06,1.15];i.push(r,h,n,h,m,n,h,p,m),i.push([-.2,s*.02,0,0],[-1.3,s*.2,0,0],o)}return new Float32Array(i.flat())})(),po=Pt.length/4,Ft=`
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
}`,So=Math.PI*2,Eo=()=>new Promise(e=>setTimeout(e));async function kt(e,{isTall:o,images:a,birdCount:c,sea:i}){let{canvas:s}=e,r=o?Lt.tall:Lt.wide,{ratio:n,grain:h}=r,m=i.horizon,p=[...r.sun,.03,.14],g=c??r.birds,S=r.unitsPerHeight*n/2,O=r.unitsPerHeight*r.flightHeight,_={birds:M(e,vo,wo),dabs:M(e,xo,bo),sky:M(e,null,We),light:M(e,null,yo),scene:M(e,null,Ao)},L=Je(e,{sea:i,time:"morning"}),N=Ze({sea:i,time:"morning",isTall:o}),K=qe({sea:i,ratio:n}),ce=_t(e,{isTall:o,cape:i.cape}),le=je(e),w=Rt({birds:g,half:S,top:O,isTall:o}),de=performance.now();for(let t=0;t<uo;t++)w.step(),!(performance.now()-de<mo)&&(await Eo(),de=performance.now());let{clouds:Te,paper:oe}=await le;await Promise.all([...Object.values(_),L,ce].map(t=>t.ready()));let[$,he,T]=(await a).map(t=>Ke(e,t)),re=ne(e),me=ne(e),I=ne(e),j=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,j),e.bufferData(e.ARRAY_BUFFER,Pt,e.STATIC_DRAW);let pe=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,pe),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:g},()=>[.72+Math.random()**2*.6,Math.random()*So,11+Math.random()*4]).flat()),e.STATIC_DRAW);let G=Array.from({length:3},()=>{let t=e.createVertexArray(),f=e.createBuffer();return e.bindVertexArray(t),q(e,j,0,[4]),q(e,f,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,w.state,e.DYNAMIC_DRAW),q(e,pe,4,[3],!0),e.bindVertexArray(null),{birds:t,positions:f}}),k=0,b,V,E,Z=0,ae=0,z=0,_e=[0,0],Me=t=>[t.x/b,E+t.y/V*(1-E)],ve=t=>({x:(t.x/b-.5)*S*2,y:(m-E-t.y/V*(1-E))*r.unitsPerHeight+It});return{resize(t){b=s.offsetWidth,V=s.offsetHeight,E=1-V/(b/n),this.setSharpness(t)},setSharpness(t){s.width=Math.round(b*t),s.height=Math.round(V*t),me.resize(s.width/2,s.height/2);let f=Math.min(1,(o?260:640)/s.width);re.resize(s.width*f,s.height*f),I.resize(s.width*f/2,s.height*f/2),z=0},step(t){Z+=t/1e3,K.step(t),ae=Math.min(ae+t/1e3,De*3);let f=!1;for(;ae>=De;)w.step(),ae-=De,f=!0;f&&(k=(k+1)%G.length,e.bindBuffer(e.ARRAY_BUFFER,G[k].positions),e.bufferSubData(e.ARRAY_BUFFER,0,w.state,0,w.count*rt))},draw(){let t={clouds:Te,paper:oe,crop:E,pan:_e,seconds:Z,ratio:n,grain:h,waterline:m,sun:p,painting:$,mask:he},f={...t,top:O,toScreen:[1/(S*2),1/r.unitsPerHeight],behind:De-ae,birdSize:r.birdSize,paperScale:[h,h/n]};(z===0||z%4===1)&&me.draw(()=>{_.sky.use({...t,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(z===0||z%4===3)&&I.draw(()=>{_.light.use(t),e.drawArrays(e.TRIANGLES,0,3)}),z++,e.bindVertexArray(G[k].birds),e.enable(e.BLEND),re.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let y of[0,1])_.dabs.use({...f,mirrored:y}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,w.count)}),e.viewport(0,0,s.width,s.height),e.disable(e.BLEND),_.scene.use({...t,...N,...K.view,detail:Math.max(0,Math.log2(r.imageWidth/s.width)),pixels:s.width/n,skyNow:me.texture,light:I.texture,dabs:re.texture}),e.drawArrays(e.TRIANGLES,0,3),L.draw(t),ce.draw({...t,sails:T}),e.bindVertexArray(G[k].birds),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),_.birds.use(f),e.drawArraysInstanced(e.TRIANGLES,0,po,w.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(t,f){_e=[t,f]},setPointer(t){w.setPointer(t&&ve(t))},touch(t){let[f,y]=Me(t),A=ve(t);w.scareAt(A)||K.add(f,y)},thin:w.thin}}var Dt=[[1,0],[2,1],[0,2],[1,2],[2,2]],Ot=[[1,0],[2,0],[0,1],[1,1],[1,2]];function Gt(e,o){let a=Uint8Array.from({length:e*o},()=>Math.random()<.2?1:0),c=new Uint8Array(a.length),i=0,s=(n,h)=>(h+o)%o*e+(n+e)%e;function r(){i=0;for(let n=0;n<o;n++)for(let h=0;h<e;h++){let m=0;for(let g=-1;g<=1;g++)for(let S=-1;S<=1;S++)(S||g)&&(m+=a[s(h+S,n+g)]);let p=n*e+h;c[p]=m===3||m===2&&a[p]?1:0,i+=c[p]}[a,c]=[c,a]}for(let n=0;n<40;n++)r();return{step:r,isAlive:n=>a[n]===1,get density(){return i/a.length},add(n,h,m){for(let[p,g]of n)a[s(h+p,m+g)]=1}}}var zt={wide:{ratio:2560/1700,grain:2560/256,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},Ee=.19,st=.62,Ro=1.15,go=1.5,nt=4,To=`#version 300 es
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
}`,Y=(e,o)=>e+Math.random()*(o-e),Ne=(e,o,a)=>Math.max(o,Math.min(a,e));async function Ct(e,{isTall:o,images:a,sea:c}){let{canvas:i}=e,s=o?zt.tall:zt.wide,{columns:r,ratio:n}=s,h=c.horizon,m=1/r,p=m*n,g=Math.floor((st-Ee)/p),S={stars:M(e,To,_o),faintStars:M(e,Mo,Lo),shootingStar:M(e,No,Io),sky:M(e,null,We),light:M(e,null,Po),mirror:M(e,null,Fo),scene:M(e,null,ko)},O=Je(e,{sea:c,time:"night"}),_=Ze({sea:c,time:"night",isTall:o}),L=qe({sea:c,ratio:n}),{clouds:N,paper:K}=await je(e);await Promise.all([...Object.values(S),O].map(l=>l.ready()));let[ce,le]=(await a).map(l=>Ke(e,l)),w=ne(e),de=ne(e,{blurs:!0}),Te=ne(e),oe=ne(e),$=Gt(r,g),he=r*g,T=new Float32Array(he*nt).fill(-100),re=new Float32Array(Array.from({length:he},(l,d)=>{let x=(d%r+.5+Y(-.17,.17))*m,v=Ee+(Math.floor(d/r)+.5+Y(-.17,.17))*p;return[x,v,Ne((v-Ee+.01)/.15,0,1),Math.random()]}).flat()),me=new Float32Array(Array.from({length:s.faint},()=>{let l=Math.random(),d=Math.random()<.5?.47-(l-.3)*.45+Y(-.06,.06)+Y(-.06,.06):Y(.17,.62);return[l,d,Ne((d-.17)/.15,0,1)*Y(.25,.85),Math.random()]}).flat()),I=e.createVertexArray();e.bindVertexArray(I),q(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,re,e.STATIC_DRAW);let j=e.createBuffer();q(e,j,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,T,e.DYNAMIC_DRAW);let pe=e.createVertexArray();e.bindVertexArray(pe),q(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,me,e.STATIC_DRAW),e.bindVertexArray(null);let G,k,b,V=0,E=0,Z=1,ae=[0,0],z=[],_e=5,Me=[.7,.4],ve=0,t=0,f=[0,0,0,0],y=!1,A=null,u=0;function R({isNewGeneration:l}){for(let d=0,x=0;d<he;d++,x+=nt){let v=$.isAlive(d)?1:0;if(l){let D=Math.max(0,T[x+1]);T[x+2]=D&&v?Math.max(0,T[x+2])+1:0,T[x]=D}T[x+1]=v}e.bindBuffer(e.ARRAY_BUFFER,j),e.bufferSubData(e.ARRAY_BUFFER,0,T)}function P(){$.step(),$.density<.05&&$.add(Dt,Math.floor(Y(0,r)),Math.floor(Y(0,g))),R({isNewGeneration:!0})}function J(l,d,x){$.add([[0,0]],l,d);let v=(d*r+(l+r)%r)*nt;T[v]=1,T[v+2]=0,T[v+3]=x}let Q=(l,d)=>[Ne(Math.floor(l/m),0,r-1),Ne(Math.floor((d-Ee)/p),0,g-1)];function we(l,d,x=E){let[v,D]=Q(l,d);for(let[H,fe]of Ot)J(v-1+H,Ne(D-1,0,g-3)+fe,x);R({isNewGeneration:!1})}function xe(l,d,x=Y(1.1,1.5)){let v=l<.3?!1:l>.7?!0:Math.random()<.5,D=Math.min(Y(.28,.42)*(o?.8:1),(d-Ee+.05)/.6),H=l+(v?-1:1)*D/Math.max(1,n)*1.1;z.push({path:[H,d-D*.6,l,d],startedAt:E,lasts:x}),_e=E+Y(14,26)}let B=()=>xe(Y(.36,.68),Y(.42,.53));function U(){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(pe),S.faintStars.use({seconds:E,pixels:b*(o?.9:Math.max(.8,G/1280))}),e.drawArrays(e.POINTS,0,s.faint),e.bindVertexArray(I),S.stars.use({seconds:E,phase:Z,cell:m,ratio:n,starSize:s.starSize,hand:f}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,he),e.bindVertexArray(null);for(let{path:l,startedAt:d,lasts:x}of z){let v=Ne((E-d)/x,0,1);S.shootingStar.use({path:l,progress:v,ratio:n,thickness:o?.006:.008,strength:Math.min(1,v*6)*Math.min(1,(1-v)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}R({isNewGeneration:!0}),P();let F=l=>[l.x/G,l.y/k];function ze(l,[d,x],v){return Math.hypot(l.x-d*G,l.y-x*k)<Math.max(22,v*k)}return{resize(l){G=i.offsetWidth,k=i.offsetHeight,this.setSharpness(l)},setSharpness(l){i.width=Math.round(G*l),i.height=Math.round(k*l),w.resize(i.width/2,i.height/2),b=Math.min(l,go),de.resize(G*b,k*b);let d=Math.min(1,(o?220:480)/i.width);oe.resize(i.width*d,i.height*d),Te.resize(i.width*d/2,i.height*d/2),V=0},step(l){E+=l/1e3,Z+=l/1e3/Ro,A||E<u?Z=Math.min(Z,1):Z>=1&&(Z%=1,P());for(let d of z)d.hasLanded||E<d.startedAt+d.lasts*.8||(d.hasLanded=!0,Me=d.path.slice(2),ve=1,we(...Me));z=z.filter(({startedAt:d,lasts:x})=>E<d+x),!z.length&&E>_e&&B(),ve*=Math.exp(-l/1100),t+=(ve-t)*(1-Math.exp(-l/130)),f[2]+=((y?1:0)-f[2])*(1-Math.exp(-l/260)),L.step(l)},draw(){let l={clouds:N,paper:K,mask:le,seconds:E,pan:ae,ratio:n,grain:s.grain,waterline:h,crop:0,painting:ce,sun:[0,2,0,.01],stars:de.texture,softness:Math.log2(G*b/s.softAt)},d=V++===0;de.draw(U),(d||V%4===1)&&w.draw(()=>{S.sky.use({...l,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(d||V%4===3)&&Te.draw(()=>{S.light.use(l),e.drawArrays(e.TRIANGLES,0,3)}),(d||V%2===0)&&oe.draw(()=>{S.mirror.use(l),e.drawArrays(e.TRIANGLES,0,3)}),e.viewport(0,0,i.width,i.height),S.scene.use({...l,..._,...L.view,landing:Me,couple:[...c.couple,t>.004?t:0],detail:Math.max(0,Math.log2(s.imageWidth/i.width)),pixels:i.width/n,skyNow:w.texture,light:Te.texture,mirror:oe.texture}),e.drawArrays(e.TRIANGLES,0,3),O.draw(l)},setPan(l,d){ae=[l,d]},setPointer(l){y=!!l,l&&(f=[...F(l),f[2],0])},drag(l,{isStill:d=!1}={}){let[x,v]=F(l);if(!A&&(v<Ee||v>st))return;let[D,H]=Q(x,v),[fe,be]=A??[D,H],X=Math.max(1,Math.abs(D-fe),Math.abs(H-be));if(!(A&&D===fe&&H===be)){for(let ee=1;ee<=X;ee++)J(Math.round(fe+(D-fe)*ee/X),Math.round(be+(H-be)*ee/X),d?E-1:E);A=[D,H],R({isNewGeneration:!1})}},release(){A&&(u=E+.9),A=null},touch(l,{isStill:d=!1}={}){let[x,v]=F(l);d?v>Ee&&v<h&&we(x,v,E-1):ze(l,c.couple,c.couple[2]*2)?B():v<h?xe(x,Ne(v,Ee+.05,st),.95):L.add(x,v)}}}var Ut={"morning-wide":{horizon:.635,shore:[.07,.0741,.0813,.0905,.1012,.1135,.127,.1419,.1576,.1737,.1902,.2071,.2246,.2433,.2627,.2829,.3037,.3252,.3483,.3726,.3963,.4195,.4416,.4638,.4875,.512,.5367,.5619,.5875,.6139,.6411,.668,.6951,.7232,.7521,.7814,.8118,.8445,.8792,.9143,.9495,.9845,1.0204,1.0567,1.0917,1.126,1.1602,1.1943],lights:[[.755,4]],cape:.445},"morning-tall":{horizon:.635,shore:[.05,.054,.0611,.0701,.0809,.0934,.1077,.1236,.1401,.1563,.1724,.1882,.2046,.2226,.2416,.2615,.2821,.3034,.3281,.3547,.3792,.4014,.4202,.4384,.4599,.4823,.5049,.5278,.551,.5756,.6016,.6263,.6506,.677,.7047,.733,.7633,.7988,.8387,.879,.9191,.9581,.9988,1.04,1.0776,1.1127,1.1471,1.1807],lights:[[.8,4]],cape:.62},"night-wide":{horizon:.625,shore:[.07,.0785,.0901,.1033,.1178,.1334,.15,.1677,.1865,.2056,.2244,.2431,.2616,.2805,.3003,.3208,.3417,.3629,.3848,.4088,.4332,.4561,.4776,.4971,.5173,.5391,.5611,.5832,.6054,.628,.6516,.6751,.6978,.7213,.7457,.7706,.7961,.824,.855,.8865,.918,.9488,.9802,1.0121,1.0421,1.0705,1.0984,1.1258],lights:[[.3521,.63],[.0291,.64],[.1587,.37],[.1296,.72],[.1636,.35],[.2211,.43],[.3705,.36],[.2887,.48],[.2437,.84],[.0326,.6],[.4221,.48],[.2395,.36],[.0545,.37],[.4107,.36],[.1255,.55],[.3017,.46],[.2648,.36],[.3776,.37],[.2185,.54],[.3998,.72],[.026,.4],[.2673,.4],[.3053,.44],[.3009,.81],[.0803,.41],[.4016,.36],[.2348,.38],[.2216,.42],[.2628,.65],[.3364,.41],[.0597,.51],[.3581,.58],[.0231,.35],[.3361,.87],[.6,1.32],[.665,1.51],[.765,1.27],[.84,1.42],[.93,1.31]],couple:[.4607,.8167,.0215],cape:.47},"night-tall":{horizon:.625,shore:[.05,.0583,.0698,.0828,.0971,.1128,.1299,.1486,.1692,.1896,.2085,.2265,.2432,.2603,.2792,.2991,.3196,.3404,.3624,.3893,.4169,.4401,.4592,.4729,.488,.5069,.5258,.5445,.5633,.5827,.6044,.6256,.6442,.6645,.6871,.7104,.735,.7656,.8038,.843,.882,.9187,.9569,.9962,1.0302,1.0599,1.0882,1.1149],lights:[[.1129,.48],[.28,.46],[.4588,.41],[.4401,.49],[.185,.35],[.0206,.41],[.4908,.41],[.0217,.57],[.0958,.65],[.1271,.39],[.0836,.45],[.0086,.55],[.3724,.5],[.001,.45],[.0396,.36],[.3808,.48],[.3215,.84],[.043,.6],[.5568,.48],[.3159,.36],[.0719,.37],[.5417,.36],[.1655,.55],[.398,.46],[.3493,.36],[.4981,.37],[.2882,.54],[.5274,.72],[.0343,.4],[.3526,.4],[.4027,.44],[.397,.81],[.106,.41],[.5297,.36],[.7,1.28],[.765,1.42],[.83,1.26],[.9,1.36],[.965,1.28]],couple:[.3866,.8384,.0165],cape:.62}};var Do={wide:1.5,tall:2},Oo=.7,Go={wide:2560,tall:1100},Yt=[1,.8,.6],zo=21,Bo=30,Co=10,it={x:.0045,y:.006},Uo=420,dt=matchMedia("(max-width: 760px)"),$t=matchMedia("(prefers-reduced-motion: reduce)"),ge=[{name:"morning",create:kt,antialias:!0},{name:"night",create:Ct,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),Ge=0,Ie=0,ht=0,Re=16,ft=0,Vt=1/0,ct=!0,ut={x:0,y:0};function mt(){let e=dt.matches?"tall":"wide",o=Math.min(devicePixelRatio||1,Do[e],Go[e]/innerWidth);return Math.max(Math.min(o,Oo),o*Yt[Ge])}async function Vo(e){let{canvas:o,name:a,create:c,antialias:i}=e,s=dt.matches,r=o.getContext("webgl2",{alpha:!1,antialias:i,depth:!1,powerPreference:"low-power"});if(!r)return;let n=document.querySelector(".painting img"),{pathname:h,search:m}=new URL(n.currentSrc||n.src),p=h.endsWith(".avif")?"avif":"webp",g=`${a}-${s?"tall":"wide"}`,S=[`${g}.${p}`,`${g}-mask.webp`];a==="morning"&&S.push("boats.webp");let O=Promise.all(S.map(L=>gt(`/img/${L}${m}`))),_=await c(r,{isTall:s,images:O,sea:Ut[g]});for(let L of await O)L.close();e.canvas===o&&(e.scene=_,_.resize(mt()),_.step(0),_.draw(),o.classList.add("ready"),pt())}function Ho(e){e.hasStarted=!0,Vo(e).catch(o=>console.warn(`The ${e.name} painting stays still.`,o))}function Xt(e){let{canvas:o}=e,a=o.cloneNode();a.classList.remove("ready"),Kt.unobserve(o),o.replaceWith(a),o.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:a,scene:null,isVisible:!1,hasStarted:!1}),jt(e)}function qt(e){Ie=requestAnimationFrame(qt);let o=Math.min(100,e-ht);ht=e,Re+=(Math.min(o,50)-Re)*.06;let a=Math.abs(o-Re)<Re*.3?Re:o;Yo();for(let c of ge)!c.isVisible||!c.scene||(Wo(c,a),c.scene.step(a),c.scene.draw())}function Wo({canvas:e,scene:o,pan:a},c){let i=e.getBoundingClientRect(),s=Math.max(-1,Math.min(1,(innerHeight/2-(i.top+i.height/2))/innerHeight)),r=1-Math.exp(-c/Uo);a[0]+=(ut.x*it.x-a[0])*r,a[1]+=(ut.y*it.y*.5+s*it.y-a[1])*r,o.setPan(a[0],a[1])}function pt(){let e=!$t.matches&&ge.some(({isVisible:o,scene:a})=>o&&a);e&&!Ie?(ht=performance.now(),ft=0,Ie=requestAnimationFrame(qt)):!e&&Ie&&(cancelAnimationFrame(Ie),Ie=0)}function Ht(e){Ge=e;for(let{scene:o}of ge)o?.setSharpness(mt())}function Yo(){if(!(!ct||++ft<Bo||Re<zo)){if(ft=0,Re>Vt*.93){ct=!1,Ht(Ge-1);return}Ge<Yt.length-1?(Vt=Re,Ht(Ge+1)):ct=ge[0].scene?.thin()??!1}}function lt(e,o){let a=e.getBoundingClientRect();return{x:o.clientX-a.left,y:o.clientY-a.top}}var Kt=new IntersectionObserver(e=>{for(let{target:o,isIntersecting:a}of e){let c=ge.find(({canvas:i})=>i===o);c&&(c.isVisible=a)}pt()});function jt(e){let{canvas:o}=e;Kt.observe(o);let a=new IntersectionObserver(([{isIntersecting:r}])=>{r&&(a.disconnect(),e.canvas===o&&Ho(e))},{rootMargin:"100% 0%"});a.observe(o);let c=null,i=!1,s=(r,...n)=>{let h=!Ie;e.scene?.[r]?.(...n,{isStill:h}),h&&e.scene?.draw()};o.addEventListener("pointerdown",r=>{!r.isPrimary||r.button||(c=lt(o,r),i=!1)}),o.addEventListener("pointermove",r=>{if(!r.isPrimary)return;let n=lt(o,r);if(e.scene?.setPointer(n),!(!c||!e.scene?.drag)){if(!i){let h=Math.abs(n.x-c.x);if(h<Co||h<Math.abs(n.y-c.y))return;i=!0,o.setPointerCapture(r.pointerId),s("drag",c)}s("drag",n)}});for(let r of["pointerleave","pointerup","pointercancel"])o.addEventListener(r,n=>{n.isPrimary&&(c=null,i&&e.scene?.release(),(r!=="pointerup"||n.pointerType!=="mouse")&&e.scene?.setPointer(null))});o.addEventListener("click",r=>{i||s("touch",lt(o,r)),i=!1}),o.addEventListener("webglcontextlost",()=>{e.canvas===o&&++e.losses<4&&Xt(e)})}for(let e of ge)jt(e);var Wt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Wt){Wt=innerWidth;for(let{scene:e}of ge)e?.resize(mt()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(ut={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});dt.addEventListener("change",()=>ge.forEach(Xt));$t.addEventListener("change",pt);
