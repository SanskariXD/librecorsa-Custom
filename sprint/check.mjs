import {gate,due,evening} from './gifts.js'
import {Scene,Vector3,Quaternion} from 'three'
import assert from 'node:assert/strict'
assert.equal(new Date(due).toISOString(),"2026-12-18T09:00:00.000Z")
assert.equal(new Date(evening).toISOString(),'2026-12-18T12:30:00.000Z')
for(const demo of [true,false])for(const x of [-5,0,5]){
 const scene=new Scene(), hits=[]
 const tick=gate(scene,()=>({position:new Vector3(),rotation:new Quaternion(),road:14}),i=>hits.push(i),demo)
 tick(0,0,60,x,due-1)
 assert.equal(scene.children.length,demo?3:0)
 tick(0,0,60,x,due)
 assert.equal(scene.children.length,3)
 for(let d=10;d<=210;d+=10)tick(d,10,60,x,due+d*1000/60)
 assert.equal(hits.length,0)
 tick(218,8,60,x,due+3650)
 tick(500,282,60,x,due+7500)
 assert.deepEqual(hits,[Math.sign(x)+1])
 assert.equal(scene.children.length,0)
}
console.log('Passed: IST cutoff, demo, all lanes, high-speed crossings, one-shot')
