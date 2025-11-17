import k from "../context/kaplay";
import makeMotoBug from "../entities/motobug";
import makeRing from "../entities/ring";
import makeSonic from "../entities/sonic";

export default function game() {
  k.setGravity(3100);
  const citySfx = k.play("city", { volume: 0.2, loop: true });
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

  let score = 0;
  let scoreMultiplier = 0;
  const scoreText = k.add([
    k.text("SCORE : 0", { font: "mania", size: 70 }),
    k.pos(20, 20),
  ]);

  //   sonic
  const sonic = makeSonic(k.vec2(200, 745));
  sonic.setControls();
  sonic.setEvents();
  sonic.onCollide("enemy", (enemy) => {
    if (!sonic.isGrounded()) {
      k.play("destroy", { volume: 0.5 });
      k.play("hyper-ring", { volume: 0.5 });
      k.destroy(enemy);
      sonic.play("jump");
      sonic.jump();
      scoreMultiplier += 1;
      score += 10 * scoreMultiplier;
      scoreText.text = `SCORE :${score}`;
      if (scoreMultiplier === 1) {
        if (sonic.ringCollectUI) {
          sonic.ringCollectUI.text = "+10";
          k.wait(1, () => {
            if (sonic.ringCollectUI) {
              sonic.ringCollectUI.text = "";
            }
          });
        }
      } else if (scoreMultiplier > 1) {
        if (sonic.ringCollectUI) {
          sonic.ringCollectUI.text = `+ ${scoreMultiplier * 10}`;
          k.wait(1, () => {
            if (sonic.ringCollectUI) {
              sonic.ringCollectUI.text = "";
            }
          });
        }
      }
      return;
    }

    k.play("hurt", { volume: 0.5 });
    k.setData("current-score", score);
    k.go("gameover", {
      citySfx,
    });
  });

  sonic.onCollide("ring", (ring) => {
    k.play("ring", { volume: 0.5 });
    k.destroy(ring);
    score++;
    scoreText.text = `SCORE :${score}`;
    if (sonic.ringCollectUI) {
      sonic.ringCollectUI.text = "+1";
      k.wait(1, () => {
        if (sonic.ringCollectUI) {
          sonic.ringCollectUI.text = "";
        }
      });
    }
  });

  let gameSpeed = 300;
  k.loop(1, () => {
    if (gameSpeed >= 10000) {
      return;
    }
    gameSpeed += 40;
  });

  //  spawn bugs
  const spawnMotoBug = () => {
    const motoBug = makeMotoBug(k.vec2(1920, 773));
    motoBug.onUpdate(() => {
      if (gameSpeed < 3000) {
        motoBug.move(-(gameSpeed + 300), 0);
        return;
      }
      motoBug.move(-gameSpeed, 0);
    });

    motoBug.onExitScreen(() => {
      if (motoBug.pos.x < 0) {
        k.destroy(motoBug);
      }
    });

    const waitTime = k.rand(0.5, 2.5);
    k.wait(waitTime, spawnMotoBug);
  };
  spawnMotoBug();
  //  spawn ring
  const spawnRing = () => {
    const ring = makeRing(k.vec2(1920, 745));
    ring.onUpdate(() => {
      ring.move(-gameSpeed, 0);
    });
    ring.onExitScreen(() => {
      if (ring.pos.x < 0) {
        k.destroy(ring);
      }
    });

    const waitTime = k.rand(0.5, 2.5);
    k.wait(waitTime, spawnRing);
  };
  spawnRing();

  k.add([
    k.rect(1920, 300),
    k.opacity(0),
    k.area(),
    k.pos(0, 832),
    k.body({ isStatic: true }),
  ]);

  k.onUpdate(() => {
    if (sonic.isGrounded()) {
      scoreMultiplier = 0;
    }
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

    platforms[0].move(-gameSpeed, 0);
    platforms[1].moveTo(platforms[0].pos.x + platforms[1].width * 4, 450);
  });
}
