var me=.03333333333333333,Ce=7,j=7,ft=5,Bt=5.6,Me=64,Ut=52,zt=112,ht=20,de=22,ne={copiesAfter:.07,copiesUntil:.3,lasts:.85,rests:2.6},Vt=Math.PI*2,Ae=(e,t,s)=>Math.max(t,Math.min(s,e));function ut({birds:e,half:t,top:s,isTall:a}){let i=new Float32Array(e*Ce),[c,l,f,d,p,m,A,N,G,C,Z,L]=Array.from({length:12},()=>new Float32Array(e)),X=new Int32Array(e*j),B=new Uint8Array(e),O=new Float32Array(j),w=Array.from({length:3},()=>new Float32Array(Me+1)),S=-t-120,q=480,_=Math.ceil((t*2+240)/de)+2,Y=Math.ceil((s+90)/de)+2,K=Math.ceil(840/de)+2,k=new Int32Array(_*Y*K+1),U=new Int32Array(e),H=new Int32Array(e),y=e,I=40,P=0,z=5,T=null;function u(o){let r=t*(a?.24:.46),n=Math.sin(o/15-.6)**3;return[r*Math.sin(o/5.9)+t*.1*Math.sin(o/2.5)-t*.06,s*(.54+.19*n+.07*Math.sin(o/3.6+1)),900+170*Math.sin(o/5+2)+40*Math.sin(o/1.9)]}function b(){let o=Bt*(.68+.32*Math.sin(I/6.3));for(let r=0;r<=Me;r++){let n=u(I-r/Me*o);for(let h=0;h<3;h++)w[h][r]=n[h]}}function E(){b();for(let o=0;o<e;o++){Z[o]=Math.random()**1.25*(Me-1);let r=Math.floor(Z[o]),n=20+(a?125:150)*Math.random()**1.6,h=Math.random()*Vt,v=Math.random()*2-1,x=Math.sqrt(1-v*v)*n;A[o]=Math.cos(h)*x,N[o]=v*n*.5,G[o]=Math.sin(h)*x,c[o]=w[0][r]+A[o],l[o]=w[1][r]+N[o],f[o]=w[2][r]+G[o],d[o]=w[0][r]-w[0][r+1]+Math.random()-.5,p[o]=Math.random()-.5,m[o]=w[2][r]-w[2][r+1]+Math.random()-.5;let F=75/Math.hypot(d[o],p[o],m[o]);d[o]*=F,p[o]*=F,m[o]*=F,L[o]=ne.rests}}function be(){k.fill(0);for(let o=0;o<y;o++){let r=Ae((c[o]-S)/de|0,1,_-2),n=Ae((l[o]/de|0)+1,1,Y-2),h=Ae((f[o]-q)/de|0,1,K-2);U[o]=(h*Y+n)*_+r,k[U[o]]++}for(let o=1;o<k.length;o++)k[o]+=k[o-1];for(let o=0;o<y;o++)H[--k[U[o]]]=o}function pe(o){let r=o*j,n=0;for(let h=-1;h<=1;h++)for(let v=-1;v<=1;v++){let x=U[o]+(h*Y+v)*_-1,F=k[x+3];for(let J=k[x];J<F;J++){let M=H[J],W=c[M]-c[o],re=l[M]-l[o],we=f[M]-f[o],V=W*W+re*re+we*we;if(n===j&&V>=O[j-1]||M===o)continue;let R=n<j?n++:j-1;for(;R>0&&O[R-1]>V;)O[R]=O[R-1],X[r+R]=X[r+R-1],R--;O[R]=V,X[r+R]=M}}B[o]=n}function ve(o){for(let r=0;r<B[o];r++)L[X[o*j+r]]=0;L[o]=0}function Ee(){let o=me;I+=o,b(),be();for(let r=P%ft;r<y;r+=ft)pe(r);P++,z-=o,z<0&&(z=5+Math.random()*7,ve(Math.floor(Math.random()*y)));for(let r=0;r<y;r++){let n=c[r],h=l[r],v=f[r],x=d[r],F=p[r],J=m[r],M=0,W=0,re=0,we=0,V=B[r];if(V){let he=0,ue=0,ae=0,xe=0,nt=0,st=0,it=0,ct=0,lt=0;for(let Re=r*j,Gt=Re+V;Re<Gt;Re++){let Q=X[Re],Te=n-c[Q],Se=h-l[Q],_e=v-f[Q];he+=Te,ue+=Se,ae+=_e,xe+=d[Q],nt+=p[Q],st+=m[Q];let ze=Math.sqrt(Te*Te+Se*Se+_e*_e)+.1;if(ze<ht){let Ve=(1-ze/ht)/ze;it+=Te*Ve,ct+=Se*Ve,lt+=_e*Ve}L[Q]>ne.copiesAfter&&L[Q]<ne.copiesUntil&&we++}M=-he/V*1.2+(xe/V-x)*2.3+it*95,W=-ue/V*1.2+(nt/V-F)*2.3+ct*95,re=-ae/V*1.2+(st/V-J)*2.3+lt*95}let R=Z[r]|0,ge=Z[r]-R,Fe=w[0][R]+(w[0][R+1]-w[0][R])*ge+A[r]-n,De=w[1][R]+(w[1][R+1]-w[1][R])*ge+N[r]-h,Oe=w[2][R]+(w[2][R+1]-w[2][R])*ge+G[r]-v,ot=Math.sqrt(Fe*Fe+De*De+Oe*Oe)+1,Ge=Math.min(110,ot*.55)/ot;M+=Fe*Ge,W+=De*Ge*1.7,re+=Oe*Ge,M+=Math.sin(h/55+v/90+I*.6)*15,W+=Math.cos(n/80+I*.5)*17;let ce=900/v;if(h<40&&(W+=(40-h)*4),h*ce>s&&(W-=(h*ce-s)*4),n*ce<-t&&(M+=90),n*ce>t&&(M-=90),T){let he=n*ce-T.x,ue=h*ce-T.y,ae=Math.sqrt(he*he+ue*ue)+1;if(ae<115){let xe=(1-ae/115)*520/ae;M+=he*xe,W+=ue*xe,ae<60&&L[r]>ne.rests&&(L[r]=0)}}L[r]+=o,we>1&&L[r]>ne.rests&&(L[r]=0);let le=x+M*o,Be=F+W*o,fe=J+re*o,rt=Math.sqrt(le*le+Be*Be+fe*fe)||1,Ue=Ae(rt,Ut,zt)/rt;d[r]=le*Ue,p[r]=Be*Ue,m[r]=fe*Ue;let Dt=Math.sqrt(le*le+fe*fe)+1,Ot=(re*le-M*fe)/Dt,at=Ae(Ot/85,-1,1);L[r]<ne.lasts&&(at+=Math.sin(L[r]/ne.lasts*Math.PI)*1.25),C[r]+=(at-C[r])*.22}for(let r=0,n=0;r<y;r++)i[n++]=c[r]+=d[r]*o,i[n++]=l[r]+=p[r]*o,i[n++]=f[r]+=m[r]*o,i[n++]=d[r],i[n++]=p[r],i[n++]=m[r],i[n++]=C[r]}return E(),{state:i,step:Ee,get count(){return y},setPointer(o){T=o},startleAt(o){let r=0,n=1/0;for(let h=0;h<y;h++){let v=900/f[h],x=Math.hypot(c[h]*v-o.x,l[h]*v-o.y);x>n||(n=x,r=h)}ve(r)},thin(){return y<=e*.4?!1:(y=Math.round(y*.8),B.fill(0),!0)}}}var se=`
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
${se}
uniform sampler2D sky; // the sky without the mountains in front of it
uniform vec2 calmTop;  // from here down to here, the wind picks up

void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec4 swirl = texture(clouds, square * .45 + vec2(seconds * .0007, 0.));
  vec2 billow = texture(clouds, square * 1.3 - vec2(0., seconds * .0012)).ba - .5;
  vec2 wind = vec2(.085, -.006) + (swirl.xy - .5) * vec2(.09, .10) + billow * .028;
  wind *= vec2(1. / ratio, 1.) * smoothstep(calmTop.x, calmTop.y, at.y);

  float turn = seconds / 40. + swirl.b * .6;
  vec2 phase = fract(vec2(turn, turn + .5));
  vec3 first = texture(sky, at - wind * (phase.x - .5)).rgb;
  vec3 second = texture(sky, at - wind * (phase.y - .5)).rgb;
  result = vec4(mix(first, second, smoothstep(.12, .88, abs(phase.x * 2. - 1.))), 1.);
}`,ke=`${se}
uniform sampler2D painting; // the land
uniform sampler2D water;    // the lake without the land around it, from \`waterTop\` down
uniform sampler2D mask;     // how much of each pixel is sky (red) and water (green). For blue, see the scenes.
uniform sampler2D skyNow;   // the sky as it is at this moment
uniform sampler2D light;    // where light falls at this moment, see the scenes
uniform float waterTop;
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

struct Lake {
  vec2 at;      // x to the side, y away from the viewer
  float below;  // how far below the horizon
  float level;  // of the noise. Far away it is so small that it has to be blurred.
};

Lake lakeAt(vec2 at) {
  float below = max(0., at.y - waterline + .012);
  float away = .09 / (below + .012);
  return Lake(vec2((at.x - .5) * ratio * away, away), below, log2(256. * away * away / .09 / pixels));
}

vec4 noiseOn(Lake lake, vec2 scale, vec2 drift) {
  return textureLod(clouds, lake.at * scale + drift * seconds, lake.level + log2(scale.y));
}

// How far the water moves what it reflects.
vec2 waterRipple(Lake lake) {
  float swell = noiseOn(lake, vec2(.16, .30), vec2(.008, .022)).r - .5;
  float waves = noiseOn(lake, vec2(.42, .95), vec2(-.015, .044)).g - .5;
  vec2 chop = noiseOn(lake, vec2(.9, 2.3), vec2(.024, .062)).ba - .5;
  return vec2(chop.y * .9 + waves * .3, swell * .7 + waves * .6 + chop.x * .35) * (.0045 + lake.below * .115) * vec2(1.3 / ratio, 1.);
}

vec3 waterAt(vec2 at) {
  return textureLod(water, vec2(at.x, (at.y - waterTop) / (1. - waterTop)), detail).rgb;
}

float waterGlints(Lake lake, vec2 bumps) {
  float a = noiseOn(lake, vec2(1.9, 3.1), vec2(.017, .043)).r;
  float b = noiseOn(lake, vec2(2.7, 3.7), vec2(-.023, -.029)).g;
  return smoothstep(.62, .78, a * .5 + b * .5 + (bumps.r - .5) * .30);
}
`;var Ct=`#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;function g(e,t,s){let a=e.createProgram();for(let[c,l]of[[e.VERTEX_SHADER,t??Ct],[e.FRAGMENT_SHADER,s]]){let f=e.createShader(c);e.shaderSource(f,l.trim()),e.compileShader(f),e.attachShader(a,f)}e.linkProgram(a);let i={};return{async ready(){let c=e.getExtension("KHR_parallel_shader_compile");for(;c&&!e.isContextLost()&&!e.getProgramParameter(a,c.COMPLETION_STATUS_KHR);)await new Promise(l=>setTimeout(l,10));if(!e.getProgramParameter(a,e.LINK_STATUS)){let l=(e.getAttachedShaders(a)??[]).map(f=>e.getShaderInfoLog(f));throw new Error([e.getProgramInfoLog(a),...l].join(`
`))}for(let l=0;l<e.getProgramParameter(a,e.ACTIVE_UNIFORMS);l++){let{name:f,type:d}=e.getActiveUniform(a,l);i[f]={type:d,location:e.getUniformLocation(a,f)}}},use(c){e.useProgram(a);let l=0;for(let[f,d]of Object.entries(c)){if(!i[f])continue;let{location:p,type:m}=i[f];m===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+l),e.bindTexture(e.TEXTURE_2D,d),e.uniform1i(p,l++)):m===e.FLOAT?e.uniform1f(p,d):m===e.FLOAT_VEC2?e.uniform2fv(p,d):m===e.FLOAT_VEC4&&e.uniform4fv(p,d)}}}}function Xe(e,{minify:t,magnify:s=e.LINEAR,wrap:a}){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,a)}async function dt(e){let t=await fetch(e);if(!t.ok)throw new Error(`${e}: ${t.status}`);return createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Ie(e,t){let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),Xe(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.MIRRORED_REPEAT}),s}function $(e,{blurs:t=!1}={}){let s=e.createTexture(),a=e.createFramebuffer(),i=0,c=0;return{texture:s,resize(l,f){i=Math.max(1,Math.round(l)),c=Math.max(1,Math.round(f)),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,i,c,0,e.RGBA,e.UNSIGNED_BYTE,null),Xe(e,{minify:t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR,wrap:e.CLAMP_TO_EDGE}),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0),e.bindFramebuffer(e.FRAMEBUFFER,null)},draw(l){e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,i,c),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),l(),e.bindFramebuffer(e.FRAMEBUFFER,null),t&&(e.bindTexture(e.TEXTURE_2D,s),e.generateMipmap(e.TEXTURE_2D))}}}function ee(e,t,s,a,i=!1){let c=a.reduce((f,d)=>f+d,0)*4,l=0;e.bindBuffer(e.ARRAY_BUFFER,t);for(let f of a)e.enableVertexAttribArray(s),e.vertexAttribPointer(s,f,e.FLOAT,!1,c,l),e.vertexAttribDivisor(s,i?1:0),l+=f*4,s++}async function Ne(e){let s=g(e,null,`#version 300 es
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
}`);await s.ready();let a=(i,c)=>{let l=$(e,{blurs:!0});return l.resize(i,i),l.draw(()=>{s.use({isPaper:c}),e.drawArrays(e.TRIANGLES,0,3)}),e.bindTexture(e.TEXTURE_2D,l.texture),Xe(e,{minify:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),l.texture};return{clouds:a(256,0),paper:a(512,1)}}var mt={wide:{ratio:2560/1440,grain:2560/256,birds:3200,birdSize:2.9,unitsPerHeight:720,flightHeight:.44,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,birds:1300,birdSize:3.3,unitsPerHeight:1069,flightHeight:.39,imageWidth:1100}},Ye=.7,Xt=.66,vt=16,Yt=90,wt=(()=>{let e=[1,0,0,0],t=[-1.15,0,0,0],i=[e,[.1,0,.17,0],t,e,[.2,0,-.17,0],t];for(let c of[-1,1]){let l=[.55,c*.12,.05,0],f=[-.3,c*.12,-.05,0],d=[.72,c*.9,.1,.45],p=[.16,c*.85,0,.42],m=[-.3,c*2.05,.06,1.15];i.push(l,d,f,d,p,f,d,m,p),i.push([-.2,c*.02,0,0],[-1.3,c*.2,0,0],t)}return new Float32Array(i.flat())})(),Ht=wt.length/4,xt=`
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

vec2 project(vec3 world, float depth) {
  return vec2(
    .5 + world.x * depth * toScreen.x,
    ${Ye} - (world.y - ${vt}.) * depth * toScreen.y) - pan * 1.5 * depth;
}

vec4 onScreen(vec2 at) {
  return vec4(at.x * 2. - 1., 1. - (at.y - crop) / (1. - crop) * 2., 0., 1.);
}

// far birds dissolve in the haze
float inkOf(vec3 world) {
  return mix(1., .42, smoothstep(780., 1250., world.z)) * mix(.82, 1., fract(character.y));
}
`,Wt=`#version 300 es
${xt}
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
}`,$t=`#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`,qt=`#version 300 es
${xt}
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
    strength *= .14 * smoothstep(top * .95, top * .15, height);
    world.y *= -.62;
  }
  strength /= size.x * size.y;
  gl_Position = onScreen(project(world, depth) + dab * size * toScreen);
}`,Kt=`#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`,jt=`#version 300 es
${se}
void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  float across = dot(square, vec2(.62, .78)); // the light falls in from the upper left
  float beams = texture(clouds, vec2(across * .42 - seconds * .0022, seconds * .0011)).r * .65
    + texture(clouds, vec2(across * 1.1 + seconds * .0031, .4)).g * .35;
  float sun = smoothstep(.47, .72, beams) * smoothstep(1.25, .1, distance(square, vec2(.1, .15)));
  float shade = smoothstep(.5, .75, texture(clouds, square * vec2(.36, .5) + vec2(-seconds * .0038, 0.)).b);
  result = vec4(sun, shade, mistOver(at), 1.);
}`,Zt=`#version 300 es
${ke}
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
    Lake lake = lakeAt(at);
    vec2 ripple = waterRipple(lake);
    vec3 surface = waterAt(near + ripple);

    // reflections of the birds, broken up by the water
    float bands = noiseOn(lake, vec2(.55, 2.1), vec2(-.008, .030)).g;
    float shift = noiseOn(lake, vec2(.10, 1.1), vec2(.005, -.019)).r - .5;
    float mirrored = texture(dabs, onLayer(at + vec2(shift * (.004 + lake.below * .16) / ratio, ripple.y * 1.5))).g;
    mirrored = 1. - exp(-mirrored * 3.1);
    mirrored *= mix(1., smoothstep(.68, .38, bands), .3 + lake.below * 2.2);
    surface *= mix(vec3(1.), vec3(.60, .55, .66), mirrored);

    // the odd glint where a ripple catches the sun
    float bright = smoothstep(.70, .90, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .985, .95), waterGlints(lake, bumps) * bright * (.8 - lake.below * 2.));
    color = mix(color, surface, masks.g);
  }

  color = 1. - (1. - color) * (1. - vec3(1., .86, .6) * lit.r * .17);
  color *= 1. - vec3(.075, .07, .04) * lit.g * (1. - masks.r * .8);
  color = mix(color, vec3(.985, .945, .885), lit.b * .5);

  // a soft wash around the flock, as if it were painted wet
  float wash = texture(dabs, onLayer(at)).r;
  color *= mix(vec3(1.), vec3(.74, .71, .80), smoothstep(0., 1.5, wash) * .55);

  result = vec4(color, 1.);
}`,Jt=Math.PI*2,Qt=()=>new Promise(e=>setTimeout(e));async function At(e,{isTall:t,images:s,birdCount:a}){let{canvas:i}=e,c=t?mt.tall:mt.wide,{ratio:l,grain:f}=c,d=a??c.birds,p=c.unitsPerHeight*l/2,m=c.unitsPerHeight*c.flightHeight,A={birds:g(e,Wt,$t),dabs:g(e,qt,Kt),sky:g(e,null,Le),light:g(e,null,jt),scene:g(e,null,Zt)},{clouds:N,paper:G}=await Ne(e);await Promise.all(Object.values(A).map(u=>u.ready()));let[C,Z,L,X]=s.map(u=>Ie(e,u)),B=$(e),O=$(e),w=$(e),S=ut({birds:d,half:p,top:m,isTall:t});for(let u=0;u<Yt;u++)S.step(),u%3===2&&await Qt();let q=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferData(e.ARRAY_BUFFER,wt,e.STATIC_DRAW);let _=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Array.from({length:d},()=>[.72+Math.random()**2*.6,Math.random()*Jt,11+Math.random()*4]).flat()),e.STATIC_DRAW);let Y=Array.from({length:3},()=>{let u=e.createVertexArray(),b=e.createBuffer();return e.bindVertexArray(u),ee(e,q,0,[4]),ee(e,b,1,[3,3,1],!0),e.bufferData(e.ARRAY_BUFFER,S.state,e.DYNAMIC_DRAW),ee(e,_,4,[3],!0),e.bindVertexArray(null),{birds:u,positions:b}}),K=0,k,U,H,y=0,I=0,P=0,z=[0,0],T=u=>({x:(u.x/k-.5)*p*2,y:(Ye-H-u.y/U*(1-H))*c.unitsPerHeight+vt});return{resize(u){k=i.offsetWidth,U=i.offsetHeight,H=1-U/(k/l),this.setSharpness(u)},setSharpness(u){i.width=Math.round(k*u),i.height=Math.round(U*u),O.resize(i.width/2,i.height/2);let b=Math.min(1,(t?260:640)/i.width);B.resize(i.width*b,i.height*b),w.resize(i.width*b/2,i.height*b/2),P=0},step(u){y+=u/1e3,I=Math.min(I+u/1e3,me*3);let b=!1;for(;I>=me;)S.step(),I-=me,b=!0;b&&(K=(K+1)%Y.length,e.bindBuffer(e.ARRAY_BUFFER,Y[K].positions),e.bufferSubData(e.ARRAY_BUFFER,0,S.state,0,S.count*Ce))},draw(){let u={clouds:N,paper:G,crop:H,pan:z,seconds:y,ratio:l,grain:f,waterline:Ye},b={...u,top:m,toScreen:[1/(p*2),1/c.unitsPerHeight],behind:me-I,birdSize:c.birdSize,paperScale:[f,f/l]};(P===0||P%4===1)&&O.draw(()=>{A.sky.use({...u,sky:Z,calmTop:[-1,0]}),e.drawArrays(e.TRIANGLES,0,3)}),(P===0||P%4===3)&&w.draw(()=>{A.light.use(u),e.drawArrays(e.TRIANGLES,0,3)}),P++,e.bindVertexArray(Y[K].birds),e.enable(e.BLEND),B.draw(()=>{e.blendFunc(e.ONE,e.ONE);for(let E of[0,1])A.dabs.use({...b,mirrored:E}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,S.count)}),e.viewport(0,0,i.width,i.height),e.disable(e.BLEND),A.scene.use({...u,painting:C,water:L,mask:X,waterTop:Xt,detail:Math.max(0,Math.log2(c.imageWidth/i.width)),pixels:i.width/l,skyNow:O.texture,light:w.texture,dabs:B.texture}),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.BLEND),e.blendFunc(e.DST_COLOR,e.ZERO),A.birds.use(b),e.drawArraysInstanced(e.TRIANGLES,0,Ht,S.count),e.disable(e.BLEND),e.bindVertexArray(null)},setPan(u,b){z=[u,b]},setPointer(u){S.setPointer(u&&T(u))},touch(u){S.startleAt(T(u))},thin:S.thin}}var yt=[[1,0],[2,1],[0,2],[1,2],[2,2]],He=[[1,0],[2,0],[0,1],[1,1],[1,2]];function bt(e,t){let s=Uint8Array.from({length:e*t},()=>Math.random()<.2?1:0),a=new Uint8Array(s.length),i=0,c=(f,d)=>(d+t)%t*e+(f+e)%e;function l(){i=0;for(let f=0;f<t;f++)for(let d=0;d<e;d++){let p=0;for(let A=-1;A<=1;A++)for(let N=-1;N<=1;N++)(N||A)&&(p+=s[c(d+N,f+A)]);let m=f*e+d;a[m]=p===3||p===2&&s[m]?1:0,i+=a[m]}[s,a]=[a,s]}for(let f=0;f<40;f++)l();return{step:l,isAlive:f=>s[f]===1,get density(){return i/s.length},add(f,d,p){for(let[m,A]of f)s[c(d+m,p+A)]=1}}}var Et={wide:{ratio:2560/1700,grain:2560/256,waterline:.68,columns:92,faint:700,starSize:3.4,softAt:640,imageWidth:2560},tall:{ratio:1100/1870,grain:1100/256,waterline:.665,columns:36,faint:300,starSize:3.2,softAt:260,imageWidth:1100}},eo=.64,Pe=.19,to=.62,oo=1.15,ro=1.5,We=4,ao=`#version 300 es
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
}`,no=`#version 300 es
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
}`,so=`#version 300 es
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
}`,io=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`,co=`#version 300 es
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
}`,lo=`#version 300 es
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
}`,Rt=`
uniform sampler2D stars; // premultiplied, with blurred versions
uniform float softness;  // how much to blur them for the same look at any sharpness

vec4 starsAt(vec2 at, float blur) {
  return textureLod(stars, onLayer(at), max(0., softness + blur));
}
`,fo=`#version 300 es
${se}
${Rt}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, mistOver(uv));
}`,ho=`#version 300 es
${se}
${Rt}
uniform sampler2D mask;
const float SQUASH = .55; // the lake shows more sky than a mirror would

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
}`,uo=`#version 300 es
${ke}
uniform sampler2D stars;
uniform sampler2D mirror; // see MIRROR_FRAGMENT

void main() {
  vec2 at = uv;
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);

  // the grass along the edge of the hill moves in the wind
  float hill = textureLod(mask, near, 3.).b;
  float gust = texture(clouds, vec2(at.x * ratio * .5 - seconds * .035, seconds * .012)).r - .5;
  float flutter = texture(clouds, vec2(at.x * ratio * 3. - seconds * .06, seconds * .05)).g - .5;
  near.x += (gust * 1.6 + flutter * .6) * .0035 / ratio * smoothstep(.1, .5, hill) * smoothstep(.95, .6, hill);

  vec3 masks = texture(mask, near).rgb;
  vec4 lit = texture(light, onLayer(at));
  vec3 color = texture(painting, near).rgb;

  if (masks.r > 0.) {
    // the dusk, still wet and slowly running
    vec3 sky = addGrain(texture(skyNow, onLayer(at + pan * SKY_PAN)).rgb, bumps);
    color = mix(color, sky, masks.r * smoothstep(.10, .17, at.y));
  }

  if (masks.g > 0.) {
    Lake lake = lakeAt(at);
    vec2 ripple = waterRipple(lake);
    vec3 surface = waterAt(near + ripple);

    // the light of the stars on the water, broken up by the ripples
    float bands = noiseOn(lake, vec2(.8, 2.6), vec2(-.010, .040)).g;
    float shift = noiseOn(lake, vec2(.10, 1.3), vec2(.005, -.023)).r - .5;
    vec4 shine = texture(mirror, onLayer(at + vec2((shift * (.004 + lake.below * .34) + ripple.x) / ratio, ripple.y * 1.3)));
    float broken = mix(1., smoothstep(.36, .66, bands) * 1.6, .35 + lake.below * 2.);
    surface = 1. - (1. - surface) * (1. - min((shine.rgb * broken + shine.a) * vec3(1., .87, .68), .8));
    float dusk = smoothstep(.40, .62, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .90, .80), waterGlints(lake, bumps) * dusk * .55);
    color = mix(color, surface, masks.g);
  }

  color += color * lit.rgb * (1. - masks.r) * (1. - masks.g) * 1.5;
  color = mix(color, vec3(.80, .66, .72) + lit.rgb * .5, lit.a * (1. - masks.b) * .34);

  if (masks.r > 0.) {
    vec4 star = textureLod(stars, onLayer(at + pan * SKY_PAN), 0.) * masks.r;
    color = color * (1. - star.a) + star.rgb;
  }
  result = vec4(color, 1.);
}`,D=(e,t)=>e+Math.random()*(t-e),$e=(e,t,s)=>Math.max(t,Math.min(s,e));async function Tt(e,{isTall:t,images:s}){let{canvas:a}=e,i=t?Et.tall:Et.wide,{columns:c,ratio:l}=i,f=1/c,d=f*l,p=Math.floor((to-Pe)/d),m={stars:g(e,ao,no),faintStars:g(e,so,io),shootingStar:g(e,co,lo),sky:g(e,null,Le),light:g(e,null,fo),mirror:g(e,null,ho),scene:g(e,null,uo)},{clouds:A,paper:N}=await Ne(e);await Promise.all(Object.values(m).map(n=>n.ready()));let[G,C,Z,L]=s.map(n=>Ie(e,n)),X=$(e),B=$(e,{blurs:!0}),O=$(e),w=$(e),S=bt(c,p),q=c*p,_=new Float32Array(q*We).fill(-100),Y=new Float32Array(Array.from({length:q},(n,h)=>{let v=(h%c+.5+D(-.17,.17))*f,x=Pe+(Math.floor(h/c)+.5+D(-.17,.17))*d;return[v,x,$e((x-Pe+.01)/.15,0,1),Math.random()]}).flat()),K=new Float32Array(Array.from({length:i.faint},()=>{let n=Math.random(),h=Math.random()<.5?.47-(n-.3)*.45+D(-.06,.06)+D(-.06,.06):D(.17,.62);return[n,h,$e((h-.17)/.15,0,1)*D(.25,.85),Math.random()]}).flat()),k=e.createVertexArray();e.bindVertexArray(k),ee(e,e.createBuffer(),0,[4],!0),e.bufferData(e.ARRAY_BUFFER,Y,e.STATIC_DRAW);let U=e.createBuffer();ee(e,U,1,[4],!0),e.bufferData(e.ARRAY_BUFFER,_,e.DYNAMIC_DRAW);let H=e.createVertexArray();e.bindVertexArray(H),ee(e,e.createBuffer(),0,[4]),e.bufferData(e.ARRAY_BUFFER,K,e.STATIC_DRAW),e.bindVertexArray(null);let y,I,P,z=0,T=0,u=1,b=[0,0],E=null,be=6;function pe({isNewGeneration:n}){for(let h=0,v=0;h<q;h++,v+=We){let x=S.isAlive(h)?1:0;if(n){let F=Math.max(0,_[v+1]);_[v+2]=F&&x?Math.max(0,_[v+2])+1:0,_[v]=F}_[v+1]=x}e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferSubData(e.ARRAY_BUFFER,0,_)}function ve(){S.step(),S.density<.05&&S.add(yt,Math.floor(D(0,c)),Math.floor(D(0,p))),pe({isNewGeneration:!0})}function Ee(n,h){let v=Math.floor(n/f)-1,x=Math.floor((h-Pe)/d)-1;if(!(x<0||x+2>=p)){S.add(He,v,x);for(let[F,J]of He){let M=((x+J)*c+(v+F+c)%c)*We;_[M]=1,_[M+2]=0,_[M+3]=T}pe({isNewGeneration:!1})}}function o(){let n=Math.random()<.5,h=n?D(.42,.72):D(.3,.6),v=D(.42,.53),x=D(.28,.42)*(t?.8:1);E={path:[h+(n?-1:1)*x/Math.max(1,l)*1.1,v-x*.6,h,v],startedAt:T,lasts:D(1.1,1.5)},be=T+D(14,26)}function r(){if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(H),m.faintStars.use({seconds:T,pixels:P*(t?.9:Math.max(.8,y/1280))}),e.drawArrays(e.POINTS,0,i.faint),e.bindVertexArray(k),m.stars.use({seconds:T,phase:u,cell:f,ratio:l,starSize:i.starSize}),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,q),e.bindVertexArray(null),E){let n=$e((T-E.startedAt)/E.lasts,0,1);m.shootingStar.use({path:E.path,progress:n,ratio:l,thickness:t?.006:.008,strength:Math.min(1,n*6)*Math.min(1,(1-n)*5)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.disable(e.BLEND)}return pe({isNewGeneration:!0}),ve(),{resize(n){y=a.offsetWidth,I=a.offsetHeight,this.setSharpness(n)},setSharpness(n){a.width=Math.round(y*n),a.height=Math.round(I*n),X.resize(a.width/2,a.height/2),P=Math.min(n,ro),B.resize(y*P,I*P);let h=Math.min(1,(t?220:480)/a.width);w.resize(a.width*h,a.height*h),O.resize(a.width*h/2,a.height*h/2),z=0},step(n){T+=n/1e3,u+=n/1e3/oo,u>=1&&(u%=1,ve()),E&&!E.hasLanded&&T>E.startedAt+E.lasts*.8&&(E.hasLanded=!0,Ee(E.path[2],E.path[3])),E&&T>E.startedAt+E.lasts&&(E=null),!E&&T>be&&o()},draw(){let n={clouds:A,paper:N,mask:L,seconds:T,pan:b,ratio:l,grain:i.grain,waterline:i.waterline,crop:0,stars:B.texture,softness:Math.log2(y*P/i.softAt)},h=z++===0;B.draw(r),(h||z%4===1)&&X.draw(()=>{m.sky.use({...n,sky:C,calmTop:[.14,.34]}),e.drawArrays(e.TRIANGLES,0,3)}),(h||z%4===3)&&O.draw(()=>{m.light.use(n),e.drawArrays(e.TRIANGLES,0,3)}),(h||z%2===0)&&w.draw(()=>{m.mirror.use(n),e.drawArrays(e.TRIANGLES,0,3)}),e.viewport(0,0,a.width,a.height),m.scene.use({...n,painting:G,water:Z,waterTop:eo,detail:Math.max(0,Math.log2(i.imageWidth/a.width)),pixels:a.width/l,skyNow:X.texture,light:O.texture,mirror:w.texture}),e.drawArrays(e.TRIANGLES,0,3)},setPan(n,h){b=[n,h]},touch(n){Ee(n.x/y,n.y/I)}}}var mo={wide:1.5,tall:2},po=.7,vo={wide:2560,tall:1100},kt=[1,.8,.6],wo=21,xo=30,qe={x:.0045,y:.006},Ao=420,Qe=matchMedia("(max-width: 760px)"),It=matchMedia("(prefers-reduced-motion: reduce)"),oe=[{name:"morning",create:At,antialias:!0},{name:"night",create:Tt,antialias:!1}].map(e=>({...e,canvas:document.querySelector(`#${e.name}`),scene:null,isVisible:!1,pan:[0,0],losses:0})),ye=0,ie=0,je=0,te=16,Ze=0,St=1/0,Ke=!0,Je={x:0,y:0};function et(){let e=Qe.matches?"tall":"wide",t=Math.min(devicePixelRatio||1,mo[e],vo[e]/innerWidth);return Math.max(Math.min(t,po),t*kt[ye])}async function yo(e){let{canvas:t,name:s,create:a,antialias:i}=e,c=Qe.matches,l=t.getContext("webgl2",{alpha:!1,antialias:i,depth:!1,powerPreference:"low-power"});if(!l)return;let f=document.querySelector(".painting img"),{pathname:d,search:p}=new URL(f.currentSrc||f.src),m=d.endsWith(".avif")?"avif":"webp",A=`/img/${s}-${c?"tall":"wide"}`,N=await Promise.all([`.${m}`,`-sky.${m}`,`-water.${m}`,"-mask.webp"].map(C=>dt(A+C+p))),G=await a(l,{isTall:c,images:N});for(let C of N)C.close();e.canvas===t&&(e.scene=G,G.resize(et()),G.step(0),G.draw(),t.classList.add("ready"),tt())}function bo(e){e.hasStarted=!0,yo(e).catch(t=>console.warn(`The ${e.name} painting stays still.`,t))}function Nt(e){let{canvas:t}=e,s=t.cloneNode();s.classList.remove("ready"),gt.unobserve(t),t.replaceWith(s),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),Object.assign(e,{canvas:s,scene:null,isVisible:!1,hasStarted:!1}),Ft(e)}function Pt(e){ie=requestAnimationFrame(Pt);let t=Math.min(100,e-je);je=e,te+=(Math.min(t,50)-te)*.06;let s=Math.abs(t-te)<te*.3?te:t;Ro();for(let a of oe)!a.isVisible||!a.scene||(Eo(a,s),a.scene.step(s),a.scene.draw())}function Eo({canvas:e,scene:t,pan:s},a){let i=e.getBoundingClientRect(),c=Math.max(-1,Math.min(1,(innerHeight/2-(i.top+i.height/2))/innerHeight)),l=1-Math.exp(-a/Ao);s[0]+=(Je.x*qe.x-s[0])*l,s[1]+=(Je.y*qe.y*.5+c*qe.y-s[1])*l,t.setPan(s[0],s[1])}function tt(){let e=!It.matches&&oe.some(({isVisible:t,scene:s})=>t&&s);e&&!ie?(je=performance.now(),Ze=0,ie=requestAnimationFrame(Pt)):!e&&ie&&(cancelAnimationFrame(ie),ie=0)}function _t(e){ye=e;for(let{scene:t}of oe)t?.setSharpness(et())}function Ro(){if(!(!Ke||++Ze<xo||te<wo)){if(Ze=0,te>St*.93){Ke=!1,_t(ye-1);return}ye<kt.length-1?(St=te,_t(ye+1)):Ke=oe[0].scene?.thin()??!1}}function Mt(e,t){let s=e.getBoundingClientRect();return{x:t.clientX-s.left,y:t.clientY-s.top}}var gt=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:s}of e){let a=oe.find(({canvas:i})=>i===t);a&&(a.isVisible=s)}tt()});function Ft(e){let{canvas:t}=e;gt.observe(t);let s=new IntersectionObserver(([{isIntersecting:a}])=>{a&&(s.disconnect(),e.canvas===t&&bo(e))},{rootMargin:"100% 0%"});s.observe(t),t.addEventListener("pointermove",a=>e.scene?.setPointer?.(Mt(t,a)));for(let a of["pointerleave","pointerup","pointercancel"])t.addEventListener(a,()=>e.scene?.setPointer?.(null));t.addEventListener("click",a=>{e.scene?.touch(Mt(t,a)),ie||e.scene?.draw()}),t.addEventListener("webglcontextlost",()=>{e.canvas===t&&++e.losses<4&&Nt(e)})}for(let e of oe)Ft(e);var Lt=innerWidth;addEventListener("resize",()=>{if(innerWidth!==Lt){Lt=innerWidth;for(let{scene:e}of oe)e?.resize(et()),e?.draw()}});addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Je={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1})},{passive:!0});Qe.addEventListener("change",()=>oe.forEach(Nt));It.addEventListener("change",tt);
