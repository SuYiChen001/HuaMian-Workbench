'use strict';
(function huamianWorkbenchLayout() {
  const sidebar = document.querySelector('.sidebar');
  const stage = document.getElementById('cc-live-ai-stage');

  if (stage) {
    stage.dataset.hmCollapsed = 'true';
  }

  if (sidebar && !sidebar.querySelector('.hm-bar-actions')) {
    const bar = document.createElement('div');
    bar.className = 'hm-bar-actions';

    if (stage) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'hm-topo-toggle';
      toggle.id = 'hm-topo-toggle';
      toggle.textContent = '[ 实时遥测 ]';
      toggle.addEventListener('click', () => {
        const collapsed = stage.dataset.hmCollapsed !== 'false';
        stage.dataset.hmCollapsed = collapsed ? 'false' : 'true';
        toggle.textContent = collapsed ? '[ 收起遥测 ]' : '[ 实时遥测 ]';
      });
      bar.append(toggle);
    }

    const link = document.createElement('a');
    link.className = 'hm-bar-link';
    link.href = 'https://huamianapi.top/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'huamianapi.top ↗';
    bar.append(link);

    sidebar.append(bar);
  }

  // Ultra-Vivid 60fps Bidirectional Vertical Hacker Data-Stream Backdrop (UP & DOWN)
  if (!document.getElementById('hm-stream-canvas')) {
    const canvas = document.createElement('canvas');
    canvas.id = 'hm-stream-canvas';
    canvas.className = 'hm-stream-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const glyphs = '0123456789ABCDEF01><|#/%'.split('');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let streams = [];
    const colSpacing = 13;

    function makeStream(x, idx, initial, layer) {
      const dir = (idx + layer) % 2 === 0 ? 1 : -1; // 50% DOWN (+1), 50% UP (-1)
      const isFast = layer === 1;
      const len = isFast
        ? 170 + ((idx * 43) % 220)
        : 115 + ((idx * 31) % 155);
      const speed = isFast
        ? 6.2 + ((idx * 19) % 22) * 0.25
        : 3.4 + ((idx * 17) % 18) * 0.18;
      const palette = idx % 5 === 0
        ? { r: 45, g: 212, b: 191 }    // cyber teal
        : idx % 9 === 0
          ? { r: 245, g: 158, b: 11 }  // subtle amber packet
          : idx % 6 === 0
            ? { r: 226, g: 232, b: 240 } // ice white
            : { r: 56, g: 189, b: 248 }; // electric cyan
      const y = initial
        ? ((idx * 131 + layer * 317) % (height + len * 2)) - len
        : (dir === 1 ? -len - Math.random() * 110 : height + len + Math.random() * 110);
      const charCount = Math.max(7, Math.floor(len / 14));
      const chars = Array.from({ length: charCount }, (_, j) => glyphs[(idx * 5 + j * 3 + layer) % glyphs.length]);
      return { x, y, dir, len, speed, palette, chars, layer, tick: idx % 6 };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.ceil(width / colSpacing);
      streams = [];
      for (let i = 0; i < count; i += 1) {
        const x = i * colSpacing + 6;
        streams.push(makeStream(x, i, true, 0));
        if (i % 2 === 0) {
          streams.push(makeStream(x + 3, i + count, true, 1));
        }
      }
    }

    function drawFrame(advance) {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '700 12px "JetBrains Mono", "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';

      for (let i = 0; i < streams.length; i += 1) {
        const s = streams[i];
        if (advance) {
          s.y += s.dir * s.speed;
          s.tick += 1;
          if (s.tick % 3 === 0) {
            const slot = ((s.tick / 3) % s.chars.length) | 0;
            s.chars[slot] = glyphs[(Math.random() * glyphs.length) | 0];
          }
          if (s.dir === 1 && s.y - s.len > height + 30) {
            streams[i] = makeStream(s.x, i + 13, false, s.layer);
            streams[i].dir = 1;
            continue;
          }
          if (s.dir === -1 && s.y + s.len < -30) {
            streams[i] = makeStream(s.x, i + 19, false, s.layer);
            streams[i].dir = -1;
            continue;
          }
        }

        const { r, g, b } = s.palette;
        const headY = s.y;
        const tailY = s.y - s.dir * s.len;

        // Pass 1: Soft outer luminous halo on foreground fast streams (zero shadowBlur overhead)
        if (s.layer === 1) {
          const halo = ctx.createLinearGradient(s.x, tailY, s.x, headY);
          halo.addColorStop(0, `rgba(${r},${g},${b},0)`);
          halo.addColorStop(0.65, `rgba(${r},${g},${b},0.16)`);
          halo.addColorStop(1, `rgba(${r},${g},${b},0.34)`);
          ctx.strokeStyle = halo;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(s.x, tailY);
          ctx.lineTo(s.x, headY);
          ctx.stroke();
        }

        // Pass 2: Sharp glowing core beam
        const grad = ctx.createLinearGradient(s.x, tailY, s.x, headY);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.40, `rgba(${r},${g},${b},${s.layer === 1 ? '0.36' : '0.26'})`);
        grad.addColorStop(0.86, `rgba(${r},${g},${b},${s.layer === 1 ? '0.88' : '0.62'})`);
        grad.addColorStop(1, 'rgba(248,250,252,0.98)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.layer === 1 ? 2.1 : 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, tailY);
        ctx.lineTo(s.x, headY);
        ctx.stroke();

        // Glowing leading data head
        const hs = s.layer === 1 ? 4 : 3;
        ctx.fillStyle = 'rgba(248,250,252,0.96)';
        ctx.fillRect(s.x - hs / 2, headY - hs / 2, hs, hs);

        // Crisp monospace hex data characters streaming vertically
        for (let k = 0; k < s.chars.length; k += 1) {
          const cy = headY - s.dir * (k * 14 + 9);
          if (cy < -14 || cy > height + 14) continue;
          const fade = Math.max(0, 1 - k / s.chars.length);
          const alpha = k === 0
            ? (s.layer === 1 ? 0.94 : 0.78)
            : fade * (s.layer === 1 ? 0.58 : 0.42);
          ctx.fillStyle = k === 0
            ? `rgba(248,250,252,${alpha.toFixed(2)})`
            : `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
          ctx.fillText(s.chars[k], s.x, cy);
        }
      }
    }

    resize();
    window.addEventListener('resize', resize);
    drawFrame(false);

    if (!reduced) {
      let last = 0;
      const tick = (ts) => {
        if (!document.hidden && document.body.dataset.theme !== 'v5-light' && ts - last >= 16) {
          last = ts;
          drawFrame(true);
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    }
  }
})();
