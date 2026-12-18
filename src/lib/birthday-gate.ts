import * as THREE from "three";
import type { BuiltTrackData } from "./track-data";
import { gate, shower, due } from "../../sprint/gifts.js";

/** Single-player only. Use the circuit's actual cross-section and signed lap distance. */
export function birthdayGate(scene: THREE.Scene, track: BuiltTrackData) {
  const demo = new URLSearchParams(window.location.search).get("demo") === "1";
  let previous: number | undefined;
  const tick = gate(scene, (s: number) => {
    const p = track.getSampleAtDistance(s % track.totalLengthM);
    const rotation = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(p.binormal, p.normal, p.tangent.clone().negate())
    );
    return {position:p.position, rotation, road:p.width};
  }, (lane: number, color: number) => {
    const wish = document.createElement("div");
    wish.textContent = "happy birthday Krishna prajwal";
    wish.setAttribute("role","status");
    wish.style.cssText = "position:fixed;inset:0 0 auto;height:41%;display:grid;place-items:center;z-index:10000;color:#fff;text-shadow:0 3px 16px #0009;font:italic 950 min(8vw,14vh,128px)/1.06 Arial;letter-spacing:-.04em;text-wrap:balance;padding-inline:7vw;background:linear-gradient(#080d19df,#080d19bb 63%,transparent);text-align:center;pointer-events:none";
    wish.animate?.([{opacity:0,transform:"translateY(-18px)"},{opacity:1,transform:"none",offset:.04},{opacity:1,offset:.92},{opacity:0}],{duration:8500,fill:"forwards"});
    document.body.append(wish);
    shower(lane,color);
    window.setTimeout(() => wish.remove(), 8500);
  }, demo);
  return (s: number, speed: number, offset: number) => {
    if (!demo && Date.now() < due) return;
    const length = track.totalLengthM;
    const delta = previous === undefined ? 0 : ((s - previous + 1.5 * length) % length) - length / 2;
    previous = s;
    tick(s, delta, Math.max(0, speed), offset);
  };
}
