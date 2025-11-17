import k from "../context/kaplay";
import makeSonic from "../entities/sonic";

export default function mainMenu() {
  if (!k.getData("best-score")) k.setData("best-score", 0);
  k.onButtonPress("jump", () => k.go("game"));

  // chemical bg
  const bgPieceWidth = 1920;
  const bgPieces = [
    k.add([k.sprite("chemical-bg"), k.pos(0, 0), k.scale(2), k.opacity(0.8)]),
    k.add([
      k.sprite("chemical-bg"),
      k.pos(1920, 0),
      k.scale(2),
      k.opacity(0.8),
    ]),
  ];
  // platforms
  const platformbg = 384;
  const platforms = [
    k.add([k.sprite("platforms"), k.pos(0, 450), k.scale(4)]),
    k.add([k.sprite("platforms"), k.pos(platformbg, 450), k.scale(4)]),
  ];
  //   text
  k.add([
    k.text("SONIC RING RUN", { font: "mania", size: 85 }),
    k.pos(k.center().x, 200),
    k.anchor("center"),
  ]);
  k.add([
    k.text("Press Space/click/touch to Play", { font: "mania", size: 45 }),
    k.pos(k.center().x, k.center().y - 200),
    k.anchor("center"),
  ]);
  //   sonic
  makeSonic(k.vec2(200, 745));

  k.onUpdate(() => {
    // chemical bg
    if (bgPieces[1].pos.x < 0) {
      bgPieces[0].moveTo(bgPieces[1].pos.x + bgPieceWidth * 2, 0);
      const frontBgPiece = bgPieces.shift();

      if (frontBgPiece) {
        bgPieces.push(frontBgPiece);
      }
    }
    bgPieces[0].move(-1000, 0);
    bgPieces[1].moveTo(bgPieces[0].pos.x + bgPieceWidth * 2, 0);
    // platforms
    if (platforms[1].pos.x < 0) {
      platforms[0].moveTo(platforms[1].pos.x + platformbg * 2, 0);
      const frontBgPiece = platforms.shift();

      if (frontBgPiece) {
        platforms.push(frontBgPiece);
      }
    }

    platforms[0].move(-4000, 0);
    platforms[1].moveTo(platforms[0].pos.x + platforms[1].width * 4, 450);
  });
}
