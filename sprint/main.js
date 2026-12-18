import {F1Physics2026} from '../src/lib/f1-physics-2026'
import {createFlatTestTrack} from '../scripts/lib/flat-track'
const sim=new F1Physics2026(createFlatTestTrack())
sim.teleportToDistance(1000,24)
import * as T from 'three'
import {gate,shower} from './gifts.js'
const $=id=>document.getElementById(id), demo=location.pathname.startsWith('/demo')||new URLSearchParams(location.search).has('demo')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(61,1,.08,1800),renderer=new T.WebGLRenderer({antialias:true})
document.body.prepend(renderer.domElement)
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:58;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
scene.fog=new T.FogExp2(0xb4c4d2,.00195)
scene.add(new T.HemisphereLight(0xfffaff,0x998888,1.6))
const sun=new T.DirectionalLight(0xffe2bd,2.45);scene.add(sun,sun.target)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:170});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025
let seed=37
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function texture(w,h,paint){const a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'),w,h);const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const sky=texture(2048,1024,(c,w,h)=>{let g=c.createLinearGradient(0,150,0,535);['#1c5396','#529ed6','#abdaed','#ffe3bc','#ffa16e'].forEach((v,i)=>g.addColorStop([0,.48,.78,.91,1][i],v));c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<240;i++){c.fillStyle='#fff0db13';c.beginPath();c.ellipse(rnd()*w,330+rnd()*151,rnd()*98,rnd()*4,-.06,0,7);c.fill()}})
sky.mapping=T.EquirectangularReflectionMapping;scene.background=sky;scene.environment=sky;scene.environmentIntensity=.72
const V=T.Vector3,up=new V(0,1,0)
const curve=new T.CatmullRomCurve3([[0,0,0],[0,0,-270],[120,0,-440],[390,0,-460],[520,0,-285],[420,0,-45],[540,0,170],[350,0,320],[80,0,300],[0,0,180]].map(p=>new V(...p)),true)
curve.arcLengthDivisions=3000
const length=curve.getLength()
function frame(s){let t=(s/length%1+1)%1;let d=curve.getTangentAt(t);return {position:curve.getPointAt(t),rotation:new T.Quaternion().setFromAxisAngle(up,Math.atan2(-d.x,-d.z)),road:14}}
function point(f,x,y=0,z=0){return new V(x,y,z).applyQuaternion(f.rotation).add(f.position)}
const cache=new Map()
function material(color){if(typeof color==='object')return color;if(!cache.has(color))cache.set(color,new T.MeshStandardMaterial({color}));return cache.get(color)}
function mesh(parent,geo,col,x=0,y=0,z=0){const m=new T.Mesh(geo,material(col));m.position.set(x,y,z);parent.add(m);m.castShadow=true;m.receiveShadow=true;return m}
function block(parent,c,x,y,z,a,b,d){return mesh(parent,new T.BoxGeometry(a,b,d),c,x,y,z)}
const roadTex=texture(1024,1024,(c,w,h)=>{const im=c.createImageData(w,h);for(let i=0;i<w*h;i++){let x=i%w/w,n=76+rnd()*32-14*Math.exp(-((Math.abs(x-.5)-.11)**2)*600);im.data.set([n,n+1,n+5,255],4*i)}c.putImageData(im,0,0);for(let i=0;i<200;i++){c.fillStyle='#0b101607';c.fillRect(rnd()*w,rnd()*h,1+rnd()*5,300)}})
function ribbon(a,b,y,col,reps=1){const pos=[],uv=[],idx=[];for(let i=0;i<=1200;i++){let f=frame(length*i/1200);for(const x of [a,b]){pos.push(...point(f,x,y).toArray());uv.push(x===a?0:1,i/1200*reps)}let k=i*2;if(i)idx.push(k-2,k-1,k,k,k-1,k+1)}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();mesh(scene,geo,col).castShadow=false}
ribbon(-8,8,0,new T.MeshStandardMaterial({map:roadTex}),Math.round(length/16))
const kerb=texture(32,128,c=>{c.fillStyle='#ea3027';c.fillRect(0,0,32,64);c.fillStyle='#fff';c.fillRect(0,64,32,64)})
for(const side of [-1,1]){let e=side*7;ribbon(e-.09,e+.09,.014,0xffffff);ribbon(Math.min(e,8*side),Math.max(e,8*side),.01,new T.MeshStandardMaterial({map:kerb}),Math.round(length/4))}
block(scene,0x708849,200,-.17,0,3000,.3,3000).castShadow=false
const batches=new Map()
function instance(shape,color,f,x,y,z,w,h,d){const key=shape+color;if(!batches.has(key))batches.set(key,{shape,color,list:[]});batches.get(key).list.push(new T.Matrix4().compose(point(f,x,y,z),f.rotation,new V(w,h,d)))}
for(let i=0;i<720;i++){const f=frame(i*length/720)
for(const side of [-1,1]){
 const box=(color,x,y,w,h,d)=>instance('box',color,f,side*x,y,0,w,h,d)
 box(i%12<4?0xf44726:0xe3e5e6,10,.52,.45,1.1,length/720+.13)
 box(0x343f49,10,2.1,.09,2.2,.1);box(0x56626b,10,3.2,.055,.06,3.55)
 if(i<39||i>703){
 for(let j=0;j<8;j++){box(0x263544,14+j,1+j*.55,1.1,.7,3.5);for(let p=0;p<5;p++)instance('box',[0xece8da,0xff521f,0x142038,0x238bbb][Math.floor(rnd()*4)],f,side*(14+j),1.7+j*.55,p*.61-1.2,.42,.65,.44)}
 box(0x455263,17,8,13,.22,3.55);box(0x354252,22,4,.29,8,.26)
 }else for(let j=0;j<4;j++){const x=side*(15+rnd()*39),h=4+rnd()*15;instance('pine',j%2?0x214e3c:0x315e46,f,x,h*.46,0,h*.24,h,h*.24)}
}}
for(let i=0;i<100;i++){let a=i*.06283,h=65+rnd()*125;instance('hill',i%2?0x566880:0x637688,{position:new V(240+Math.cos(a)*950,0,Math.sin(a)*950),rotation:new T.Quaternion()},0,0,0,180+rnd()*170,h,245)}
for(const {shape,color,list} of batches.values()){let m=new T.InstancedMesh(shape==='box'?new T.BoxGeometry():new T.ConeGeometry(1,shape==='hill'?2:1,7),material(color),list.length);list.forEach((v,i)=>m.setMatrixAt(i,v));scene.add(m)}
const sign=texture(1024,128,c=>{c.fillStyle='#101927';c.fillRect(0,0,1024,128);c.fillStyle='#ff4c27';c.fillRect(0,117,1024,11);c.font='italic 900 78px Arial';c.fillStyle='white';c.textAlign='center';c.fillText('///   APEX RUN',512,91)})
for(let i=0;i<5;i++){let f=frame(58+i*length/5),g=new T.Group();scene.add(g);g.position.copy(f.position);g.quaternion.copy(f.rotation);for(const x of [-9,9])block(g,0x222937,x,3,0,.46,6,.55);block(g,new T.MeshStandardMaterial({map:sign}),0,6.5,0,19,2.3,.5)}
const car=new T.Group();scene.add(car)
const red=new T.MeshPhysicalMaterial({color:0xed1c14,metalness:.38,roughness:.22,clearcoat:1}),black=0x101319
const part=(...args)=>block(car,...args)
part(black,0,.135,.18,1.59,.09,3.7)
function hull(rows,col){const pts=[],ix=[];rows.forEach(([z,w,h,base],i)=>{for(let k=0;k<16;k++){let a=k*Math.PI/8;pts.push(w*Math.sin(a),base+h*(1+Math.cos(a))/2,z);if(i){let p=i*16+k,q=i*16+(k+1)%16;ix.push(p-16,q-16,p,p,q-16,q)}}});let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ix);g.computeVertexNormals();mesh(car,g,col)}
hull([[-2.55,.09,.05,.24],[-1.2,.26,.39,.23],[-.65,.36,.47,.18],[0,.42,.47,.18],[.5,.39,.88,.18],[1.5,.21,.49,.18],[2,.1,.24,.18]],red)
part(black,0,.19,-2.38,1.88,.08,.42)
for(const side of [-1,1]){
 const pod=mesh(car,new T.SphereGeometry(1,24,16),red,side*.445,.385,.42);pod.scale.set(.37,.25,1.22)
 part(black,side*.92,.25,-2.38,.04,.21,.55)
 part(red,side*.58,.67,-.48,.23,.105,.14)
 for(const z of [-1.65,1.56]){
 const w=z>0?.42:.33
 const tire=mesh(car,new T.CylinderGeometry(.364,.364,w,48),new T.MeshStandardMaterial({color:0x141519,roughness:.66}),side*.89,.364,z);tire.rotation.z=Math.PI/2
 for(const k of [-1,1]){const x=side*.89+k*w/2
 const ring=mesh(car,new T.TorusGeometry(.3,.013,8,48),0xffc922,x,.364,z);ring.rotation.y=Math.PI/2
 mesh(car,new T.CylinderGeometry(.23,.23,.014,32),0x34363b,x,.364,z).rotation.z=Math.PI/2}
 for(const j of [-1,1])part(black,side*.48,.35,z+.21*j,.92,.045,.065).rotation.y=side*j*.47
 }
 part(red,side*.76,.77,1.99,.045,.53,.52)
 part(black,side*.19,.5,1.94,.035,.8,.15)
}
part(black,0,.76,1.98,1.49,.09,.46);part(red,0,.96,2.08,1.52,.16,.24)
const logo=texture(512,64,c=>{c.fillStyle='#bd100c';c.fillRect(0,0,512,64);c.fillStyle='white';c.font='italic 900 48px Arial';c.textAlign='center';c.fillText('A P E X',256,51)})
mesh(car,new T.PlaneGeometry(1.49,.16),new T.MeshBasicMaterial({map:logo}),0,.96,2.205)
part(new T.MeshBasicMaterial({color:0xff2700}),0,.29,2.12,.12,.14,.05)
mesh(car,new T.SphereGeometry(.19,32,18),0xffcf22,0,.79,.05)
mesh(car,new T.TorusGeometry(.37,.031,8,40),black,0,.89,-.09).rotation.x=1.57
part(black,0,.74,-.45,.044,.31,.05)
part(black,0,1.08,.57,.32,.058,.13)
let running=false,s=0,x=0,steer=0,clock=performance.now(),audio,osc,gain,started=false
const keys=new Set()
function pause(){running=false;keys.clear();$('go').textContent='Resume drive →';$('start').hidden=$('credits').hidden=false;$('pad').hidden=$('speed').hidden=true;if(gain)gain.gain.value=0}
function play(){running=true;started=true;clock=performance.now();$('start').hidden=$('credits').hidden=$('wish').hidden=true;$('pad').hidden=$('speed').hidden=false
 if(!audio&&window.AudioContext){audio=new AudioContext();osc=audio.createOscillator();gain=audio.createGain();gain.gain.value=0;osc.type='triangle';osc.connect(gain).connect(audio.destination);osc.start()}
 audio?.resume()}
$('go').onclick=$('back').onclick=play;$('pause').onclick=pause
onkeydown=e=>{if(e.repeat)return;if(e.code==='KeyP'&&$('wish').hidden){running?pause():play();return}keys.add(e.code)}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{if(running)pause()}
document.querySelectorAll('[data-key]').forEach(el=>{el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys.add(el.dataset.key)};el.onlostpointercapture=()=>keys.delete(el.dataset.key)})
const check=gate(scene,frame,(lane,color)=>{running=false;keys.clear();if(gain)gain.gain.value=0;$('pad').hidden=$('speed').hidden=true;$('wish').hidden=false;$('wish').dataset.lane=lane;shower(lane,color)},demo)
const held=(a,b)=>keys.has(a)||keys.has(b)
function render(now){
 const dt=Math.max(0,Math.min(.18,(now-clock)/1000));clock=now
 if(running){
 const brake=held('KeyS','ArrowDown'),gas=held('KeyW','ArrowUp')
 sim.step(dt,{throttle:brake?0:gas?1:sim.vxMs<28?.53:.04,brake:brake?1:0,analogSteer:0})
 if(sim.vxMs<0||sim.sMeters>18000)sim.teleportToDistance(1000,Math.max(0,sim.vxMs))
 const v=Math.max(0,sim.vxMs),ds=v*dt;s+=ds
 steer+=((Number(held('KeyD','ArrowRight'))-Number(held('KeyA','ArrowLeft')))-steer)*(1-Math.exp(-12*dt))
 x=T.MathUtils.clamp(x+steer*Math.min(7,v*.28)*dt,-5.92,5.92)
 $('speed').innerHTML=Math.round(v*3.6)+' <small>KM/H</small>'
 $('lap').textContent='LAP '+(1+Math.floor(s/length))+'  /  '+(s%length/1000).toFixed(2)+' KM'
 if(gain){osc.frequency.value=sim.telemetry.rpm/32;gain.gain.value=gas?.045:.023}
 check(s,ds,v,x)
 }
 const f=frame(s);car.position.copy(point(f,x));car.quaternion.copy(f.rotation);car.rotateY(-steer*.09)
 cam.position.copy(point(f,x*.9,started?2.52:1.68,started?7.45:6.25));cam.lookAt(point(frame(s+(started?12:5)),x,.48))
 sun.position.copy(car.position).add(new V(-45,38,-30));sun.target.position.copy(car.position)
 renderer.render(scene,cam)
 if(running)requestAnimationFrame(render);else idle=true
}
let idle=false
function wake(){if(idle){idle=false;requestAnimationFrame(render)}}
document.addEventListener('click',wake);addEventListener('keydown',wake);addEventListener('resize',wake)
render(clock)
