"use strict";

let ctx;

let score = 0;
let prob = 0.96;

let basketX = 300;

let timerId;

let basket;
let chick;
let egg1;
let egg2;
let back;

let eggs = [];


// 初期化
window.onload = function () {

  const canvas = document.getElementById("field");

  ctx = canvas.getContext("2d");

  ctx.font = "32px sans-serif";

  // 画像取得
  basket = document.getElementById("basket");
  chick = document.getElementById("chick");
  egg1 = document.getElementById("egg1");
  egg2 = document.getElementById("egg2");
  back = document.getElementById("back");

  // マウス移動
  canvas.onmousemove = function (e) {

    basketX = e.offsetX;
  };

  // ゲーム開始
  timerId = setInterval(tick, 50);
};


// メイン処理
function tick() {

  // 背景
  ctx.clearRect(0, 0, 600, 600);

  ctx.drawImage(back, 0, 0, 600, 600);

  // カゴ
  ctx.drawImage(basket, basketX - 50, 500, 100, 80);

  // タマゴ生成
  if (Math.random() > prob) {

    eggs.push({
      x: Math.random() * 550,
      y: 1
    });
  }

  // キャッチ判定
  let prev = eggs.length;

  eggs = eggs.filter((e) => {

    return (
      e.y < 450 ||
      e.x < basketX - 50 ||
      e.x > basketX + 50
    );
  });

  // スコア
  if (prev !== eggs.length) {

    score++;

    prob -= 0.001;
  }

  // スコア表示
  ctx.fillStyle = "green";

  ctx.fillText("Score : " + score, 380, 50);

  // タマゴ処理
  eggs.forEach((e) => {

    // 落下
    e.y += 5;

    // ニワトリ
    if (e.y < 60) {

      ctx.drawImage(chick, e.x, 10, 50, 50);
    }

    // タマゴ
    else {

      ctx.drawImage(egg1, e.x, e.y, 40, 50);
    }

    // ゲームオーバー
    if (e.y > 550) {

      clearInterval(timerId);

      ctx.fillStyle = "red";

      ctx.fillText("GAME OVER", 180, 300);

      ctx.drawImage(egg2, e.x - 30, 500, 60, 60);
    }
  });
}