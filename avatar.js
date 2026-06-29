(function () {
  function fallbackAvatar(ctx, vw, vh) {
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(0, 0, vw, vh);

    const cx = vw / 2;
    const head = Math.max(1, vw / 64 * 26);
    const headY = Math.max(0, vh / 80 * 10);
    const cy = headY + head / 2;

    ctx.fillStyle = '#7a7a95';
    ctx.beginPath();
    ctx.roundRect(cx - head / 2, headY, head, head, Math.max(0.01, head * 0.25));
    ctx.fill();

    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(cx - head / 5, cy - head / 8, Math.max(0.01, head / 8), 0, Math.PI * 2);
    ctx.arc(cx + head / 5, cy - head / 8, Math.max(0.01, head / 8), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3a3a4a';
    ctx.fillRect(cx - head / 2.6, headY + head - Math.max(0.01, head * 0.2), head / 1.3, Math.max(0.01, head * 0.2));

    const bodyY = headY + head + Math.max(0.01, head * 0.75);
    const bw = Math.max(1, vw / 64 * 18);
    const bh = Math.max(1, vh / 80 * 26);
    ctx.fillStyle = '#6c5ce7';
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, bodyY, bw, bh, Math.max(0.01, bw * 0.25));
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.fillRect(cx - bw / 2 - bw * 0.85, bodyY + Math.max(0.01, bh * 0.15), Math.max(1, bw * 0.65), bh);

    const legY = bodyY + bh + Math.max(1, vh / 80 * 10);
    const legW = Math.max(1, bw * 0.7);
    const legH = Math.max(1, bh * 0.95);
    ctx.fillStyle = '#1a1a26';
    ctx.fillRect(cx - bw / 2, legY, legW, legH);
    ctx.fillRect(cx + bw / 2 - legW, legY, legW, legH);
  }

  function drawMinecraftAvatar(ctx, tex, vw, vh) {
    // Draw a proper full-body Minecraft avatar, not a partial skin crop.
    const marginX = Math.max(1, Math.floor(vw / 64 * 6));
    const marginTop = Math.max(1, Math.floor(vh / 80 * 6));
    const scale = Math.max(0.01, Math.min(
      (vw - marginX * 2) / 24,
      (vh - marginTop * 2) / 40
    ));
    const bodyW = Math.floor(24 * scale);
    const bodyH = Math.floor(40 * scale);
    const x = Math.floor((vw - bodyW) / 2);
    const y = Math.floor((vh - bodyH) / 2);
    ctx.imageSmoothingEnabled = false;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // head
    ctx.drawImage(tex, 0, 0, 8, 8, 8, 0, 8, 8);
    // body
    ctx.drawImage(tex, 20, 20, 8, 12, 8, 8, 8, 12);
    // right arm
    ctx.drawImage(tex, 40, 20, 4, 12, 0, 8, 4, 12);
    // left arm
    ctx.drawImage(tex, 32, 52, 4, 12, 20, 8, 4, 12);
    // right leg
    ctx.drawImage(tex, 0, 20, 4, 12, 4, 20, 4, 12);
    // left leg
    ctx.drawImage(tex, 4, 20, 4, 12, 16, 20, 4, 12);

    ctx.restore();
  }

  window.renderMinecraftAvatar = async function (skinSrc, size = 128) {
    const cv = document.createElement('canvas');
    const vw = Math.max(1, Math.floor(60 * (size / 64) + 40));
    const vh = Math.max(1, Math.floor(80 * (size / 64) + 10));
    cv.width = vw;
    cv.height = vh;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, vw, vh);

    if (skinSrc && skinSrc !== 'none') {
      try {
        const img = await new Promise((resolve, reject) => {
          const loaded = new Image();
          loaded.onload = () => resolve(loaded);
          loaded.onerror = () => reject(new Error('skin load failed'));
          loaded.crossOrigin = 'anonymous';
          loaded.src = skinSrc;
        });
        drawMinecraftAvatar(ctx, img, vw, vh);
      } catch {
        fallbackAvatar(ctx, vw, vh);
      }
    } else {
      fallbackAvatar(ctx, vw, vh);
    }

    return cv.toDataURL('image/png');
  };
})();
