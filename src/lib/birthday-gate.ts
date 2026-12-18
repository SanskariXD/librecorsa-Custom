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
    wish.textContent = "Happy Birthday!";
    wish.setAttribute("role","status");
    wish.style.cssText = "position:fixed;inset:14% 0 auto;z-index:10000;color:#fff;text-shadow:0 4px 24px #141024;font:italic 1000 9vw/1 Arial;text-align:center;pointer-events:none";
    document.body.append(wish);
    shower(lane,color);
    window.setTimeout(() => wish.remove(), 6500);
  }, demo);
  return (s: number, speed: number, offset: number) => {
    if (!demo && Date.now() < due) return;
    const length = track.totalLengthM;
    const delta = previous === undefined ? 0 : ((s - previous + 1.5 * length) % length) - length / 2;
    previous = s;
    tick(s, delta, Math.max(0, speed), offset);
  };
}
