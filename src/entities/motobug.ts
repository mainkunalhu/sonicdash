import k from "../context/kaplay";
import type { Vec2 } from "kaplay";

export default function makeMotoBug(pos: Vec2) {
  return k.add([
    k.sprite("motobug", { anim: "run" }),
    k.scale(4),
    k.area({ shape: new k.Rect(k.vec2(-5, 0), 32, 32) }),
    k.anchor("center"),
    k.pos(pos),
    k.offscreen(),
    "enemy",
  ]);
}
