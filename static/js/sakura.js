/* 轻量樱花飘落 —— 纯 canvas，无依赖，约 2KB
   想关掉：把 config.toml 里的 customJS 改成 []
   想调密度：改下面的 COUNT
*/
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var COUNT = 24;
  var canvas = document.createElement("canvas");
  canvas.id = "sakura-canvas";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var W, H, petals = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function rand(a, b) { return a + Math.random() * (b - a); }

  function makePetal() {
    return {
      x: rand(0, W),
      y: rand(-H, 0),
      r: rand(3, 7),          // 花瓣大小
      vy: rand(0.4, 1.2),     // 下落速度
      vx: rand(-0.4, 0.4),    // 左右飘
      a: rand(0, Math.PI * 2),
      va: rand(-0.02, 0.02),  // 自转
      alpha: rand(0.35, 0.8)
    };
  }

  for (var i = 0; i < COUNT; i++) petals.push(makePetal());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.a) * 0.6;
      p.a += p.va;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = "#f3b7cc";
      ctx.beginPath();
      // 花瓣形状：椭圆稍微压扁
      ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (p.y > H + 20 || p.x < -40 || p.x > W + 40) {
        petals[i] = makePetal();
        petals[i].y = -20;
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
