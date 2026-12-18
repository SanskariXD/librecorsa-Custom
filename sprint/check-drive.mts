import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {getActiveTrackData,setActiveTrack} from '../src/lib/track-data'
import {F1Physics2026} from '../src/lib/f1-physics-2026'
import {birthdayGate} from '../src/lib/birthday-gate'
const original=Date.now
let now=0,wishes=0
Object.assign(globalThis,{window:{location:{search:''},setTimeout(){}},innerWidth:900,innerHeight:600,requestAnimationFrame(){},document:{body:{append(el){assert.equal(el.textContent,'happy birthday Krishna prajwal');wishes++},appendChild(){}},createElement(){return {style:{},setAttribute(){},getContext(){return {}}}}}})
for(const id of ['rwanda_official_short','rwanda_official']){
 setActiveTrack(id,JSON.parse(readFileSync('public/tracks/'+id+'/track_data.json','utf8')))
 const track=getActiveTrackData(),sim=new F1Physics2026(track)
 const scene=new Scene(),tick=birthdayGate(scene,track)
 for (const at of ['2026-12-18T09:00:00.000Z','2026-12-18T12:30:00.000Z']){
 sim.resetToStartGrid(false)
 const start=sim.sMeters
 Date.now=()=>now
 now=Date.parse(at)-1
 tick(start,0,0);assert.equal(scene.children.length,0)
 now++
 tick(start,0,0);assert.equal(scene.children.length,3)
 const center=scene.children[1].position
 assert.ok(center.distanceTo(track.getSampleAtDistance((start+42)%track.totalLengthM).position)<.01)
 const before=wishes
 for(let i=0;i<600&&wishes===before;i++){
 sim.step(1/60,{throttle:1})
 tick(sim.sMeters,sim.vxMs,sim.lateralOffsetM)
 }
 assert.equal(wishes,before+1);assert.equal(scene.children.length,0)
 console.log(id,at,'PASS',start,sim.sMeters,sim.vxMs)
 }
 Date.now=original
}
