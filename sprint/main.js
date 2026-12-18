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
scene.fog=new T.FogExp2(0xb4c4d2,.00078)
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
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
$('go').disabled=true
$('go').textContent='Loading RISE GP…'
const car=new T.Group();scene.add(car)
const wheels=[]
let trackData,length
function frame(s){
 const samples=trackData.samples,n=samples.length,u=((s%length+length)%length)*n/length,i=Math.floor(u)%n,k=u-Math.floor(u),a=samples[i],b=samples[(i+1)%n]
 const blend=key=>new V(...a[key]).lerp(new V(...b[key]),k)
 const dir=blend('t').normalize(),right=dir.clone().cross(up).normalize().applyAxisAngle(dir,a.b+(b.b-a.b)*k)
 const rotation=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right,right.clone().cross(dir),dir.clone().negate()))
 return {position:blend('p'),rotation,road:a.w+(b.w-a.w)*k}
}
function point(f,x,y=0,z=0){return new V(x,y,z).applyQuaternion(f.rotation).add(f.position)}
async function load(){
 const older=new URLSearchParams(location.search).get('car')==='25'
 const [data,track,body]=await Promise.all([fetch('/gp/old-track_data.json').then(r=>r.json()),loader.loadAsync('/gp/old-rwanda_official.glb'),loader.loadAsync(older?'/gp/lc25.glb':'/gp/old-f12026.glb')])
 trackData=data;length=data.metadata.lengthMeters
 track.scene.traverse(m=>{if(m.name.includes("Collider")||m.material?.name==="Collider_Hidden")m.visible=false;else if(m.isMesh)m.receiveShadow=true})
 scene.add(track.scene)
 body.scene.rotation.y=Math.PI
 body.scene.traverse(m=>{
 if(/^WHEEL_(LF|RF|LR|RR)$/.test(m.name))wheels.push(m)
 if(!m.isMesh)return
 m.castShadow=true
 const paint={EXT_PAINT_PRIMARY:0xe8120c,EXT_PAINT_SECONDARY:0x11131b,EXT_PAINT_ACCENT:0xffc043}
 if(paint[m.material.name])m.material.color.set(paint[m.material.name])
 })
 car.add(body.scene)
 render(performance.now())
 $('go').textContent='Start drive →';$('go').disabled=false
}
let running=false,s=0,x=0,steer=0,clock=performance.now(),audio,osc,gain,started=false
const keys=new Set()
function pause(){running=false;keys.clear();$('go').textContent='Resume drive →';$('start').hidden=$('credits').hidden=false;$('pad').hidden=$('speed').hidden=true;if(gain)gain.gain.value=0}
function play(){running=true;started=true;clock=performance.now();$('start').hidden=$('credits').hidden=$('wish').hidden=true;$('pad').hidden=$('speed').hidden=false
 if(!audio&&window.AudioContext){audio=new AudioContext();osc=audio.createOscillator();gain=audio.createGain();gain.gain.value=0;osc.type='triangle';osc.connect(gain).connect(audio.destination);osc.start()}
 audio?.resume()}
$('go').onclick=$('back').onclick=play;$('pause').onclick=pause
onkeydown=e=>{if(!trackData||e.repeat)return;if(e.code==='KeyP'&&$('wish').hidden){running?pause():play();return}keys.add(e.code)}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{if(running)pause()}
document.querySelectorAll('[data-key]').forEach(el=>{el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys.add(el.dataset.key)};el.onlostpointercapture=()=>keys.delete(el.dataset.key)})
const check=gate(scene,frame,(lane,color)=>{running=false;keys.clear();if(gain)gain.gain.value=0;$('pad').hidden=$('speed').hidden=true;$('wish').hidden=false;$('wish').dataset.lane=lane;shower(lane,color)},demo)
const held=(a,b)=>keys.has(a)||keys.has(b)
function render(now){
 if(!trackData)return;const dt=Math.max(0,Math.min(.18,(now-clock)/1000));clock=now
 if(running){
 const brake=held('KeyS','ArrowDown'),gas=held('KeyW','ArrowUp')
 sim.step(dt,{throttle:brake?0:gas?1:sim.vxMs<28?.53:.04,brake:brake?1:0,analogSteer:0})
 if(sim.vxMs<0||sim.sMeters>18000)sim.teleportToDistance(1000,Math.max(0,sim.vxMs))
 const v=Math.max(0,sim.vxMs),ds=v*dt;s+=ds;for(const w of wheels)w.rotateX(ds/.36)
 steer+=((Number(held('KeyD','ArrowRight'))-Number(held('KeyA','ArrowLeft')))-steer)*(1-Math.exp(-12*dt))
 x=T.MathUtils.clamp(x+steer*Math.min(7,v*.28)*dt,-5,5)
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
load().catch(error=>{console.error(error);$('go').textContent='Retry loading';$('go').disabled=false;$('go').onclick=()=>location.reload()})
