var ye=.03333333333333333,We=7,ee=7,mt=5,Yt=5.6,Me=64,Wt=52,$t=112,dt=20,be=22,fe={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},qt=Math.PI*2,Se=(e,o,a)=>Math.max(o,Math.min(a,e));function pt({birds:e,half:o,top:a,isTall:i}){let c=new Float32Array(e*We),[n,s,l,f,u,m,y,x,P,R,I,N]=Array.from({length:12},()=>new Float32Array(e)),$=new Int32Array(e*ee),te=new Uint8Array(e),T=new Float32Array(ee),A=Array.from({length:3},()=>new Float32Array(Me+1)),ne=-o-120,ie=480,V=Math.ceil((o*2+240)/be)+2,Y=Math.ceil((a+90)/be)+2,k=Math.ceil(840/be)+2,O=new Int32Array(V*Y*k+1),q=new Int32Array(e),J=new Int32Array(e),M=e,W=40,G=0,z=5,D=null;function X(t){let r=o*(i?.24:.46),d=Math.sin(t/15-.6)**3;return[r*Math.sin(t/5.9)+o*.1*Math.sin(t/2.5)-o*.06,a*(.54+.19*d+.07*Math.sin(t/3.6+1)),900+170*Math.sin(t/5+2)+40*Math.sin(t/1.9)]}function E(){let t=Yt*(.68+.32*Math.sin(W/6.3));for(let r=0;r<=Me;r++){let d=X(W-r/Me*t);for(let p=0;p<3;p++)A[p][r]=d[p]}}function Q(){E();for(let t=0;t<e;t++){I[t]=Math.random()**1.25*(Me-1);let r=Math.floor(I[t]),d=20+(i?125:150)*Math.random()**1.6,p=Math.random()*qt,L=Math.random()*2-1,U=Math.sqrt(1-L*L)*d;y[t]=Math.cos(p)*U,x[t]=L*d*.5,P[t]=Math.sin(p)*U,n[t]=A[0][r]+y[t],s[t]=A[1][r]+x[t],l[t]=A[2][r]+P[t],f[t]=A[0][r]-A[0][r+1]+Math.random()-.5,u[t]=Math.random()-.5,m[t]=A[2][r]-A[2][r+1]+Math.random()-.5;let h=75/Math.hypot(f[t],u[t],m[t]);f[t]*=h,u[t]*=h,m[t]*=h,N[t]=fe.rests}}function K(){O.fill(0);for(let t=0;t<M;t++){let r=Se((n[t]-ne)/be|0,1,V-2),d=Se((s[t]/be|0)+1,1,Y-2),p=Se((l[t]-ie)/be|0,1,k-2);q[t]=(p*Y+d)*V+r,O[q[t]]++}for(let t=1;t<O.length;t++)O[t]+=O[t-1];for(let t=0;t<M;t++)J[--O[q[t]]]=t}function b(t){let r=t*ee,d=0;for(let p=-1;p<=1;p++)for(let L=-1;L<=1;L++){let U=q[t]+(p*Y+L)*V-1,h=O[U+3];for(let v=O[U];v<h;v++){let w=J[v],S=n[w]-n[t],C=s[w]-s[t],le=l[w]-l[t],F=S*S+C*C+le*le;if(d===ee&&F>=T[ee-1]||w===t)continue;let _=d<ee?d++:ee-1;for(;_>0&&T[_-1]>F;)T[_]=T[_-1],$[r+_]=$[r+_-1],_--;T[_]=F,$[r+_]=w}}te[t]=d}function oe(t){for(let r=0;r<te[t];r++)N[$[t*ee+r]]=0;N[t]=0}function ce(){let t=ye;W+=t,E(),K();for(let r=G%mt;r<M;r+=mt)b(r);G++,z-=t,z<0&&(z=5+Math.random()*7,oe(Math.floor(Math.random()*M)));for(let r=0;r<M;r++){let d=n[r],p=s[r],L=l[r],U=f[r],h=u[r],v=m[r],w=0,S=0,C=0,le=0,F=te[r];if(F){let we=0,xe=0,he=0,Ae=0,ct=0,lt=0,ht=0,ft=0,ut=0;for(let Re=r*ee,Ht=Re+F;Re<Ht;Re++){let re=$[Re],Te=d-n[re],_e=p-s[re],ge=L-l[re];we+=Te,xe+=_e,he+=ge,Ae+=f[re],ct+=u[re],lt+=m[re];let He=Math.sqrt(Te*Te+_e*_e+ge*ge)+.1;if(He<dt){let Ye=(1-He/dt)/He;ht+=Te*Ye,ft+=_e*Ye,ut+=ge*Ye}N[re]>fe.copiesAfter&&N[re]<fe.copiesUntil&&le++}w=-we/F*1.2+(Ae/F-U)*2.3+ht*95,S=-xe/F*1.2+(ct/F-h)*2.3+ft*95,C=-he/F*1.2+(lt/F-v)*2.3+ut*95}let _=I[r]|0,Ge=I[r]-_,ze=A[0][_]+(A[0][_+1]-A[0][_])*Ge+y[r]-d,Be=A[1][_]+(A[1][_+1]-A[1][_])*Ge+x[r]-p,Ue=A[2][_]+(A[2][_+1]-A[2][_])*Ge+P[r]-L,st=Math.sqrt(ze*ze+Be*Be+Ue*Ue)+1,Ce=Math.min(110,st*.55)/st;w+=ze*Ce,S+=Be*Ce*1.7,C+=Ue*Ce,w+=Math.sin(p/55+L/90+W*.6)*15,S+=Math.cos(d/80+W*.5)*17;let de=900/L;if(p<40&&(S+=(40-p)*4),p*de>a&&(S-=(p*de-a)*4),d*de<-o&&(w+=90),d*de>o&&(w-=90),D){let we=d*de-D.x,xe=p*de-D.y,he=Math.sqrt(we*we+xe*xe)+1;if(he<115){let Ae=(1-he/115)*520/he;w+=we*Ae,S+=xe*Ae,he<60&&N[r]>fe.rests&&(N[r]=0)}}N[r]+=t,le>1&&N[r]>fe.rests&&(N[r]=0);let pe=U+w*t,Ve=h+S*t,ve=v+C*t,nt=Math.sqrt(pe*pe+Ve*Ve+ve*ve)||1,Xe=Se(nt,Wt,$t)/nt;f[r]=pe*Xe,u[r]=Ve*Xe,m[r]=ve*Xe;let Vt=Math.sqrt(pe*pe+ve*ve)+1,Xt=(C*pe-w*ve)/Vt,it=Se(Xt/85,-1,1);N[r]<fe.lasts&&(it+=Math.sin(N[r]/fe.lasts*Math.PI)*1.25),R[r]+=(it-R[r])*.22}for(let r=0,d=0;r<M;r++)c[d++]=n[r]+=f[r]*t,c[d++]=s[r]+=u[r]*t,c[d++]=l[r]+=m[r]*t,c[d++]=f[r],c[d++]=u[r],c[d++]=m[r],c[d++]=R[r]}return Q(),{state:c,step:ce,get count(){return M},setPointer(t){D=t},startleAt(t){let r=0,d=1/0;for(let p=0;p<M;p++){let L=900/l[p],U=Math.hypot(n[p]*L-t.x,s[p]*L-t.y);U>d||(d=U,r=p)}oe(r)},thin(){return M<=e*.4?!1:(M=Math.round(M*.8),te.fill(0),!0)}}}var ue=`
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
`,Le=`#version 300 es
${ue}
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
}`,Ie=`${ue}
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
`,Ne=`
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
`;var Kt=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function g(e,o,a){let i=e.createProgram();for(let[n,s]of[[e.VERTEX_SHADER,o??Kt],[e.FRAGMENT_SHADER,a]]){let l=e.createShader(n);e.shaderSource(l,s.trim()),e.compileShader(l),e.attachShader(i,l)}e.linkProgram(i);let c={};return{async ready(){let n=e.getExtension("KHR_parallel_shader_compile");for(;n&&!e.isContextLost()&&!e.getProgramParameter(i,n.COMPLETION_STATUS_KHR);)await new Promise(s=>setTimeout(s,10));if(!e.getProgramParameter(i,e.LINK_STATUS)){let s=(e.getAttachedShaders(i)??[]).map(l=>e.getShaderInfoLog(l));throw new Error([e.getProgramInfoLog(i),...s].join(`
`))}for(let s=0;s<e.getProgramParameter(i,e.ACTIVE_UNIFORMS);s++){let{name:l,type:f}=e.getActiveUniform(i,s);c[l.replace("[0]","")]={type:f,location:e.getUniformLocation(i,l)}}},use(n){e.useProgram(i);let s=0;for(let[l,f]of Object.entries(n)){if(!c[l])continue;let{location:u,type:m}=c[l];m===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,f),e.uniform1i(u,s++)):m===e.FLOAT?f.length?e.uniform1fv(u,f):e.uniform1f(u,f):m===e.FLOAT_VEC2?e.uniform2fv(u,f):m===e.FLOAT_VEC4&&e.uniform4fv(u,f)}}}}function $e(e,{minify:o,magnify:a=e.LINEAR,wrap:i}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,i)}async function vt(e){let o=await fetch(e);if(!o.ok)throw new Error(`${e}: ${o.status}`);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Fe(e,o){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),$e(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),a}function j(e,{blurs:o=!1}={}){let a=e.createTexture(),i=e.createFramebuffer(),c=0,n=0;return{texture:a,resize(s,l){c=Math.max(1,Math.round(s)),n=Math.max(1,Math.round(l)),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,c,n,0,e.RGBA,e.UNSIGNED_BYTE,null),$e(e,{minify:o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(s){e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(0,0,c,n),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),s(),e.bindFramebuffer(e.FRAMEBUFFER,null),o&&(e.bindTexture(e.TEXTURE_2D,a),e.generateMipmap(e.TEXTURE_2D))}}}function H(e,o,a,i,c=!1){let n=i.reduce((l,f)=>l+f,0)*4,s=0;e.bindBuffer(e.ARRAY_BUFFER,o);for(let l of i)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,l,e.FLOAT,!1,n,s),e.vertexAttribDivisor(a,c?1:0),s+=l*4,a++}async function Pe(e){let a=g(e,null,`#version 300 es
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
}`);await a.ready();let i=(c,n)=>{let s=j(e,{blurs:!0});return s.resize(c,c),s.draw(()=>{a.use({isPaper:n}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,s.texture),$e(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),s.texture};return{clouds:i(256,0),paper:i(512,1)}}var wt={wide:[[.52,.007,.024,.00135,2],[.875,.009,.035,-.00225,2],[.632,.017,.048,.00315,1],[.555,.031,.07,.0049,0]],tall:[[.965,.007,.024,-.0024,2],[.89,.013,.036,.0042,1],[.69,.024,.052,.00675,0]]},jt=`#version 300 es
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
}`,Zt=`#version 300 es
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
}`;function xt(e,{isTall:o,cape:a}){let i=g(e,jt,Zt),c=o?wt.tall:wt.wide,n=e.createVertexArray();return e.bindVertexArray(n),H(e,e.createBuffer(),0,[4,1],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c.flat()),e.STATIC_DRAW),e.bindVertexArray(null),{ready:i.ready,draw(s){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(n),i.use({...s,cape:a}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var bt=48,Jt=`#version 300 es
precision highp float;
layout(location = 0) in vec4 one; // how far down, which light, how far to the side, a random number
layout(location = 1) in vec3 two; // strength, two random numbers

uniform float seconds, ratio, crop, waterline;
uniform float shore[${bt}]; // where the beach meets the water, from the horizon down
uniform vec2 pan;
uniform vec4 colors[2];

out vec2 at;
out vec4 color;
out vec3 character;
out vec2 screen;

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .9999) * ${bt-1}.;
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
}`,Qt=`#version 300 es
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
}`,Z=(e,o)=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255,o],eo={morning:[Z(16772292,.75),Z(16768164,.7)],night:[Z(15775589,.6),Z(16767900,.6)]},to={morning:{foamColor:Z(16775920,.94),shadeColor:Z(7315360,.38),sheetColor:Z(12898248,.5)},night:{foamColor:Z(8886210,.55),shadeColor:Z(1189447,.5),sheetColor:Z(3491438,.5)}};function ke({sea:e,time:o,isTall:a}){return{shore:new Float32Array(e.shore),waveGap:a?1:1.55,...to[o]}}function De(e,{sea:o,time:a}){let i=g(e,Jt,Qt),c=[],n=(...u)=>c.push(u),{random:s}=Math;for(let[u,m]of o.lights){let y=a==="morning"?420:m>1?80:14*m+4,x=a==="morning"?1:m>1?.8:.28+m*.3;for(let P=0;P<y;P++){let R=s()*x,I=(s()+s()+s()-1.5)*(a==="morning"?.17:m>1?.045:.028);n(R,u,I,s(),Math.min(1,m)*(1-.75*R/x)*(.6+.4*s())*(1-Math.abs(I)*(a==="morning"?2.5:9)),s(),s())}}let l=e.createVertexArray();e.bindVertexArray(l),H(e,e.createBuffer(),0,[4,3],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c.flat()),e.STATIC_DRAW),e.bindVertexArray(null);let f={shore:new Float32Array(o.shore),colors:new Float32Array(eo[a].flat())};return{ready:i.ready,draw(u){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(l),i.use({...u,...f}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var yt={wide:{ratio:2560/1250,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:625,flightHeight:.5,imageWidth:2560,sun:[.755,.547]},tall:{ratio:1100/1340,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:766,flightHeight:.52,imageWidth:1100,sun:[.8,.547]}},St=16,oo=90,ro=8,Et=(()=>{let e=[1,0,0,0],o=[-1.15,0,0,0],c=[e,[.1,0,.17,0],o,e,[.2,0,-.17,0],o];for(let n of[-1,1]){let s=[.55,n*.12,.05,0],l=[-.3,n*.12,-.05,0],f=[.72,n*.9,.1,.45],u=[.16,n*.85,0,.42],m=[-.3,n*2.05,.06,1.15];c.push(s,f,l,f,u,l,f,m,u),c.push([-.2,n*.02,0,0],[-1.3,n*.2,0,0],o)}return new Float32Array(c.flat())})(),ao=Et.length/4,Rt=`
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
    waterline - (world.y - ${St}.) * depth * toScreen.y) - pan * 1.5 * depth;
}

vec4 onScreen(vec2 at) {
  return vec4(at.x * 2. - 1., 1. - (at.y - crop) / (1. - crop) * 2., 0., 1.);
}

// far birds dissolve in the haze
float inkOf(vec3 world) {
  return mix(1., .42, smoothstep(780., 1250., world.z)) * mix(.82, 1., fract(character.y));
}
`,so=`#version 300 es
${Rt}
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
}`,no=`#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`,io=`#version 300 es
${Rt}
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
}`,co=`#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`,lo=`#version 300 es
${ue}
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
}`,ho=`#version 300 es
${Ie}
${Ne}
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
    ripple *= smoothstep(.6, 1., textureLod(mask, near, 3.).g);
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
}`,fo=Math.PI*2,uo=()=>new Promise(e=>setTimeout(e));async function Tt(e,{isTall:o,images:a,birdCount:i,sea:c}){let{canvas:n}=e,s=o?yt.tall:yt.wide,{ratio:l,grain:f}=s,u=c.horizon,m=[...s.sun,.03,.14],y=i??s.birds,x=s.unitsPerHeight*l/2,P=s.unitsPerHeight*s.flightHeight,R={birds:g(e,so,no),dabs:g(e,io,co),sky:g(e,null,Le),light:g(e,null,lo),scene:g(e,null,ho)},I=De(e,{sea:c,time:"morning"}),N=ke({sea:c,time:"morning",isTall:o}),$=xt(e,{isTall:o,cape:c.cape}),te=Pe(e),T=pt({birds:y,half:x,top:P,isTall:o}),A=performance.now();for(let t=0;t<oo;t++)T.step(),!(performance.now()-A<ro)&&(await uo(),A=performance.now());let{clouds:ne,paper:ie}=await te;await Promise.all([...Object.values(R),I,$].map(t=>t.ready()));let[V,Y,k]=(await a).map(t=>Fe(e,t)),O=j(e),q=j(e),J=j(e),M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,Et,e.STATIC_DRAW);let W=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,W),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:y},()=>[.72+Math.random()**2*.6,Math.random()*fo,11+Math.random()*4]).flat()),e.STATIC_DRAW);let G=Array.from({length:3},()=>{let t=e.createVertexArray(),r=e.createBuffer();return e.bindVertexArray(t),H(e,M,0,[4]),H(e,r,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,T.state,e.DYNAMIC_DRAW),H(e,W,4,[3],!0),e.bindVertexArray(null),{birds:t,positions:r}}),z=0,D,X,E,Q=0,K=0,b=0,oe=[0,0],ce=t=>({x:(t.x/D-.5)*x*2,y:(u-E-t.y/X*(1-E))*s.unitsPerHeight+St});return{resize(t){D=n.offsetWidth,X=n.offsetHeight,E=1-X/(D/l),this.setSharpness(t)},setSharpness(t){n.width=Math.round(D*t),n.height=Math.round(X*t),q.resize(n.width/2,n.height/2);let r=Math.min(1,(o?260:640)/n.width);O.resize(n.width*r,n.height*r),J.resize(n.width*r/2,n.height*r/2),b=0},step(t){Q+=t/1e3,K=Math.min(K+t/1e3,ye*3);let r=!1;for(;K>=ye;)T.step(),K-=ye,r=!0;r&&(z=(z+1)%G.length,e.bindBuffer(e.ARRAY_BUFFER,G[z].positions),e.bufferSubData(e.ARRAY_BUFFER,0,T.state,0,T.count*We))},draw(){let t={clouds:ne,paper:ie,crop:E,pan:oe,seconds:Q,ratio:l,grain:f,waterline:u,sun:m,painting:V,mask:Y},r={...t,top:P,toScreen:[1/(x*2),1/s.unitsPerHeight],behind:ye-K,birdSize:s.birdSize,paperScale:[f,f/l]};(b===0||b%4===1)&&q.draw(()=>{R.sky.use({...t,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(b===0||b%4===3)&&J.draw(()=>{R.light.use(t),e.drawArrays(e.TRIANGLES,0,3)}),b++,e.bindVertexArray(G[z].birds),e.enable(e.BLEND),O.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let d of[0,1])R.dabs.use({...r,mirrored:d}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,T.count)}),e.viewport(0,0,n.width,n.height),e.disable(e.BLEND),R.scene.use({...t,...N,detail:Math.max(0,Math.log2(s.imageWidth/n.width)),pixels:n.width/l,skyNow:q.texture,light:J.texture,dabs:O.texture}),e.drawArrays(e.TRIANGLES,0,3),I.draw(t),$.draw({...t,sails:k}),e.bindVertexArray(G[z].birds),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),R.birds.use(r),e.drawArraysInstanced(e.TRIANGLES,0,ao,T.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(t,r){oe=[t,r]},setPointer(t){T.setPointer(t&&ce(t))},touch(t){T.startleAt(ce(t))},thin:T.thin}}var _t=[[1,0],[2,1],[0,2],[1,2],[2,2]],qe=[[1,0],[2,0],[0,1],[1,1],[1,2]];function gt(e,o){let a=Uint8Array.from({length:e*o},()=>Math.random()<.2?1:0),i=new Uint8Array(a.length),c=0,n=(l,f)=>(f+o)%o*e+(l+e)%e;function s(){c=0;for(let l=0;l<o;l++)for(let f=0;f<e;f++){let u=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)(x||y)&&(u+=a[n(f+x,l+y)]);let m=l*e+f;i[m]=u===3||u===2&&a[m]?1:0,c+=i[m]}[a,i]=[i,a]}for(let l=0;l<40;l++)s();return{step:s,isAlive:l=>a[l]===1,get density(){return c/a.length},add(l,f,u){for(let[m,y]of l)a[n(f+m,u+y)]=1}}}var Mt={wide:{ratio:2560/1700,grain:2560/256,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},Oe=.19,mo=.62,po=1.15,vo=1.5,Ke=4,wo=`#version 300 es
precision highp float;
layout(location = 0) in vec4 place;  // position on the painting, brightness, variation
layout(location = 1) in vec4 life;   // see FLOATS_PER_STAR

uniform float seconds;
uniform float phase;     // between two generations, from 0 to 1
uniform float cell;      // the width of one cell, as a part of the painting
uniform float starSize;
uniform float ratio;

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
  float strength = presence * place.z * twinkle * (1. - .36 * old);

  vec3 warm = vec3(1., .933, .769), amber = vec3(1., .812, .541), cool = vec3(.663, .776, 1.);
  light = vec4(mix(vary > .6 ? amber : warm, cool, smoothstep(.3, .7, old)), 1.) * min(1., strength * (1. + justLit * .5));
  heart = strength * (1. - .25 * old);

  float size = cell * starSize * (.75 + .75 * vary * vary) * (.6 + .4 * presence) * (1. - .28 * old) * (1. + justLit * .6);
  vec2 center = place.xy + at * size * vec2(.5, .5 * ratio);
  gl_Position = strength > .01 ? vec4(center.x * 2. - 1., 1. - center.y * 2., 0., 1.) : vec4(2., 2., 0., 1.);
}`,xo=`#version 300 es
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
}`,bo=`#version 300 es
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
}`,yo=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`,Ao=`#version 300 es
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
}`,So=`#version 300 es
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
}`,Lt=`
uniform sampler2D stars; // premultiplied, with blurred versions
uniform float softness;  // how much to blur them for the same look at any sharpness

vec4 starsAt(vec2 at, float blur) {
  return textureLod(stars, onLayer(at), max(0., softness + blur));
}
`,Eo=`#version 300 es
${ue}
${Lt}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, 1.);
}`,Ro=`#version 300 es
${ue}
${Lt}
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
}`,To=`#version 300 es
${Ie}
${Ne}
uniform vec4 couple;   // where they sit, their size, and how much a shooting star lights them up
uniform vec2 landing;  // where it went out
uniform vec4 tail;     // of the cat: where it starts, and its size
uniform sampler2D stars;
uniform sampler2D mirror; // see MIRROR_FRAGMENT

void main() {
  vec2 at = uv;
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);

  // now and then the cat moves the end of its tail
  vec2 onTail = (near - tail.xy) * vec2(ratio, 1.) / tail.z;
  float far = clamp(-onTail.x / .75, 0., 1.2);
  float swing = sin(seconds * 2.6) * smoothstep(.1, .8, sin(seconds * .43) + sin(seconds * .29));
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
    ripple *= smoothstep(.6, 1., textureLod(mask, near, 3.).g);
    vec3 surface = waterAt(near + ripple);

    // the light of the stars on the water, broken up by the ripples
    float bands = noiseOn(sea, vec2(.8, 2.6), vec2(-.010, .040)).g;
    float shift = noiseOn(sea, vec2(.10, 1.3), vec2(.005, -.023)).r - .5;
    vec4 shine = texture(mirror, onLayer(at + vec2((shift * (.004 + sea.below * .34) + ripple.x) / ratio, ripple.y * 1.3)));
    float broken = mix(1., smoothstep(.36, .66, bands) * 1.6, .35 + sea.below * 2.);
    surface = 1. - (1. - surface) * (1. - min((shine.rgb * broken + shine.a) * vec3(1., .87, .68), .8));
    float dusk = smoothstep(.40, .62, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .90, .80), waterGlints(sea, bumps) * dusk * .55);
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
}`,B=(e,o)=>e+Math.random()*(o-e),je=(e,o,a)=>Math.max(o,Math.min(a,e));async function It(e,{isTall:o,images:a,sea:i}){let{canvas:c}=e,n=o?Mt.tall:Mt.wide,{columns:s,ratio:l}=n,f=i.horizon,u=1/s,m=u*l,y=Math.floor((mo-Oe)/m),x={stars:g(e,wo,xo),faintStars:g(e,bo,yo),shootingStar:g(e,Ao,So),sky:g(e,null,Le),light:g(e,null,Eo),mirror:g(e,null,Ro),scene:g(e,null,To)},P=De(e,{sea:i,time:"night"}),R=ke({sea:i,time:"night",isTall:o}),{clouds:I,paper:N}=await Pe(e);await Promise.all([...Object.values(x),P].map(h=>h.ready()));let[$,te]=(await a).map(h=>Fe(e,h)),T=j(e),A=j(e,{blurs:!0}),ne=j(e),ie=j(e),V=gt(s,y),Y=s*y,k=new Float32Array(Y*Ke).fill(-100),O=new Float32Array(Array.from({length:Y},(h,v)=>{let w=(v%s+.5+B(-.17,.17))*u,S=Oe+(Math.floor(v/s)+.5+B(-.17,.17))*m;return[w,S,je((S-Oe+.01)/.15,0,1),Math.random()]}).flat()),q=new Float32Array(Array.from({length:n.faint},()=>{let h=Math.random(),v=Math.random()<.5?.47-(h-.3)*.45+B(-.06,.06)+B(-.06,.06):B(.17,.62);return[h,v,je((v-.17)/.15,0,1)*B(.25,.85),Math.random()]}).flat()),J=e.createVertexArray();e.bindVertexArray(J),H(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,O,e.STATIC_DRAW);let M=e.createBuffer();H(e,M,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,k,e.DYNAMIC_DRAW);let W=e.createVertexArray();e.bindVertexArray(W),H(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,q,e.STATIC_DRAW),e.bindVertexArray(null);let G,z,D,X=0,E=0,Q=1,K=[0,0],b=null,oe=6,ce=[.7,.4],t=-100;function r({isNewGeneration:h}){for(let v=0,w=0;v<Y;v++,w+=Ke){let S=V.isAlive(v)?1:0;if(h){let C=Math.max(0,k[w+1]);k[w+2]=C&&S?Math.max(0,k[w+2])+1:0,k[w]=C}k[w+1]=S}e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferSubData(e.ARRAY_BUFFER,0,k)}function d(){V.step(),V.density<.05&&V.add(_t,Math.floor(B(0,s)),Math.floor(B(0,y))),r({isNewGeneration:!0})}function p(h,v){let w=Math.floor(h/u)-1,S=Math.floor((v-Oe)/m)-1;if(!(S<0||S+2>=y)){V.add(qe,w,S);for(let[C,le]of qe){let F=((S+le)*s+(w+C+s)%s)*Ke;k[F]=1,k[F+2]=0,k[F+3]=E}r({isNewGeneration:!1})}}function L(){let h=Math.random()<.5,v=h?B(.42,.72):B(.3,.6),w=B(.42,.53),S=B(.28,.42)*(o?.8:1);b={path:[v+(h?-1:1)*S/Math.max(1,l)*1.1,w-S*.6,v,w],startedAt:E,lasts:B(1.1,1.5)},oe=E+B(14,26)}function U(){if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(W),x.faintStars.use({seconds:E,pixels:D*(o?.9:Math.max(.8,G/1280))}),e.drawArrays(e.POINTS,0,n.faint),e.bindVertexArray(J),x.stars.use({seconds:E,phase:Q,cell:u,ratio:l,starSize:n.starSize}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Y),e.bindVertexArray(null),b){let h=je((E-b.startedAt)/b.lasts,0,1);x.shootingStar.use({path:b.path,progress:h,ratio:l,thickness:o?.006:.008,strength:Math.min(1,h*6)*Math.min(1,(1-h)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}return r({isNewGeneration:!0}),d(),{resize(h){G=c.offsetWidth,z=c.offsetHeight,this.setSharpness(h)},setSharpness(h){c.width=Math.round(G*h),c.height=Math.round(z*h),T.resize(c.width/2,c.height/2),D=Math.min(h,vo),A.resize(G*D,z*D);let v=Math.min(1,(o?220:480)/c.width);ie.resize(c.width*v,c.height*v),ne.resize(c.width*v/2,c.height*v/2),X=0},step(h){E+=h/1e3,Q+=h/1e3/po,Q>=1&&(Q%=1,d()),b&&!b.hasLanded&&E>b.startedAt+b.lasts*.8&&(b.hasLanded=!0,ce=b.path.slice(2),t=E,p(b.path[2],b.path[3])),b&&E>b.startedAt+b.lasts&&(b=null),!b&&E>oe&&L()},draw(){let h={clouds:I,paper:N,mask:te,seconds:E,pan:K,ratio:l,grain:n.grain,waterline:f,crop:0,painting:$,sun:[0,2,0,.01],stars:A.texture,softness:Math.log2(G*D/n.softAt)},v=X++===0;A.draw(U),(v||X%4===1)&&T.draw(()=>{x.sky.use({...h,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(v||X%4===3)&&ne.draw(()=>{x.light.use(h),e.drawArrays(e.TRIANGLES,0,3)}),(v||X%2===0)&&ie.draw(()=>{x.mirror.use(h),e.drawArrays(e.TRIANGLES,0,3)});let w=Math.max(0,E-t);e.viewport(0,0,c.width,c.height),x.scene.use({...h,...R,tail:[...i.tail,0],landing:ce,couple:[...i.couple,Math.min(1,w*3)*Math.exp(-w/1.1)],detail:Math.max(0,Math.log2(n.imageWidth/c.width)),pixels:c.width/l,skyNow:T.texture,light:ne.texture,mirror:ie.texture}),e.drawArrays(e.TRIANGLES,0,3),P.draw(h)},setPan(h,v){K=[h,v]},touch(h){p(h.x/G,h.y/z)}}}var Nt={"morning-wide":{horizon:.635,shore:[.07,.0741,.0813,.0905,.1012,.1135,.127,.1419,.1576,.1737,.1902,.2071,.2246,.2433,.2627,.2829,.3037,.3252,.3483,.3726,.3963,.4195,.4416,.4638,.4875,.512,.5367,.5619,.5875,.6139,.6411,.668,.6951,.7232,.7521,.7814,.8118,.8445,.8792,.9143,.9495,.9845,1.0204,1.0567,1.0917,1.126,1.1602,1.1943],lights:[[.755,4]],cape:.445},"morning-tall":{horizon:.635,shore:[.05,.054,.0611,.0701,.0809,.0934,.1077,.1236,.1401,.1563,.1724,.1882,.2046,.2226,.2416,.2615,.2821,.3034,.3281,.3547,.3792,.4014,.4202,.4384,.4599,.4823,.5049,.5278,.551,.5756,.6016,.6263,.6506,.677,.7047,.733,.7633,.7988,.8387,.879,.9191,.9581,.9988,1.04,1.0776,1.1127,1.1471,1.1807],lights:[[.8,4]],cape:.62},"night-wide":{horizon:.625,shore:[.07,.0785,.0901,.1033,.1178,.1334,.15,.1677,.1865,.2056,.2244,.2431,.2616,.2805,.3003,.3208,.3417,.3629,.3848,.4088,.4332,.4561,.4776,.4971,.5173,.5391,.5611,.5832,.6054,.628,.6516,.6751,.6978,.7213,.7457,.7706,.7961,.824,.855,.8865,.918,.9488,.9802,1.0121,1.0421,1.0705,1.0984,1.1258],lights:[[.3521,.63],[.0291,.64],[.1587,.37],[.1296,.72],[.1636,.35],[.2211,.43],[.3705,.36],[.2887,.48],[.2437,.84],[.0326,.6],[.4221,.48],[.2395,.36],[.0545,.37],[.4107,.36],[.1255,.55],[.3017,.46],[.2648,.36],[.3776,.37],[.2185,.54],[.3998,.72],[.026,.4],[.2673,.4],[.3053,.44],[.3009,.81],[.0803,.41],[.4016,.36],[.2348,.38],[.2216,.42],[.2628,.65],[.3364,.41],[.0597,.51],[.3581,.58],[.0231,.35],[.3361,.87],[.6,1.32],[.665,1.51],[.765,1.27],[.84,1.42],[.93,1.31]],tail:[.5104,.8511,.0215],couple:[.4607,.8167,.0215],cape:.47},"night-tall":{horizon:.625,shore:[.05,.0583,.0698,.0828,.0971,.1128,.1299,.1486,.1692,.1896,.2085,.2265,.2432,.2603,.2792,.2991,.3196,.3404,.3624,.3893,.4169,.4401,.4592,.4729,.488,.5069,.5258,.5445,.5633,.5827,.6044,.6256,.6442,.6645,.6871,.7104,.735,.7656,.8038,.843,.882,.9187,.9569,.9962,1.0302,1.0599,1.0882,1.1149],lights:[[.1129,.48],[.28,.46],[.4588,.41],[.4401,.49],[.185,.35],[.0206,.41],[.4908,.41],[.0217,.57],[.0958,.65],[.1271,.39],[.0836,.45],[.0086,.55],[.3724,.5],[.001,.45],[.0396,.36],[.3808,.48],[.3215,.84],[.043,.6],[.5568,.48],[.3159,.36],[.0719,.37],[.5417,.36],[.1655,.55],[.398,.46],[.3493,.36],[.4981,.37],[.2882,.54],[.5274,.72],[.0343,.4],[.3526,.4],[.4027,.44],[.397,.81],[.106,.41],[.5297,.36],[.7,1.28],[.765,1.42],[.83,1.26],[.9,1.36],[.965,1.28]],tail:[.4842,.8648,.0165],couple:[.3866,.8384,.0165],cape:.62}};var _o={wide:1.5,tall:2},go=.7,Mo={wide:2560,tall:1100},Ot=[1,.8,.6],Lo=21,Io=30,Ze={x:.0045,y:.006},No=420,ot=matchMedia("(max-width: 760px)"),Gt=matchMedia("(prefers-reduced-motion: reduce)"),se=[{name:"morning",create:Tt,antialias:!0},{name:"night",create:It,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),Ee=0,me=0,Qe=0,ae=16,et=0,Ft=1/0,Je=!0,tt={x:0,y:0};function rt(){let e=ot.matches?"tall":"wide",o=Math.min(devicePixelRatio||1,_o[e],Mo[e]/innerWidth);return Math.max(Math.min(o,go),o*Ot[Ee])}async function Fo(e){let{canvas:o,name:a,create:i,antialias:c}=e,n=ot.matches,s=o.getContext("webgl2",{alpha:!1,antialias:c,depth:!1,powerPreference:"low-power"});if(!s)return;let l=document.querySelector(".painting img"),{pathname:f,search:u}=new URL(l.currentSrc||l.src),m=f.endsWith(".avif")?"avif":"webp",y=`${a}-${n?"tall":"wide"}`,x=[`${y}.${m}`,`${y}-mask.webp`];a==="morning"&&x.push("boats.webp");let P=Promise.all(x.map(I=>vt(`/img/${I}${u}`))),R=await i(s,{isTall:n,images:P,sea:Nt[y]});for(let I of await P)I.close();e.canvas===o&&(e.scene=R,R.resize(rt()),R.step(0),R.draw(),o.classList.add("ready"),at())}function Po(e){e.hasStarted=!0,Fo(e).catch(o=>console.warn(`The ${e.name} painting stays still.`,o))}function zt(e){let{canvas:o}=e,a=o.cloneNode();a.classList.remove("ready"),Ut.unobserve(o),o.replaceWith(a),o.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:a,scene:null,isVisible:!1,hasStarted:!1}),Ct(e)}function Bt(e){me=requestAnimationFrame(Bt);let o=Math.min(100,e-Qe);Qe=e,ae+=(Math.min(o,50)-ae)*.06;let a=Math.abs(o-ae)<ae*.3?ae:o;Do();for(let i of se)!i.isVisible||!i.scene||(ko(i,a),i.scene.step(a),i.scene.draw())}function ko({canvas:e,scene:o,pan:a},i){let c=e.getBoundingClientRect(),n=Math.max(-1,Math.min(1,(innerHeight/2-(c.top+c.height/2))/innerHeight)),s=1-Math.exp(-i/No);a[0]+=(tt.x*Ze.x-a[0])*s,a[1]+=(tt.y*Ze.y*.5+n*Ze.y-a[1])*s,o.setPan(a[0],a[1])}function at(){let e=!Gt.matches&&se.some(({isVisible:o,scene:a})=>o&&a);e&&!me?(Qe=performance.now(),et=0,me=requestAnimationFrame(Bt)):!e&&me&&(cancelAnimationFrame(me),me=0)}function Pt(e){Ee=e;for(let{scene:o}of se)o?.setSharpness(rt())}function Do(){if(!(!Je||++et<Io||ae<Lo)){if(et=0,ae>Ft*.93){Je=!1,Pt(Ee-1);return}Ee<Ot.length-1?(Ft=ae,Pt(Ee+1)):Je=se[0].scene?.thin()??!1}}function kt(e,o){let a=e.getBoundingClientRect();return{x:o.clientX-a.left,y:o.clientY-a.top}}var Ut=new IntersectionObserver(e=>{for(let{target:o,isIntersecting:a}of e){let i=se.find(({canvas:c})=>c===o);i&&(i.isVisible=a)}at()});function Ct(e){let{canvas:o}=e;Ut.observe(o);let a=new IntersectionObserver(([{isIntersecting:i}])=>{i&&(a.disconnect(),e.canvas===o&&Po(e))},{rootMargin:"100% 0%"});a.observe(o),o.addEventListener("pointermove",i=>e.scene?.setPointer?.(kt(o,i)));for(let i of["pointerleave","pointerup","pointercancel"])o.addEventListener(i,()=>e.scene?.setPointer?.(null));o.addEventListener("click",i=>{e.scene?.touch(kt(o,i)),me||e.scene?.draw()}),o.addEventListener("webglcontextlost",()=>{e.canvas===o&&++e.losses<4&&zt(e)})}for(let e of se)Ct(e);var Dt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Dt){Dt=innerWidth;for(let{scene:e}of se)e?.resize(rt()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(tt={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});ot.addEventListener("change",()=>se.forEach(zt));Gt.addEventListener("change",at);
