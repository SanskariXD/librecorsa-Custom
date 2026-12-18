import * as T from 'three'
export const due=Date.parse('2026-12-18T14:30:00+05:30')
export const evening=Date.parse('2026-12-18T18:00:00+05:30')
const end=Date.parse('2026-12-19T00:00:00+05:30')
const colors=[0xe8193b,0x1570fa,0x963bdd]
function gift(color,w){
 const group=new T.Group()
 const gold=new T.MeshStandardMaterial({color:0xffcd42,metalness:.32,roughness:.29})
 const paper=new T.MeshStandardMaterial({color,roughness:.36})
 function add(geo,mat,y){const m=new T.Mesh(geo,mat);m.position.y=y;m.castShadow=true;group.add(m);return m}
 add(new T.BoxGeometry(.94,.76,.77),paper,.38)
 add(new T.BoxGeometry(1,.15,.83),paper,.795)
 add(new T.BoxGeometry(.145,.88,.84),gold,.44)
 add(new T.BoxGeometry(1.01,.88,.14),gold,.44)
 for(const side of [-1,1]){
 const path=new T.CatmullRomCurve3([[0,.88,0],[.25*side,1.09,0],[.32*side,.96,0],[0,.88,0]].map(v=>new T.Vector3(...v)))
 add(new T.TubeGeometry(path,24,.044,8,false),gold,0)
 }
 group.scale.setScalar(w);return group
}
function dispose(boxes,scene){
 boxes.forEach(g=>{scene.remove(g);g.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})})
}
export function gate(scene,sample,celebrate,demo=false){
 let boxes,remaining,done=false,width,active
 return (distance,advance,speed,lateral,time=Date.now())=>{
 const slot=demo?'demo':time<due||time>=end?null:time<evening?due:evening
 if(slot!==active){
   if(boxes)dispose(boxes,scene)
   boxes=undefined
   active=slot
   done=false
   if(slot&&!demo)try{done=sessionStorage.getItem('apex:gift:'+slot)==='hit'}catch{}
 }
 if(!slot||done)return
 if(!boxes){
 remaining=Math.max(42,Math.min(215,speed*3.6))
 const {position,rotation,road}=sample(distance+remaining)
 width=road/3
 boxes=colors.map((c,i)=>{const g=gift(c,width);g.quaternion.copy(rotation);g.position.copy(position);g.translateX((i-1)*width);scene.add(g);g.updateMatrixWorld(true);return g})
 return
 }
 // Re-arm after returning to the grid or missing the row via runoff.
 if(Math.abs(advance)>55 || remaining-advance<-60 || remaining-advance>310 || (remaining-advance<=3.3 && Math.abs(lateral)>width*1.5+1)){
   dispose(boxes,scene);boxes=undefined;return
 }
 remaining-=advance
 if(remaining>3.3)return
 done=true
 if(!demo)try{sessionStorage.setItem("apex:gift:"+slot,"hit")}catch{}
 const lane=lateral<-width/2?0:lateral>width/2?2:1
 dispose(boxes,scene)
 boxes=undefined
 celebrate(lane,colors[lane])
 }
}
export function shower(lane,color){
 const canvas=document.createElement('canvas')
 canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10001;pointer-events:none'
 document.body.appendChild(canvas)
 const w=canvas.width=innerWidth,h=canvas.height=innerHeight,c=canvas.getContext('2d')
 const palette=['#'+color.toString(16).padStart(6,'0'),'#ffca29','#fff','#ff4777','#52eaff','#73faaa']
 const bits=Array.from({length:410},(_,i)=>({x:i<230?w*(.5+.26*(lane-1)):i%2?w:0,y:i<230?h*.62:h,vx:(Math.random()-.5)*w*1.25,vy:-(.55+Math.random()*1.6)*h,delay:i<230?0:.36+Math.random()*.7,r:Math.random()*6}))
 const start=performance.now()
 function draw(now){const age=(now-start)/1000;c.clearRect(0,0,w,h)
 bits.forEach((b,i)=>{const t=age-b.delay;if(t<0)return;c.setTransform(1,0,0,1,b.x+b.vx*t/(1+.6*t),b.y+b.vy*t+.76*h*t*t);c.rotate(t*7+b.r);c.fillStyle=palette[i<115?0:i%6];c.fillRect(-5,-3,12,7*Math.cos(t*11+b.r))})
 c.resetTransform();if(age<4.5)requestAnimationFrame(draw);else canvas.remove()}
 requestAnimationFrame(draw)
}
