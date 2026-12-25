var ye=.03333333333333333,We=7,ee=7,mt=5,Yt=5.6,Me=64,Wt=52,$t=112,dt=20,be=22,fe={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},qt=Math.PI*2,Se=(e,t,r)=>Math.max(t,Math.min(r,e));function pt({birds:e,half:t,top:r,isTall:i}){let l=new Float32Array(e*We),[n,a,c,f,m,d,y,b,O,_,P,k]=Array.from({length:12},()=>new Float32Array(e)),J=new Int32Array(e*ee),te=new Uint8Array(e),q=new Float32Array(ee),S=Array.from({length:3},()=>new Float32Array(Me+1)),ie=-t-120,oe=480,G=Math.ceil((t*2+240)/be)+2,V=Math.ceil((r+90)/be)+2,N=Math.ceil(840/be)+2,T=new Int32Array(G*V*N+1),Q=new Int32Array(e),re=new Int32Array(e),L=e,B=40,U=0,X=5,z=null;function K(o){let s=t*(i?.24:.46),p=Math.sin(o/15-.6)**3;return[s*Math.sin(o/5.9)+t*.1*Math.sin(o/2.5)-t*.06,r*(.54+.19*p+.07*Math.sin(o/3.6+1)),900+170*Math.sin(o/5+2)+40*Math.sin(o/1.9)]}function R(){let o=Yt*(.68+.32*Math.sin(B/6.3));for(let s=0;s<=Me;s++){let p=K(B-s/Me*o);for(let v=0;v<3;v++)S[v][s]=p[v]}}function H(){R();for(let o=0;o<e;o++){P[o]=Math.random()**1.25*(Me-1);let s=Math.floor(P[o]),p=20+(i?125:150)*Math.random()**1.6,v=Math.random()*qt,F=Math.random()*2-1,Y=Math.sqrt(1-F*F)*p;y[o]=Math.cos(v)*Y,b[o]=F*p*.5,O[o]=Math.sin(v)*Y,n[o]=S[0][s]+y[o],a[o]=S[1][s]+b[o],c[o]=S[2][s]+O[o],f[o]=S[0][s]-S[0][s+1]+Math.random()-.5,m[o]=Math.random()-.5,d[o]=S[2][s]-S[2][s+1]+Math.random()-.5;let h=75/Math.hypot(f[o],m[o],d[o]);f[o]*=h,m[o]*=h,d[o]*=h,k[o]=fe.rests}}function ce(){T.fill(0);for(let o=0;o<L;o++){let s=Se((n[o]-ie)/be|0,1,G-2),p=Se((a[o]/be|0)+1,1,V-2),v=Se((c[o]-oe)/be|0,1,N-2);Q[o]=(v*V+p)*G+s,T[Q[o]]++}for(let o=1;o<T.length;o++)T[o]+=T[o-1];for(let o=0;o<L;o++)re[--T[Q[o]]]=o}function E(o){let s=o*ee,p=0;for(let v=-1;v<=1;v++)for(let F=-1;F<=1;F++){let Y=Q[o]+(v*V+F)*G-1,h=T[Y+3];for(let w=T[Y];w<h;w++){let x=re[w],A=n[x]-n[o],W=a[x]-a[o],le=c[x]-c[o],D=A*A+W*W+le*le;if(p===ee&&D>=q[ee-1]||x===o)continue;let M=p<ee?p++:ee-1;for(;M>0&&q[M-1]>D;)q[M]=q[M-1],J[s+M]=J[s+M-1],M--;q[M]=D,J[s+M]=x}}te[o]=p}function u(o){for(let s=0;s<te[o];s++)k[J[o*ee+s]]=0;k[o]=0}function g(){let o=ye;B+=o,R(),ce();for(let s=U%mt;s<L;s+=mt)E(s);U++,X-=o,X<0&&(X=5+Math.random()*7,u(Math.floor(Math.random()*L)));for(let s=0;s<L;s++){let p=n[s],v=a[s],F=c[s],Y=f[s],h=m[s],w=d[s],x=0,A=0,W=0,le=0,D=te[s];if(D){let we=0,xe=0,he=0,Ae=0,ct=0,lt=0,ht=0,ft=0,ut=0;for(let Re=s*ee,Ht=Re+D;Re<Ht;Re++){let ae=J[Re],Te=p-n[ae],_e=v-a[ae],ge=F-c[ae];we+=Te,xe+=_e,he+=ge,Ae+=f[ae],ct+=m[ae],lt+=d[ae];let He=Math.sqrt(Te*Te+_e*_e+ge*ge)+.1;if(He<dt){let Ye=(1-He/dt)/He;ht+=Te*Ye,ft+=_e*Ye,ut+=ge*Ye}k[ae]>fe.copiesAfter&&k[ae]<fe.copiesUntil&&le++}x=-we/D*1.2+(Ae/D-Y)*2.3+ht*95,A=-xe/D*1.2+(ct/D-h)*2.3+ft*95,W=-he/D*1.2+(lt/D-w)*2.3+ut*95}let M=P[s]|0,ze=P[s]-M,Ge=S[0][M]+(S[0][M+1]-S[0][M])*ze+y[s]-p,Be=S[1][M]+(S[1][M+1]-S[1][M])*ze+b[s]-v,Ue=S[2][M]+(S[2][M+1]-S[2][M])*ze+O[s]-F,st=Math.sqrt(Ge*Ge+Be*Be+Ue*Ue)+1,Ce=Math.min(110,st*.55)/st;x+=Ge*Ce,A+=Be*Ce*1.7,W+=Ue*Ce,x+=Math.sin(v/55+F/90+B*.6)*15,A+=Math.cos(p/80+B*.5)*17;let de=900/F;if(v<40&&(A+=(40-v)*4),v*de>r&&(A-=(v*de-r)*4),p*de<-t&&(x+=90),p*de>t&&(x-=90),z){let we=p*de-z.x,xe=v*de-z.y,he=Math.sqrt(we*we+xe*xe)+1;if(he<115){let Ae=(1-he/115)*520/he;x+=we*Ae,A+=xe*Ae,he<60&&k[s]>fe.rests&&(k[s]=0)}}k[s]+=o,le>1&&k[s]>fe.rests&&(k[s]=0);let pe=Y+x*o,Ve=h+A*o,ve=w+W*o,nt=Math.sqrt(pe*pe+Ve*Ve+ve*ve)||1,Xe=Se(nt,Wt,$t)/nt;f[s]=pe*Xe,m[s]=Ve*Xe,d[s]=ve*Xe;let Vt=Math.sqrt(pe*pe+ve*ve)+1,Xt=(W*pe-x*ve)/Vt,it=Se(Xt/85,-1,1);k[s]<fe.lasts&&(it+=Math.sin(k[s]/fe.lasts*Math.PI)*1.25),_[s]+=(it-_[s])*.22}for(let s=0,p=0;s<L;s++)l[p++]=n[s]+=f[s]*o,l[p++]=a[s]+=m[s]*o,l[p++]=c[s]+=d[s]*o,l[p++]=f[s],l[p++]=m[s],l[p++]=d[s],l[p++]=_[s]}return H(),{state:l,step:g,get count(){return L},setPointer(o){z=o},startleAt(o){let s=0,p=1/0;for(let v=0;v<L;v++){let F=900/c[v],Y=Math.hypot(n[v]*F-o.x,a[v]*F-o.y);Y>p||(p=Y,s=v)}u(s)},thin(){return L<=e*.4?!1:(L=Math.round(L*.8),te.fill(0),!0)}}}var ue=`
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
`;var Kt=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function I(e,t,r){let i=e.createProgram();for(let[n,a]of[[e.VERTEX_SHADER,t??Kt],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(n);e.shaderSource(c,a.trim()),e.compileShader(c),e.attachShader(i,c)}e.linkProgram(i);let l={};return{async ready(){let n=e.getExtension("KHR_parallel_shader_compile");for(;n&&!e.isContextLost()&&!e.getProgramParameter(i,n.COMPLETION_STATUS_KHR);)await new Promise(a=>setTimeout(a,10));if(!e.getProgramParameter(i,e.LINK_STATUS)){let a=(e.getAttachedShaders(i)??[]).map(c=>e.getShaderInfoLog(c));throw new Error([e.getProgramInfoLog(i),...a].join(`
`))}for(let a=0;a<e.getProgramParameter(i,e.ACTIVE_UNIFORMS);a++){let{name:c,type:f}=e.getActiveUniform(i,a);l[c.replace("[0]","")]={type:f,location:e.getUniformLocation(i,c)}}},use(n){e.useProgram(i);let a=0;for(let[c,f]of Object.entries(n)){if(!l[c])continue;let{location:m,type:d}=l[c];d===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,f),e.uniform1i(m,a++)):d===e.FLOAT?f.length?e.uniform1fv(m,f):e.uniform1f(m,f):d===e.FLOAT_VEC2?e.uniform2fv(m,f):d===e.FLOAT_VEC4&&e.uniform4fv(m,f)}}}}function $e(e,{minify:t,magnify:r=e.LINEAR,wrap:i}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,i)}async function vt(e){let t=await fetch(e);if(!t.ok)throw new Error(`${e}: ${t.status}`);return createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Fe(e,t){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),$e(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),r}function j(e,{blurs:t=!1}={}){let r=e.createTexture(),i=e.createFramebuffer(),l=0,n=0;return{texture:r,resize(a,c){l=Math.max(1,Math.round(a)),n=Math.max(1,Math.round(c)),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,l,n,0,e.RGBA,e.UNSIGNED_BYTE,null),$e(e,{minify:t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(a){e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(0,0,l,n),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a(),e.bindFramebuffer(e.FRAMEBUFFER,null),t&&(e.bindTexture(e.TEXTURE_2D,r),e.generateMipmap(e.TEXTURE_2D))}}}function $(e,t,r,i,l=!1){let n=i.reduce((c,f)=>c+f,0)*4,a=0;e.bindBuffer(e.ARRAY_BUFFER,t);for(let c of i)e.enableVertexAttribArray(r),e.vertexAttribPointer(r,c,e.FLOAT,!1,n,a),e.vertexAttribDivisor(r,l?1:0),a+=c*4,r++}async function Pe(e){let r=I(e,null,`#version 300 es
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
}`);await r.ready();let i=(l,n)=>{let a=j(e,{blurs:!0});return a.resize(l,l),a.draw(()=>{r.use({isPaper:n}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,a.texture),$e(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),a.texture};return{clouds:i(256,0),paper:i(512,1)}}var wt={wide:[[.52,.007,.024,.00135,2],[.875,.009,.035,-.00225,2],[.632,.017,.048,.00315,1],[.555,.031,.07,.0049,0]],tall:[[.965,.007,.024,-.0024,2],[.89,.013,.036,.0042,1],[.69,.024,.052,.00675,0]]},jt=`#version 300 es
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
}`;function xt(e,{isTall:t,picture:r,cape:i}){let l=I(e,jt,Zt),n=t?wt.tall:wt.wide,a=e.createVertexArray();return e.bindVertexArray(a),$(e,e.createBuffer(),0,[4,1],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n.flat()),e.STATIC_DRAW),e.bindVertexArray(null),{ready:l.ready,draw(c){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(a),l.use({...c,sails:r,cape:i}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var bt=48,Jt=`#version 300 es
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
}`,Z=(e,t)=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255,t],eo={morning:[Z(16772292,.75),Z(16768164,.7)],night:[Z(15775589,.6),Z(16767900,.6)]},to={morning:{foamColor:Z(16775920,.94),shadeColor:Z(7315360,.38),sheetColor:Z(12898248,.5)},night:{foamColor:Z(8886210,.55),shadeColor:Z(1189447,.5),sheetColor:Z(3491438,.5)}};function ke({sea:e,time:t,isTall:r}){return{shore:new Float32Array(e.shore),waveGap:r?1:1.55,...to[t]}}function De(e,{sea:t,time:r}){let i=I(e,Jt,Qt),l=[],n=(...m)=>l.push(m),{random:a}=Math;for(let[m,d]of t.lights){let y=r==="morning"?420:d>1?80:14*d+4,b=r==="morning"?1:d>1?.8:.28+d*.3;for(let O=0;O<y;O++){let _=a()*b,P=(a()+a()+a()-1.5)*(r==="morning"?.17:d>1?.045:.028);n(_,m,P,a(),Math.min(1,d)*(1-.75*_/b)*(.6+.4*a())*(1-Math.abs(P)*(r==="morning"?2.5:9)),a(),a())}}let c=e.createVertexArray();e.bindVertexArray(c),$(e,e.createBuffer(),0,[4,3],!0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(l.flat()),e.STATIC_DRAW),e.bindVertexArray(null);let f={shore:new Float32Array(t.shore),colors:new Float32Array(eo[r].flat())};return{ready:i.ready,draw(m){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(c),i.use({...m,...f}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l.length),e.bindVertexArray(null),e.disable(e.BLEND)}}}var yt={wide:{ratio:2560/1250,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:625,flightHeight:.5,imageWidth:2560,sun:[.755,.547]},tall:{ratio:1100/1340,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:766,flightHeight:.52,imageWidth:1100,sun:[.8,.547]}},St=16,oo=90,Et=(()=>{let e=[1,0,0,0],t=[-1.15,0,0,0],l=[e,[.1,0,.17,0],t,e,[.2,0,-.17,0],t];for(let n of[-1,1]){let a=[.55,n*.12,.05,0],c=[-.3,n*.12,-.05,0],f=[.72,n*.9,.1,.45],m=[.16,n*.85,0,.42],d=[-.3,n*2.05,.06,1.15];l.push(a,f,c,f,m,c,f,d,m),l.push([-.2,n*.02,0,0],[-1.3,n*.2,0,0],t)}return new Float32Array(l.flat())})(),ro=Et.length/4,Rt=`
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
`,ao=`#version 300 es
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
}`,so=`#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`,no=`#version 300 es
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
}`,io=`#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`,co=`#version 300 es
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
}`,lo=`#version 300 es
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
}`,ho=Math.PI*2,fo=()=>new Promise(e=>setTimeout(e));async function Tt(e,{isTall:t,images:r,birdCount:i,sea:l}){let{canvas:n}=e,a=t?yt.tall:yt.wide,{ratio:c,grain:f}=a,m=l.horizon,d=[...a.sun,.03,.14],y=i??a.birds,b=a.unitsPerHeight*c/2,O=a.unitsPerHeight*a.flightHeight,_={birds:I(e,ao,so),dabs:I(e,no,io),sky:I(e,null,Le),light:I(e,null,co),scene:I(e,null,lo)},P=De(e,{sea:l,time:"morning"}),k=ke({sea:l,time:"morning",isTall:t}),{clouds:J,paper:te}=await Pe(e);await Promise.all([...Object.values(_),P].map(u=>u.ready()));let[q,S,ie]=r.map(u=>Fe(e,u)),oe=xt(e,{isTall:t,picture:ie,cape:l.cape});await oe.ready();let G=j(e),V=j(e),N=j(e),T=pt({birds:y,half:b,top:O,isTall:t});for(let u=0;u<oo;u++)T.step(),u%3===2&&await fo();let Q=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,Q),e.bufferData(e.ARRAY_BUFFER,Et,e.STATIC_DRAW);let re=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,re),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:y},()=>[.72+Math.random()**2*.6,Math.random()*ho,11+Math.random()*4]).flat()),e.STATIC_DRAW);let L=Array.from({length:3},()=>{let u=e.createVertexArray(),g=e.createBuffer();return e.bindVertexArray(u),$(e,Q,0,[4]),$(e,g,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,T.state,e.DYNAMIC_DRAW),$(e,re,4,[3],!0),e.bindVertexArray(null),{birds:u,positions:g}}),B=0,U,X,z,K=0,R=0,H=0,ce=[0,0],E=u=>({x:(u.x/U-.5)*b*2,y:(m-z-u.y/X*(1-z))*a.unitsPerHeight+St});return{resize(u){U=n.offsetWidth,X=n.offsetHeight,z=1-X/(U/c),this.setSharpness(u)},setSharpness(u){n.width=Math.round(U*u),n.height=Math.round(X*u),V.resize(n.width/2,n.height/2);let g=Math.min(1,(t?260:640)/n.width);G.resize(n.width*g,n.height*g),N.resize(n.width*g/2,n.height*g/2),H=0},step(u){K+=u/1e3,R=Math.min(R+u/1e3,ye*3);let g=!1;for(;R>=ye;)T.step(),R-=ye,g=!0;g&&(B=(B+1)%L.length,e.bindBuffer(e.ARRAY_BUFFER,L[B].positions),e.bufferSubData(e.ARRAY_BUFFER,0,T.state,0,T.count*We))},draw(){let u={clouds:J,paper:te,crop:z,pan:ce,seconds:K,ratio:c,grain:f,waterline:m,sun:d,painting:q,mask:S},g={...u,top:O,toScreen:[1/(b*2),1/a.unitsPerHeight],behind:ye-R,birdSize:a.birdSize,paperScale:[f,f/c]};(H===0||H%4===1)&&V.draw(()=>{_.sky.use({...u,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(H===0||H%4===3)&&N.draw(()=>{_.light.use(u),e.drawArrays(e.TRIANGLES,0,3)}),H++,e.bindVertexArray(L[B].birds),e.enable(e.BLEND),G.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let o of[0,1])_.dabs.use({...g,mirrored:o}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,T.count)}),e.viewport(0,0,n.width,n.height),e.disable(e.BLEND),_.scene.use({...u,...k,detail:Math.max(0,Math.log2(a.imageWidth/n.width)),pixels:n.width/c,skyNow:V.texture,light:N.texture,dabs:G.texture}),e.drawArrays(e.TRIANGLES,0,3),P.draw(u),oe.draw(u),e.bindVertexArray(L[B].birds),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),_.birds.use(g),e.drawArraysInstanced(e.TRIANGLES,0,ro,T.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(u,g){ce=[u,g]},setPointer(u){T.setPointer(u&&E(u))},touch(u){T.startleAt(E(u))},thin:T.thin}}var _t=[[1,0],[2,1],[0,2],[1,2],[2,2]],qe=[[1,0],[2,0],[0,1],[1,1],[1,2]];function gt(e,t){let r=Uint8Array.from({length:e*t},()=>Math.random()<.2?1:0),i=new Uint8Array(r.length),l=0,n=(c,f)=>(f+t)%t*e+(c+e)%e;function a(){l=0;for(let c=0;c<t;c++)for(let f=0;f<e;f++){let m=0;for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++)(b||y)&&(m+=r[n(f+b,c+y)]);let d=c*e+f;i[d]=m===3||m===2&&r[d]?1:0,l+=i[d]}[r,i]=[i,r]}for(let c=0;c<40;c++)a();return{step:a,isAlive:c=>r[c]===1,get density(){return l/r.length},add(c,f,m){for(let[d,y]of c)r[n(f+d,m+y)]=1}}}var Mt={wide:{ratio:2560/1700,grain:2560/256,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},Oe=.19,uo=.62,mo=1.15,po=1.5,Ke=4,vo=`#version 300 es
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
}`,wo=`#version 300 es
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
}`,xo=`#version 300 es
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
}`,bo=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`,yo=`#version 300 es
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
}`,Ao=`#version 300 es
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
`,So=`#version 300 es
${ue}
${Lt}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, 1.);
}`,Eo=`#version 300 es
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
}`,Ro=`#version 300 es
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
}`,C=(e,t)=>e+Math.random()*(t-e),je=(e,t,r)=>Math.max(t,Math.min(r,e));async function It(e,{isTall:t,images:r,sea:i}){let{canvas:l}=e,n=t?Mt.tall:Mt.wide,{columns:a,ratio:c}=n,f=i.horizon,m=1/a,d=m*c,y=Math.floor((uo-Oe)/d),b={stars:I(e,vo,wo),faintStars:I(e,xo,bo),shootingStar:I(e,yo,Ao),sky:I(e,null,Le),light:I(e,null,So),mirror:I(e,null,Eo),scene:I(e,null,Ro)},O=De(e,{sea:i,time:"night"}),_=ke({sea:i,time:"night",isTall:t}),{clouds:P,paper:k}=await Pe(e);await Promise.all([...Object.values(b),O].map(h=>h.ready()));let[J,te]=r.map(h=>Fe(e,h)),q=j(e),S=j(e,{blurs:!0}),ie=j(e),oe=j(e),G=gt(a,y),V=a*y,N=new Float32Array(V*Ke).fill(-100),T=new Float32Array(Array.from({length:V},(h,w)=>{let x=(w%a+.5+C(-.17,.17))*m,A=Oe+(Math.floor(w/a)+.5+C(-.17,.17))*d;return[x,A,je((A-Oe+.01)/.15,0,1),Math.random()]}).flat()),Q=new Float32Array(Array.from({length:n.faint},()=>{let h=Math.random(),w=Math.random()<.5?.47-(h-.3)*.45+C(-.06,.06)+C(-.06,.06):C(.17,.62);return[h,w,je((w-.17)/.15,0,1)*C(.25,.85),Math.random()]}).flat()),re=e.createVertexArray();e.bindVertexArray(re),$(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,T,e.STATIC_DRAW);let L=e.createBuffer();$(e,L,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,N,e.DYNAMIC_DRAW);let B=e.createVertexArray();e.bindVertexArray(B),$(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,Q,e.STATIC_DRAW),e.bindVertexArray(null);let U,X,z,K=0,R=0,H=1,ce=[0,0],E=null,u=6,g=[.7,.4],o=-100;function s({isNewGeneration:h}){for(let w=0,x=0;w<V;w++,x+=Ke){let A=G.isAlive(w)?1:0;if(h){let W=Math.max(0,N[x+1]);N[x+2]=W&&A?Math.max(0,N[x+2])+1:0,N[x]=W}N[x+1]=A}e.bindBuffer(e.ARRAY_BUFFER,L),e.bufferSubData(e.ARRAY_BUFFER,0,N)}function p(){G.step(),G.density<.05&&G.add(_t,Math.floor(C(0,a)),Math.floor(C(0,y))),s({isNewGeneration:!0})}function v(h,w){let x=Math.floor(h/m)-1,A=Math.floor((w-Oe)/d)-1;if(!(A<0||A+2>=y)){G.add(qe,x,A);for(let[W,le]of qe){let D=((A+le)*a+(x+W+a)%a)*Ke;N[D]=1,N[D+2]=0,N[D+3]=R}s({isNewGeneration:!1})}}function F(){let h=Math.random()<.5,w=h?C(.42,.72):C(.3,.6),x=C(.42,.53),A=C(.28,.42)*(t?.8:1);E={path:[w+(h?-1:1)*A/Math.max(1,c)*1.1,x-A*.6,w,x],startedAt:R,lasts:C(1.1,1.5)},u=R+C(14,26)}function Y(){if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(B),b.faintStars.use({seconds:R,pixels:z*(t?.9:Math.max(.8,U/1280))}),e.drawArrays(e.POINTS,0,n.faint),e.bindVertexArray(re),b.stars.use({seconds:R,phase:H,cell:m,ratio:c,starSize:n.starSize}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,V),e.bindVertexArray(null),E){let h=je((R-E.startedAt)/E.lasts,0,1);b.shootingStar.use({path:E.path,progress:h,ratio:c,thickness:t?.006:.008,strength:Math.min(1,h*6)*Math.min(1,(1-h)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}return s({isNewGeneration:!0}),p(),{resize(h){U=l.offsetWidth,X=l.offsetHeight,this.setSharpness(h)},setSharpness(h){l.width=Math.round(U*h),l.height=Math.round(X*h),q.resize(l.width/2,l.height/2),z=Math.min(h,po),S.resize(U*z,X*z);let w=Math.min(1,(t?220:480)/l.width);oe.resize(l.width*w,l.height*w),ie.resize(l.width*w/2,l.height*w/2),K=0},step(h){R+=h/1e3,H+=h/1e3/mo,H>=1&&(H%=1,p()),E&&!E.hasLanded&&R>E.startedAt+E.lasts*.8&&(E.hasLanded=!0,g=E.path.slice(2),o=R,v(E.path[2],E.path[3])),E&&R>E.startedAt+E.lasts&&(E=null),!E&&R>u&&F()},draw(){let h={clouds:P,paper:k,mask:te,seconds:R,pan:ce,ratio:c,grain:n.grain,waterline:f,crop:0,painting:J,sun:[0,2,0,.01],stars:S.texture,softness:Math.log2(U*z/n.softAt)},w=K++===0;S.draw(Y),(w||K%4===1)&&q.draw(()=>{b.sky.use({...h,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(w||K%4===3)&&ie.draw(()=>{b.light.use(h),e.drawArrays(e.TRIANGLES,0,3)}),(w||K%2===0)&&oe.draw(()=>{b.mirror.use(h),e.drawArrays(e.TRIANGLES,0,3)});let x=Math.max(0,R-o);e.viewport(0,0,l.width,l.height),b.scene.use({...h,..._,tail:[...i.tail,0],landing:g,couple:[...i.couple,Math.min(1,x*3)*Math.exp(-x/1.1)],detail:Math.max(0,Math.log2(n.imageWidth/l.width)),pixels:l.width/c,skyNow:q.texture,light:ie.texture,mirror:oe.texture}),e.drawArrays(e.TRIANGLES,0,3),O.draw(h)},setPan(h,w){ce=[h,w]},touch(h){v(h.x/U,h.y/X)}}}var Nt={"morning-wide":{horizon:.635,shore:[.07,.0741,.0813,.0905,.1012,.1135,.127,.1419,.1576,.1737,.1902,.2071,.2246,.2433,.2627,.2829,.3037,.3252,.3483,.3726,.3963,.4195,.4416,.4638,.4875,.512,.5367,.5619,.5875,.6139,.6411,.668,.6951,.7232,.7521,.7814,.8118,.8445,.8792,.9143,.9495,.9845,1.0204,1.0567,1.0917,1.126,1.1602,1.1943],lights:[[.755,4]],cape:.445},"morning-tall":{horizon:.635,shore:[.05,.054,.0611,.0701,.0809,.0934,.1077,.1236,.1401,.1563,.1724,.1882,.2046,.2226,.2416,.2615,.2821,.3034,.3281,.3547,.3792,.4014,.4202,.4384,.4599,.4823,.5049,.5278,.551,.5756,.6016,.6263,.6506,.677,.7047,.733,.7633,.7988,.8387,.879,.9191,.9581,.9988,1.04,1.0776,1.1127,1.1471,1.1807],lights:[[.8,4]],cape:.62},"night-wide":{horizon:.625,shore:[.07,.0785,.0901,.1033,.1178,.1334,.15,.1677,.1865,.2056,.2244,.2431,.2616,.2805,.3003,.3208,.3417,.3629,.3848,.4088,.4332,.4561,.4776,.4971,.5173,.5391,.5611,.5832,.6054,.628,.6516,.6751,.6978,.7213,.7457,.7706,.7961,.824,.855,.8865,.918,.9488,.9802,1.0121,1.0421,1.0705,1.0984,1.1258],lights:[[.3521,.63],[.0291,.64],[.1587,.37],[.1296,.72],[.1636,.35],[.2211,.43],[.3705,.36],[.2887,.48],[.2437,.84],[.0326,.6],[.4221,.48],[.2395,.36],[.0545,.37],[.4107,.36],[.1255,.55],[.3017,.46],[.2648,.36],[.3776,.37],[.2185,.54],[.3998,.72],[.026,.4],[.2673,.4],[.3053,.44],[.3009,.81],[.0803,.41],[.4016,.36],[.2348,.38],[.2216,.42],[.2628,.65],[.3364,.41],[.0597,.51],[.3581,.58],[.0231,.35],[.3361,.87],[.6,1.32],[.665,1.51],[.765,1.27],[.84,1.42],[.93,1.31]],tail:[.5104,.8511,.0215],couple:[.4607,.8167,.0215],cape:.47},"night-tall":{horizon:.625,shore:[.05,.0583,.0698,.0828,.0971,.1128,.1299,.1486,.1692,.1896,.2085,.2265,.2432,.2603,.2792,.2991,.3196,.3404,.3624,.3893,.4169,.4401,.4592,.4729,.488,.5069,.5258,.5445,.5633,.5827,.6044,.6256,.6442,.6645,.6871,.7104,.735,.7656,.8038,.843,.882,.9187,.9569,.9962,1.0302,1.0599,1.0882,1.1149],lights:[[.1129,.48],[.28,.46],[.4588,.41],[.4401,.49],[.185,.35],[.0206,.41],[.4908,.41],[.0217,.57],[.0958,.65],[.1271,.39],[.0836,.45],[.0086,.55],[.3724,.5],[.001,.45],[.0396,.36],[.3808,.48],[.3215,.84],[.043,.6],[.5568,.48],[.3159,.36],[.0719,.37],[.5417,.36],[.1655,.55],[.398,.46],[.3493,.36],[.4981,.37],[.2882,.54],[.5274,.72],[.0343,.4],[.3526,.4],[.4027,.44],[.397,.81],[.106,.41],[.5297,.36],[.7,1.28],[.765,1.42],[.83,1.26],[.9,1.36],[.965,1.28]],tail:[.4842,.8648,.0165],couple:[.3866,.8384,.0165],cape:.62}};var To={wide:1.5,tall:2},_o=.7,go={wide:2560,tall:1100},Ot=[1,.8,.6],Mo=21,Lo=30,Ze={x:.0045,y:.006},Io=420,ot=matchMedia("(max-width: 760px)"),zt=matchMedia("(prefers-reduced-motion: reduce)"),ne=[{name:"morning",create:Tt,antialias:!0},{name:"night",create:It,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),Ee=0,me=0,Qe=0,se=16,et=0,Ft=1/0,Je=!0,tt={x:0,y:0};function rt(){let e=ot.matches?"tall":"wide",t=Math.min(devicePixelRatio||1,To[e],go[e]/innerWidth);return Math.max(Math.min(t,_o),t*Ot[Ee])}async function No(e){let{canvas:t,name:r,create:i,antialias:l}=e,n=ot.matches,a=t.getContext("webgl2",{alpha:!1,antialias:l,depth:!1,powerPreference:"low-power"});if(!a)return;let c=document.querySelector(".painting img"),{pathname:f,search:m}=new URL(c.currentSrc||c.src),d=f.endsWith(".avif")?"avif":"webp",y=`${r}-${n?"tall":"wide"}`,b=[`${y}.${d}`,`${y}-mask.webp`];r==="morning"&&b.push("boats.webp");let O=await Promise.all(b.map(P=>vt(`/img/${P}${m}`))),_=await i(a,{isTall:n,images:O,sea:Nt[y]});for(let P of O)P.close();e.canvas===t&&(e.scene=_,_.resize(rt()),_.step(0),_.draw(),t.classList.add("ready"),at())}function Fo(e){e.hasStarted=!0,No(e).catch(t=>console.warn(`The ${e.name} painting stays still.`,t))}function Gt(e){let{canvas:t}=e,r=t.cloneNode();r.classList.remove("ready"),Ut.unobserve(t),t.replaceWith(r),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:r,scene:null,isVisible:!1,hasStarted:!1}),Ct(e)}function Bt(e){me=requestAnimationFrame(Bt);let t=Math.min(100,e-Qe);Qe=e,se+=(Math.min(t,50)-se)*.06;let r=Math.abs(t-se)<se*.3?se:t;ko();for(let i of ne)!i.isVisible||!i.scene||(Po(i,r),i.scene.step(r),i.scene.draw())}function Po({canvas:e,scene:t,pan:r},i){let l=e.getBoundingClientRect(),n=Math.max(-1,Math.min(1,(innerHeight/2-(l.top+l.height/2))/innerHeight)),a=1-Math.exp(-i/Io);r[0]+=(tt.x*Ze.x-r[0])*a,r[1]+=(tt.y*Ze.y*.5+n*Ze.y-r[1])*a,t.setPan(r[0],r[1])}function at(){let e=!zt.matches&&ne.some(({isVisible:t,scene:r})=>t&&r);e&&!me?(Qe=performance.now(),et=0,me=requestAnimationFrame(Bt)):!e&&me&&(cancelAnimationFrame(me),me=0)}function Pt(e){Ee=e;for(let{scene:t}of ne)t?.setSharpness(rt())}function ko(){if(!(!Je||++et<Lo||se<Mo)){if(et=0,se>Ft*.93){Je=!1,Pt(Ee-1);return}Ee<Ot.length-1?(Ft=se,Pt(Ee+1)):Je=ne[0].scene?.thin()??!1}}function kt(e,t){let r=e.getBoundingClientRect();return{x:t.clientX-r.left,y:t.clientY-r.top}}var Ut=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:r}of e){let i=ne.find(({canvas:l})=>l===t);i&&(i.isVisible=r)}at()});function Ct(e){let{canvas:t}=e;Ut.observe(t);let r=new IntersectionObserver(([{isIntersecting:i}])=>{i&&(r.disconnect(),e.canvas===t&&Fo(e))},{rootMargin:"100% 0%"});r.observe(t),t.addEventListener("pointermove",i=>e.scene?.setPointer?.(kt(t,i)));for(let i of["pointerleave","pointerup","pointercancel"])t.addEventListener(i,()=>e.scene?.setPointer?.(null));t.addEventListener("click",i=>{e.scene?.touch(kt(t,i)),me||e.scene?.draw()}),t.addEventListener("webglcontextlost",()=>{e.canvas===t&&++e.losses<4&&Gt(e)})}for(let e of ne)Ct(e);var Dt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Dt){Dt=innerWidth;for(let{scene:e}of ne)e?.resize(rt()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(tt={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});ot.addEventListener("change",()=>ne.forEach(Gt));zt.addEventListener("change",at);
