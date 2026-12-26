/**
 * Shared 1:1 Hand-Drawn Boiling-Ink A4 Canvas Renderer (1400 x 990 logical units)
 * Faithfully renders every motif from photo-1.jpg in its exact original location,
 * serving both Pok Pok Playroom Mode and One-Screen A4 Battle Mode.
 */

import { A4_W, A4_H, ZONES } from './a4Layout.js';
import { getStickerImage } from './stickers.js';
import { FIGHTER_META } from './vsBattles.js';

// Fixed hand-drawn outer ink-dot angles around the 6 colored orbs (non-rotating, faithful to original-drawing.jpg!)
const STATIC_ORB_DOT_ANGLES = [
  [-1.55, 1.52],
  [-1.48, 1.62],
  [-2.85, 0.35],
  [-0.65, 2.35],
  [-2.65, 1.55],
  [-0.45, 1.72],
];

export class A4PaperRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.boilFrame = 0;
    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.dpr = dpr;
    this.canvas.width = Math.round(A4_W * dpr);
    this.canvas.height = Math.round(A4_H * dpr);
  }

  toA4Coords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * A4_W,
      y: ((clientY - rect.top) / rect.height) * A4_H,
    };
  }

  _jit(seed, amp = 1.5) {
    const v = Math.sin(seed * 12.9898 + this.boilFrame * 78.233) * 43758.5453;
    return ((v - Math.floor(v)) * 2 - 1) * amp;
  }

  _roughLine(ctx, x1, y1, x2, y2, seed = 1, amp = 1.8) {
    const mx = (x1 + x2) * 0.5 + this._jit(seed + 1, amp * 1.4);
    const my = (y1 + y2) * 0.5 + this._jit(seed + 2, amp * 1.4);
    ctx.beginPath();
    ctx.moveTo(x1 + this._jit(seed, amp * 0.7), y1 + this._jit(seed + 3, amp * 0.7));
    ctx.quadraticCurveTo(mx, my, x2 + this._jit(seed + 4, amp * 0.7), y2 + this._jit(seed + 5, amp * 0.7));
    ctx.stroke();
  }

  _roughRect(ctx, x, y, w, h, seed = 1, amp = 1.6) {
    this._roughLine(ctx, x, y, x + w, y, seed + 1, amp);
    this._roughLine(ctx, x + w, y, x + w, y + h, seed + 2, amp);
    this._roughLine(ctx, x + w, y + h, x, y + h, seed + 3, amp);
    this._roughLine(ctx, x, y + h, x, y, seed + 4, amp);
  }

  render(state, time) {
    const ctx = this.ctx;
    this.boilFrame = Math.floor(time * 5);

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, A4_W, A4_H);

    // Subtle settling screen shake (hits / starbursts / VS explosions)
    if (state.screenShake > 0) {
      const m = state.screenShake * 12;
      ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
    }

    // 1. Background watercolor clouds / finger trails / aurora wash
    this._drawBackgroundFX(ctx, state, time);

    // 1b. Full-page fantastical VS World Magic backdrop (night sky, rainbow arch, aurora, disco spotlights, comic cracks, paint splatters!)
    this._drawWorldMagicFX(ctx, state, time, 'back');

    // 2. Top-Left: Pink Oslo Cross Flag
    this._drawOsloFlag(ctx, state, time);

    // 3. Mid-Left: Black Checkered Catapult / Shield-Net Harp
    this._drawCheckeredNet(ctx, state, time);

    // 4. Upper-Center-Left: 6 Colored Orbs Pink Card (Non-Rotating!) + 3x9 Grid Bar
    this._drawOrbCard(ctx, state, time);

    // 5. Top-Right: Pink Wavy Ribbon + 6 Stacked OSLO VS ○/◇ Rows
    this._drawOsloVSRows(ctx, state, time);

    // 5b. Interactive VS Bar Duel Mat & Drop Sockets (Pok Pok Mode)
    this._drawVsDuelMat(ctx, state, time);

    // 6. Bottom-Left: Star-Gate, Winding Black Road, 6x, 100(10/0), 60(6/0), Crowned Ink-Blot
    this._drawBottomLeftPlayground(ctx, state, time);

    // 7. Dead-Center: 1-2-3-4 OSLO Paper Guardian + 16-Dot Chest + Red 8-Ray Star Core
    this._drawOsloGuardian(ctx, state, time);

    // 8. Far Lower-Right: Tall Red 1-2-3-4 Grid
    this._drawRedGrid(ctx, state, time);

    // 8b. Far Upper-Right: Hand-Drawn Checkered Green PvZ Lawn Board!
    this._drawPvzLawnCard(ctx, state, time);

    // 9. Lower-Right Black Ladder + Non-VS Stickers (6 Monsters + 8 PvZ)
    this._drawStickerLadderAndStickers(ctx, state, time);

    // 9b. Seated VS Duel Fighters + Bespoke Animated Showdown FX & Controls (Pok Pok Mode)
    this._drawVsDuelActorsAndFX(ctx, state, time);

    // 9c. Actively dragged sticker always floats on top of VS stage & everything else!
    this._drawDraggedStickerTop(ctx, state, time);

    // 9d. Full-page fantastical VS World Magic foreground (snowflakes, soda bubbles, fireworks, bottom blooming flowers, shooting stars!)
    this._drawWorldMagicFX(ctx, state, time, 'front');

    // 10. Active foreground gameplay FX (flying spells, timing ring, enemy projectiles, marbles, butterflies, confetti, floaters)
    this._drawForegroundFX(ctx, state, time);

    ctx.restore();
  }

  _drawBackgroundFX(ctx, state, time) {
    // Soft Pok Pok watercolor clouds / aurora blobs
    if (state.clouds) {
      for (const c of state.clouds) {
        ctx.save();
        ctx.globalAlpha = c.alpha * 0.48;
        const grad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.r);
        grad.addColorStop(0, c.color1);
        grad.addColorStop(0.55, c.color2);
        grad.addColorStop(1, 'rgba(252,249,242,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Fading Pok Pok finger-paint starlight trails!
    if (state.trails && state.trails.length > 0) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const tr of state.trails) {
        if (tr.points.length < 2) continue;
        ctx.globalAlpha = Math.max(0, tr.life / tr.maxLife) * 0.55;
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(tr.points[0].x, tr.points[0].y);
        for (let i = 1; i < tr.points.length; i++) {
          ctx.lineTo(tr.points[i].x, tr.points[i].y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Starburst Aurora Wave across A4 paper
    if (state.starburstWave > 0) {
      ctx.save();
      ctx.globalAlpha = state.starburstWave * 0.65;
      const cols = ['#1B7FC4', '#E86F8C', '#D63B3B', '#F0B429'];
      cols.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 22 - i * 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ZONES.oslo.starCore.cx, ZONES.oslo.starCore.cy);
        ctx.bezierCurveTo(
          380 + i * 90, 120 + i * 70 + Math.sin(time * 8 + i) * 35,
          960 - i * 60, 760 - i * 80,
          1280, 260 + i * 110
        );
        ctx.stroke();
      });
      ctx.restore();
    }
  }

  _drawWorldMagicFX(ctx, state, time, layer) {
    const wf = state.mode === 'pokpok' && state.vsDuel ? state.vsDuel.worldFx : null;
    if (!wf || !wf.type || wf.alpha < 0.02) return;
    const a = wf.alpha;
    const type = wf.type;
    const t = wf.timer || 0;

    ctx.save();

    if (layer === 'back') {
      // 1. Starry Eclipse Night / Cosmic Galaxy Backdrop
      if (type === 'eclipse_night' || type === 'galaxy_portal') {
        const grad = ctx.createRadialGradient(894, 240, 60, 700, 495, 920);
        grad.addColorStop(0, type === 'galaxy_portal' ? `rgba(56, 36, 122, ${0.38 * a})` : `rgba(26, 18, 66, ${0.42 * a})`);
        grad.addColorStop(1, `rgba(18, 14, 48, ${0.26 * a})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, A4_W, A4_H);
        // Twinkling constellation stars across entire A4 paper
        for (const st of wf.items) {
          if (st.shooting) continue;
          const tw = 0.45 + Math.sin(time * 5 + st.twinkle) * 0.45;
          ctx.fillStyle = `rgba(255, 238, 150, ${tw * a})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Nordic Northern Lights Aurora + Giant 7-Color Rainbow Arch across the whole A4!
      else if (type === 'aurora_rainbow') {
        // Waving aurora curtains across top of paper
        const aurCols = ['rgba(68, 224, 210, 0.22)', 'rgba(132, 235, 130, 0.2)', 'rgba(236, 118, 212, 0.18)'];
        aurCols.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          for (let x = 0; x <= A4_W; x += 140) {
            const y = 210 + i * 65 + Math.sin(x * 0.006 + time * 2.4 + i) * 48;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(A4_W, 0);
          ctx.closePath();
          ctx.fill();
        });
        // Giant 7-color hand-drawn rainbow arch spanning the A4 paper!
        const rCols = ['#FF6B6B', '#FFA64D', '#FFE066', '#6BD968', '#52C4F5', '#7B7CFF', '#D580FF'];
        ctx.globalAlpha = a * 0.34;
        ctx.lineCap = 'round';
        rCols.forEach((col, idx) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 18;
          ctx.beginPath();
          ctx.arc(700, 960, 740 - idx * 20, Math.PI * 1.04, Math.PI * 1.96);
          ctx.stroke();
        });
      }

      // 3. Full-Page 70s Neon Disco Club (5 Sweeping Spotlights + Pulsing Dance Floor!)
      else if (type === 'disco_club') {
        ctx.fillStyle = `rgba(38, 18, 72, ${0.34 * a})`;
        ctx.fillRect(0, 0, A4_W, A4_H);
        const spotCols = ['rgba(255, 102, 224, 0.24)', 'rgba(92, 240, 255, 0.24)', 'rgba(255, 226, 92, 0.24)', 'rgba(124, 255, 132, 0.22)', 'rgba(176, 128, 255, 0.24)'];
        for (let i = 0; i < 5; i++) {
          const sx = 140 + i * 280;
          const sway = Math.sin(time * 2.8 + i * 1.3) * 240;
          ctx.fillStyle = spotCols[i];
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + sway - 130, A4_H);
          ctx.lineTo(sx + sway + 130, A4_H);
          ctx.closePath();
          ctx.fill();
        }
        // Pulsing neon checkerboard floor strip along bottom edge
        const tileCols = ['#FF6BE0', '#64F0FF', '#FFE066', '#8AFF80'];
        const pulseStep = Math.floor(time * 3);
        ctx.globalAlpha = a * 0.28;
        for (let col = 0; col < 14; col++) {
          ctx.fillStyle = tileCols[(col + pulseStep) % tileCols.length];
          ctx.fillRect(col * 100 + 6, A4_H - 64, 88, 52);
        }
      }

      // 4. Golden Sun Garden God-Rays across entire paper
      else if (type === 'sun_garden') {
        ctx.globalAlpha = a * 0.24;
        for (let i = 0; i < 9; i++) {
          const ang = -0.75 + i * 0.19 + Math.sin(time * 1.2) * 0.04;
          ctx.fillStyle = i % 2 === 0 ? '#FFE066' : '#FFF3B0';
          ctx.beginPath();
          ctx.moveTo(894, 0);
          ctx.lineTo(894 + Math.sin(ang - 0.06) * 1200, 1050);
          ctx.lineTo(894 + Math.sin(ang + 0.06) * 1200, 1050);
          ctx.closePath();
          ctx.fill();
        }
      }

      // 5. Night Fireworks Festival Sky Wash
      else if (type === 'fireworks_sky') {
        ctx.fillStyle = `rgba(28, 18, 52, ${0.34 * a})`;
        ctx.fillRect(0, 0, A4_W, A4_H);
      }

      // 6. Full-Page Comic Speed-Lines Boom!
      else if (type === 'comic_boom' && t > 1.4 && t < 3.1) {
        const peak = Math.sin(Math.min(1, (t - 1.4) / 1.7) * Math.PI);
        ctx.globalAlpha = peak * 0.34;
        ctx.strokeStyle = '#FF5733';
        ctx.lineWidth = 6;
        for (let i = 0; i < 28; i++) {
          const ang = (Math.PI * 2 * i) / 28 + Math.sin(time * 8) * 0.03;
          ctx.beginPath();
          ctx.moveTo(894 + Math.cos(ang) * 240, 240 + Math.sin(ang) * 240);
          ctx.lineTo(894 + Math.cos(ang) * 1250, 240 + Math.sin(ang) * 1250);
          ctx.stroke();
        }
      }

      // 7. Sweeping Golden Musical Symphony Staff Ribbons across the whole A4!
      else if (type === 'symphony_waves') {
        ctx.globalAlpha = a * 0.32;
        ctx.strokeStyle = '#E86F8C';
        ctx.lineWidth = 3;
        for (let s = 0; s < 5; s++) {
          ctx.beginPath();
          for (let x = 0; x <= A4_W; x += 60) {
            const y = 390 + s * 16 + Math.sin(x * 0.008 + time * 3) * 42;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      // 8. Colorful Watercolor Marker Paint Splatters across the A4 paper!
      else if (type === 'paint_splatter') {
        for (const sp of wf.items) {
          if (t < sp.delay) continue;
          const pop = Math.min(1, (t - sp.delay) * 5);
          ctx.save();
          ctx.globalAlpha = a * 0.36 * pop;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r * pop, 0, Math.PI * 2);
          ctx.fill();
          for (let d = 0; d < 5; d++) {
            const da = sp.seed + d * 1.25;
            ctx.beginPath();
            ctx.arc(sp.x + Math.cos(da) * sp.r * 1.35 * pop, sp.y + Math.sin(da) * sp.r * 1.35 * pop, sp.r * 0.28 * pop, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // 9. Seismic Quake Lightning Cracks across the paper!
      else if (type === 'seismic_quake') {
        ctx.globalAlpha = a * 0.32;
        ctx.strokeStyle = '#C7582E';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        for (const cr of wf.items) {
          const grow = Math.min(1, t * 1.2);
          ctx.beginPath();
          ctx.moveTo(894, 240);
          const midR = cr.len * 0.5 * grow;
          const endR = cr.len * grow;
          ctx.lineTo(894 + Math.cos(cr.angle + 0.12) * midR, 240 + Math.sin(cr.angle + 0.12) * midR);
          ctx.lineTo(894 + Math.cos(cr.angle - 0.08) * endR, 240 + Math.sin(cr.angle - 0.08) * endR);
          ctx.stroke();
        }
      }
    } else {
      // ==== FOREGROUND LAYER (floats vividly across entire 1400x990 A4 sheet!) ====

      // 1. Falling Blizzard Snowflakes + Frosted Corners
      if (type === 'blizzard_snow') {
        ctx.globalAlpha = a * 0.85;
        for (const s of wf.items) {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#64C8F5';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // 2. Rising Iridescent Cherry Soda Bubbles across the whole A4!
      else if (type === 'soda_bubbles') {
        for (const b of wf.items) {
          ctx.save();
          ctx.globalAlpha = a * 0.62;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = a * 0.88;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.6;
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Sprouting Blooming Sun Garden Flowers along bottom of A4!
      else if (type === 'sun_garden') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        for (const fl of wf.items) {
          if (t < fl.delay) continue;
          const grow = Math.min(1, (t - fl.delay) * 3.5);
          ctx.save();
          ctx.globalAlpha = a;
          ctx.translate(fl.x, fl.y);
          ctx.scale(grow, grow);
          ctx.rotate(Math.sin(time * 3 + fl.x) * 0.1);
          ctx.font = `${Math.round(fl.size)}px sans-serif`;
          ctx.fillText(fl.emoji, 0, 0);
          ctx.restore();
        }
      }

      // 4. Shooting Stars streaking across the whole A4 paper!
      else if (type === 'eclipse_night' || type === 'galaxy_portal') {
        ctx.lineCap = 'round';
        for (const st of wf.items) {
          if (!st.shooting) continue;
          ctx.strokeStyle = `rgba(255, 240, 150, ${0.82 * a})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(st.x - st.vx * 0.14, st.y - st.vy * 0.14);
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(st.x, st.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Blooming Hand-Drawn Night Fireworks across the whole A4!
      else if (type === 'fireworks_sky') {
        for (const fw of wf.items) {
          const lt = (t - fw.delay) % 2.1;
          if (t < fw.delay || lt > 1.25) continue;
          const p = lt / 1.25;
          const r = fw.maxR * Math.sin(p * Math.PI * 0.65);
          ctx.save();
          ctx.globalAlpha = (1 - p) * a * 0.92;
          ctx.strokeStyle = fw.color;
          ctx.lineWidth = 4.2;
          ctx.lineCap = 'round';
          for (let ray = 0; ray < 12; ray++) {
            const ang = (Math.PI * 2 * ray) / 12;
            ctx.beginPath();
            ctx.moveTo(fw.x + Math.cos(ang) * r * 0.35, fw.y + Math.sin(ang) * r * 0.35);
            ctx.lineTo(fw.x + Math.cos(ang) * r, fw.y + Math.sin(ang) * r);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // 6. Floating Musical Symphony Notes!
      else if (type === 'symphony_waves') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const n of wf.items) {
          ctx.save();
          ctx.globalAlpha = a * 0.85;
          ctx.font = '30px sans-serif';
          ctx.fillText(n.emoji, n.x, n.y + Math.sin(time * 4 + n.phase) * 28);
          ctx.restore();
        }
      }
    }

    ctx.restore();
  }

  _drawOsloFlag(ctx, state, time) {
    const f = ZONES.flag;
    const wind = (state.flagWind || 0) * 26 + Math.sin(time * 2.4) * 7;

    ctx.save();
    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 5.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Pole
    this._roughLine(ctx, f.poleBot.x, f.poleBot.y, f.poleTop.x, f.poleTop.y, 10);

    // Waving flag cloth (Norwegian/Oslo cross!)
    const { x, y, w, h } = f.cloth;
    ctx.fillStyle = 'rgba(255, 240, 244, 0.72)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.5, y - 16 - wind * 0.4, x + w + wind * 0.35, y + 6 + wind * 0.25);
    ctx.lineTo(x + w - 10 + wind * 0.45, y + h + wind * 0.3);
    ctx.quadraticCurveTo(x + w * 0.48, y + h - 14 + wind * 0.2, x - 6, y + h + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nordic cross lines
    ctx.lineWidth = 5;
    this._roughLine(ctx, x + w * 0.38, y - 4, x + w * 0.34, y + h - 2, 14);
    this._roughLine(ctx, x - 2, y + h * 0.48, x + w - 4 + wind * 0.4, y + h * 0.52 + wind * 0.26, 15);

    // Tiny flag knot at top-left
    ctx.fillStyle = '#E86F8C';
    ctx.beginPath();
    ctx.arc(f.poleTop.x, f.poleTop.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawCheckeredNet(ctx, state, time) {
    const c = ZONES.catapult;
    const pull = state.catapultPull || 0;
    const guard = state.netGuard || 0;
    const strings = state.netStrings || [0, 0, 0, 0, 0];

    ctx.save();
    ctx.translate(c.cx + guard * 115 - pull * 26, c.cy - guard * 18);
    ctx.rotate(c.angle + guard * 0.32 - pull * 0.24);

    // Soft highlight halo when guarding in Battle Mode
    if (guard > 0.1 || state.netFlash > 0) {
      ctx.fillStyle = `rgba(27, 127, 196, ${0.12 + (state.netFlash || 0) * 0.22})`;
      ctx.beginPath();
      ctx.roundRect(-c.w / 2 - 12, -c.h / 2 - 12, c.w + 24, c.h + 24, 18);
      ctx.fill();
    }

    ctx.strokeStyle = (state.netFlash || 0) > 0.15 ? '#1B7FC4' : '#1F1D24';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const hw = c.w / 2;
    const hh = c.h / 2;
    this._roughRect(ctx, -hw, -hh, c.w, c.h, 20);

    // Vertical vibrating harp strings!
    for (let i = 1; i <= 4; i++) {
      const lx = -hw + (c.w / 5) * i;
      const vib = Math.sin(time * 42 + i) * (strings[i - 1] || 0) * 10;
      ctx.beginPath();
      ctx.moveTo(lx, -hh);
      ctx.quadraticCurveTo(lx + vib, 0, lx, hh);
      ctx.stroke();
    }

    // Horizontal checkered rungs
    ctx.lineWidth = 4.6;
    for (let j = 1; j <= 6; j++) {
      const ly = -hh + (c.h / 7) * j;
      this._roughLine(ctx, -hw, ly, hw, ly, 30 + j);
    }

    // Iconic long black spear / launcher arm pointing up-right!
    ctx.lineWidth = 6;
    const spearEndX = hw + 132;
    const spearEndY = -hh - 82;
    this._roughLine(ctx, hw - 8, -hh + 18, spearEndX, spearEndY, 45);
    ctx.fillStyle = '#1F1D24';
    ctx.beginPath();
    ctx.arc(spearEndX, spearEndY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawOrbCard(ctx, state, time) {
    const oc = ZONES.orbCard;

    ctx.save();
    // Tilted pink hand-drawn frame
    ctx.translate(oc.x + oc.w / 2, oc.y + oc.h / 2);
    ctx.rotate(oc.angle);
    ctx.translate(-(oc.x + oc.w / 2), -(oc.y + oc.h / 2));

    ctx.fillStyle = 'rgba(255, 250, 252, 0.78)';
    ctx.beginPath();
    ctx.roundRect(oc.x, oc.y, oc.w, oc.h, 14);
    ctx.fill();

    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    this._roughRect(ctx, oc.x, oc.y, oc.w, oc.h, 50);

    // Pink 3x9 Grid Bar directly below the 6 orbs!
    const g = oc.grid;
    const cellW = g.w / g.cols;
    const cellH = g.h / g.rows;
    const cells = state.pinkGridCells || [];
    const litCount = state.pinkGridLitCount || 0;

    for (let r = 0; r < g.rows; r++) {
      for (let col = 0; col < g.cols; col++) {
        const idx = r * g.cols + col;
        const cx = g.x + col * cellW;
        const cy = g.y + r * cellH;
        const cellColor = cells[idx];
        if (cellColor) {
          ctx.fillStyle = cellColor;
          ctx.fillRect(cx + 2, cy + 2, cellW - 4, cellH - 4);
        } else if (idx < litCount) {
          ctx.fillStyle = litCount >= 27 ? '#F0B429' : '#F48CA5';
          ctx.fillRect(cx + 2, cy + 2, cellW - 4, cellH - 4);
        }
      }
    }

    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 3.2;
    this._roughRect(ctx, g.x, g.y, g.w, g.h, 60, 1.1);
    for (let i = 1; i < g.cols; i++) {
      this._roughLine(ctx, g.x + i * cellW, g.y, g.x + i * cellW, g.y + g.h, 65 + i, 0.8);
    }
    for (let j = 1; j < g.rows; j++) {
      this._roughLine(ctx, g.x, g.y + j * cellH, g.x + g.w, g.y + j * cellH, 80 + j, 0.8);
    }

    // Compact Recipe Tag in Battle Mode positioned cleanly below the pink 3x9 grid!
    if (state.mode === 'arena' && state.recipeLabel) {
      const rx = oc.x + 6;
      const ry = oc.y + oc.h + 10;
      const rw = oc.w - 12;
      ctx.fillStyle = '#FFF3C4';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, 36, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 17px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.recipeLabel, oc.x + oc.w / 2, ry + 18);
    }

    ctx.restore();

    // Draw the 6 Painted Orbs — completely stationary & non-rotating (still squishable & draggable!)
    const orbs = state.orbs || oc.orbs;

    for (let i = 0; i < orbs.length; i++) {
      const o = orbs[i];
      const sx = 1 - (o.squash || 0) * 0.25;
      const sy = 1 + (o.squash || 0) * 0.25;

      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.scale(sx, sy);

      // Selected Battle Mode golden glow ring
      if (o.selected) {
        ctx.strokeStyle = '#F0B429';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, o.r + 8, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Lift shadow when dragging in Pok Pok Mode
      if (o.dragging) {
        ctx.fillStyle = 'rgba(31, 29, 36, 0.16)';
        ctx.beginPath();
        ctx.arc(6, 12, o.r * 1.06, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rich hand-painted marker blob fill
      ctx.fillStyle = o.color;
      ctx.beginPath();
      ctx.arc(0, 0, o.r, 0, Math.PI * 2);
      ctx.fill();

      // Glossy watercolor highlight
      ctx.fillStyle = o.light;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.ellipse(-o.r * 0.28, -o.r * 0.28, o.r * 0.34, o.r * 0.22, -0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Crisp marker outline
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(0, 0, o.r, 0, Math.PI * 2);
      ctx.stroke();

      // Calm centered black ink pupil (no turning/swiveling!)
      ctx.fillStyle = '#1F1D24';
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-4, -4, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Authentic tiny black marker dots placed statically around each orb (non-rotating!)
      ctx.fillStyle = '#1F1D24';
      const dotAngles = STATIC_ORB_DOT_ANGLES[i] || [-1.5, 1.5];
      for (let d = 0; d < dotAngles.length; d++) {
        const a = dotAngles[d];
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (o.r + 10), Math.sin(a) * (o.r + 10), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  _drawOsloVSRows(ctx, state, time) {
    const rows = ZONES.osloRows;
    const vs = state.mode === 'pokpok' ? state.vsDuel : null;
    const vsOverlayActive = !!(vs && (vs.leftId || vs.rightId || vs.dragHighlight));

    ctx.save();
    if (vsOverlayActive) {
      ctx.globalAlpha = 0.24;
    }

    // Authentic pink wavy ribbon ladder along the left side of the 6 OSLO rows!
    ctx.strokeStyle = 'rgba(232, 111, 140, 0.72)';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(612, 68);
    ctx.bezierCurveTo(586, 180, 668, 290, 666, 424);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(652, 68);
    ctx.bezierCurveTo(628, 180, 710, 290, 706, 424);
    ctx.stroke();

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const rowState = (state.osloRows && state.osloRows[i]) || {};
      const isCurrent = state.mode === 'arena' && state.activeStageIdx === i && !state.pvzChallenger;
      const isCleared = state.mode === 'arena' && rowState.cleared;
      const isLocked = state.mode === 'arena' && rowState.locked;

      ctx.save();
      if (isLocked) ctx.globalAlpha *= 0.36;

      // Active stage warm highlighter swipe in Battle Mode!
      if (isCurrent) {
        ctx.fillStyle = 'rgba(255, 232, 138, 0.56)';
        ctx.beginPath();
        ctx.roundRect(r.osloX - 22, r.y - 25, r.endX - r.osloX + 58, 50, 25);
        ctx.fill();
      }

      // Hand-drawn "O S L O" letters (each letter bounces when tapped in Pok Pok!)
      const letters = ['O', 'S', 'L', 'O'];
      const letterJumps = rowState.letterJumps || [0, 0, 0, 0];
      ctx.font = '700 36px "Patrick Hand", "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isCurrent ? '#D63B3B' : '#1F1D24';
      letters.forEach((ch, li) => {
        const lx = r.osloX + li * 36;
        const jump = Math.sin((letterJumps[li] || 0) * Math.PI) * -18;
        ctx.fillText(ch, lx, r.y + jump);
      });

      // Pink horizontal VS track line
      ctx.strokeStyle = '#E86F8C';
      ctx.lineWidth = 4.2;
      this._roughLine(ctx, r.lineX1, r.y, r.lineX2, r.y, 120 + i * 3, 1.3);

      // Pink "VS" (and Double VS on rows 1 & 2, exact match to photo-1.jpg!)
      ctx.fillStyle = '#E86F8C';
      ctx.font = '700 25px "Patrick Hand", "Fredoka", sans-serif';
      const vsMid = (r.lineX1 + r.lineX2) * 0.5;
      ctx.fillText('VS', vsMid - 10, r.y - 16);
      if (r.doubleVS) {
        ctx.fillText('VS', vsMid + 14, r.y + 18);
      }

      // End Symbol ○ or ◇ (in Pok Pok Mode, it's a draggable sliding wooden bead!)
      const beadT = state.mode === 'pokpok' ? (rowState.beadT ?? 1) : 1;
      const bx = r.lineX1 + (r.endX - r.lineX1) * beadT;
      const by = r.y;
      const pulse = isCurrent ? 1 + Math.sin(time * 6) * 0.1 : 1;

      ctx.save();
      ctx.translate(bx, by);
      ctx.scale(pulse, pulse);
      ctx.lineWidth = 4.2;
      ctx.strokeStyle = isCleared ? '#B87D00' : '#E86F8C';
      ctx.fillStyle = isCleared ? '#FFE066' : (state.mode === 'pokpok' ? ['#8AD6FF', '#FFD166', '#FFC2D2', '#9BE5A8', '#D3B8FF', '#FFA894'][i] : '#FFF6F8');

      if (r.symbol === '◇') {
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-14, -14, 28, 28);
        ctx.strokeRect(-14, -14, 28, 28);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (isCleared) {
        ctx.rotate(r.symbol === '◇' ? -Math.PI / 4 : 0);
        ctx.fillStyle = '#1F1D24';
        ctx.font = '700 17px sans-serif';
        ctx.fillText('★', 0, 1);
      }
      ctx.restore();

      ctx.restore();
    }

    ctx.restore();
  }

  _drawVsDuelMat(ctx, state, time) {
    if (state.mode !== 'pokpok' || !state.vsDuel) return;
    const vs = state.vsDuel;
    const va = ZONES.vsArena;
    const zh = (state.lang || 'zh') === 'zh';
    const hasFighters = !!(vs.leftId || vs.rightId);

    // Idle state: keep 6 OSLO VS rows crisp and show one compact inviting VS button at top!
    if (!hasFighters && !vs.dragHighlight) {
      const b = va.idleRandomBtn;
      ctx.save();
      ctx.fillStyle = 'rgba(255, 245, 224, 0.94)';
      ctx.strokeStyle = '#E86F8C';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 14px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(zh ? '⚔️ 拖入VS · 🎲 随机' : '⚔️ Drop VS · 🎲 Roll', b.x + b.w / 2, b.y + b.h / 2 + 1);
      ctx.restore();
      return;
    }

    // Active or Drag-Hovering VS Arena Mat!
    const bd = va.bounds;
    ctx.save();

    // Warm paper stage mat
    ctx.fillStyle = vs.discoAlpha > 0.1
      ? `rgba(42, 22, 74, ${0.84 * vs.discoAlpha})`
      : 'rgba(255, 250, 240, 0.88)';
    ctx.strokeStyle = vs.dragHighlight ? '#F0B429' : '#E86F8C';
    ctx.lineWidth = vs.dragHighlight ? 5.2 : 4.2;
    ctx.beginPath();
    ctx.roundRect(bd.x, bd.y, bd.w, bd.h, 24);
    ctx.fill();
    ctx.stroke();

    // Disco sweeping spotlights behind fighters during Disco Party!
    if (vs.discoAlpha > 0.05) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bd.x + 3, bd.y + 3, bd.w - 6, bd.h - 6, 22);
      ctx.clip();
      const beamCols = ['rgba(255, 110, 224, 0.28)', 'rgba(98, 240, 255, 0.28)', 'rgba(255, 226, 94, 0.28)'];
      for (let i = 0; i < 3; i++) {
        const ang = Math.sin(time * 2.8 + i * 2.1) * 0.55;
        ctx.fillStyle = beamCols[i];
        ctx.beginPath();
        ctx.moveTo(va.center.x, bd.y + 42);
        ctx.lineTo(va.center.x + Math.sin(ang - 0.24) * 380, bd.y + bd.h);
        ctx.lineTo(va.center.x + Math.sin(ang + 0.24) * 380, bd.y + bd.h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Left & Right Magnetic Drop Sockets
    const drawSocket = (slot, side, fighterId) => {
      const isHover = vs.hoverSide === side;
      const meta = fighterId ? FIGHTER_META[fighterId] : null;
      const pulse = (!fighterId && vs.dragHighlight) ? Math.sin(time * 8) * 4 : 0;

      ctx.save();
      ctx.beginPath();
      ctx.arc(slot.x, slot.y, slot.r + pulse, 0, Math.PI * 2);
      if (isHover) {
        ctx.fillStyle = 'rgba(255, 230, 128, 0.55)';
      } else if (meta) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      } else {
        ctx.fillStyle = side === 'left' ? 'rgba(217, 239, 253, 0.52)' : 'rgba(253, 231, 238, 0.52)';
      }
      ctx.fill();

      ctx.lineWidth = isHover ? 5.5 : 3.6;
      ctx.strokeStyle = isHover ? '#F0B429' : (meta ? meta.color : (side === 'left' ? '#1B7FC4' : '#E86F8C'));
      if (!fighterId) ctx.setLineDash([9, 7]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (!fighterId) {
        ctx.fillStyle = side === 'left' ? '#17669C' : '#B83D5D';
        ctx.font = '700 15px "Fredoka", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          isHover
            ? (zh ? '松手放入!' : 'Drop!')
            : (zh ? (side === 'left' ? '拖入角色 A' : '拖入角色 B') : (side === 'left' ? 'Drop 1P' : 'Drop 2P')),
          slot.x,
          slot.y
        );
      }
      ctx.restore();
    };

    drawSocket(va.leftSlot, 'left', vs.leftId);
    drawSocket(va.rightSlot, 'right', vs.rightId);

    // Center "VS" Medallion
    const vsPulse = vs.active ? 1 + Math.sin(time * 12) * 0.12 : 1 + Math.sin(time * 3.5) * 0.05;
    ctx.save();
    ctx.translate(va.center.x, va.center.y);
    ctx.scale(vsPulse, vsPulse);
    ctx.fillStyle = vs.active ? '#FF5E5E' : '#FFE066';
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = vs.active ? '#FFFFFF' : '#1F1D24';
    ctx.font = '900 24px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', 0, 2);
    ctx.restore();

    ctx.restore();
  }

  _drawBottomLeftPlayground(ctx, state, time) {
    // 1. Black Star-Gate (bottom-left corner)
    const sg = ZONES.starGate;
    ctx.save();
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    ctx.fillStyle = (state.gateFlash || 0) > 0 ? '#FFF2B2' : '#FFFDF7';
    ctx.fillRect(sg.x, sg.y, sg.w, sg.h);
    this._roughRect(ctx, sg.x, sg.y, sg.w, sg.h, 150);
    this._roughLine(ctx, sg.x, sg.y, sg.x + sg.w, sg.y + sg.h, 155);
    this._roughLine(ctx, sg.x + sg.w, sg.y, sg.x, sg.y + sg.h, 156);
    this._roughLine(ctx, sg.cx, sg.y, sg.cx, sg.y + sg.h, 157);
    this._roughLine(ctx, sg.x, sg.cy, sg.x + sg.w, sg.cy, 158);
    ctx.restore();

    // 2. Winding Black Ink Road curving up from Star-Gate to Crowned Ink-Blot!
    const road = ZONES.inkRoad;
    ctx.save();
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(road[0].x, road[0].y);
    ctx.bezierCurveTo(road[1].x, road[1].y, road[2].x, road[2].y, road[3].x, road[3].y);
    ctx.lineTo(road[4].x, road[4].y);
    ctx.stroke();
    ctx.restore();

    // 3. Pink Tilted "6x" Ribbon Oval (Combo Multiplier in Battle / Polka-dot Burst in Pok Pok!)
    const b6 = ZONES.badge6x;
    const comboVal = state.mode === 'arena' ? `${state.combo || 1}x` : '6x';
    const isMaxCombo = state.mode === 'arena' && (state.combo || 1) >= 6;
    ctx.save();
    ctx.translate(b6.cx, b6.cy);
    ctx.rotate(b6.angle);
    const b6Scale = 1 + (state.badge6xBounce || 0) * 0.22;
    ctx.scale(b6Scale, b6Scale);
    ctx.fillStyle = isMaxCombo ? '#FFE066' : '#FFF2F6';
    ctx.strokeStyle = isMaxCombo ? '#1F1D24' : '#E86F8C';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, b6.rx, b6.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isMaxCombo ? '#1F1D24' : '#D63B3B';
    ctx.font = '700 34px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(comboVal, 0, 2);
    ctx.restore();

    // 4. Pink "100 (10/0)" HP Bubble
    const b100 = ZONES.badge100;
    ctx.save();
    ctx.translate(b100.cx, b100.cy);
    const s100 = 1 + (state.badge100Bounce || 0) * 0.2;
    ctx.scale(s100, s100);
    ctx.fillStyle = '#FFF5F8';
    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, b100.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D63B3B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (state.mode === 'arena') {
      ctx.font = '700 27px "Fredoka", sans-serif';
      ctx.fillText(String(Math.max(0, Math.round(state.playerHp ?? 100))), 0, -4);
      ctx.font = '700 13px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.fillStyle = '#A83354';
      ctx.fillText(state.playerShield > 0 ? `🛡️${state.playerShield}` : 'HP', 0, 19);
    } else {
      ctx.font = '700 22px "Fredoka", sans-serif';
      ctx.fillText('10', 0, -10);
      ctx.fillText('0', 0, 14);
    }
    ctx.restore();

    // 5. Pink Heart/Shield "60 (6/0)" Sparks Bubble
    const b60 = ZONES.badge60;
    ctx.save();
    ctx.translate(b60.cx, b60.cy);
    const s60 = 1 + (state.badge60Bounce || 0) * 0.2;
    ctx.scale(s60, s60);
    ctx.fillStyle = state.mode === 'arena' && (state.sparks || 0) >= 20 ? '#FFF4C2' : '#FFF8F4';
    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -b60.r);
    ctx.bezierCurveTo(b60.r * 1.25, -b60.r * 0.8, b60.r * 1.1, b60.r * 0.7, 0, b60.r);
    ctx.bezierCurveTo(-b60.r * 1.1, b60.r * 0.7, -b60.r * 1.25, -b60.r * 0.8, 0, -b60.r);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (state.mode === 'arena') {
      ctx.fillStyle = '#B56E00';
      ctx.font = '700 27px "Fredoka", sans-serif';
      ctx.fillText(String(Math.round(state.sparks ?? 20)), 0, -5);
      ctx.font = '700 13px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.fillStyle = '#575162';
      ctx.fillText('⚡/60', 0, 19);
    } else {
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 28px "Fredoka", sans-serif';
      ctx.fillText('6 0', 0, 2);
    }
    ctx.restore();

    // 6. The Crowned Ink-Blot! (Bottom-Left Scribble with 3-Point Crown!)
    const ib = state.inkBlot || { x: ZONES.inkBlot.cx, y: ZONES.inkBlot.cy, active: true, happy: false, crownBounce: 0 };
    if (ib.visible !== false) {
      this._drawCrownedInkBlot(ctx, ib, time, state.mode === 'arena' && ib.bonusActive);
    }
  }

  _drawCrownedInkBlot(ctx, ib, time, pulseGold = false) {
    const bob = Math.sin(time * (pulseGold ? 7.5 : 3.0)) * (pulseGold ? 10 : 3.5);
    ctx.save();
    ctx.translate(ib.x, ib.y + bob);

    if (pulseGold) {
      ctx.strokeStyle = '#F0B429';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 62 + Math.sin(time * 9) * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Happy rainbow halo when befriended/tickled in Pok Pok!
    if (ib.happy) {
      const grad = ctx.createRadialGradient(0, 0, 14, 0, 0, 68);
      grad.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
      grad.addColorStop(0.6, 'rgba(232, 111, 140, 0.35)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();
    }

    // Authentic chaotic black marker scribble tangle (from crop_bl.jpg!)
    ctx.fillStyle = '#1F1D24';
    ctx.beginPath();
    ctx.arc(0, 6, 36, 0, Math.PI * 2);
    ctx.arc(-26, 12, 22, 0, Math.PI * 2);
    ctx.arc(26, 10, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.ellipse(0, 6, 52, 34, -0.1, 0, Math.PI * 2);
    ctx.stroke();

    // Energetic inner ink squiggles
    ctx.strokeStyle = '#3E394B';
    ctx.lineWidth = 3;
    this._roughLine(ctx, -34, -4, 34, 16, 181, 4);
    this._roughLine(ctx, -28, 22, 26, -8, 182, 4);

    // Signature 3-Pointed Crown (bounces playfully when poked!)
    const cb = (ib.crownBounce || 0) * 28;
    ctx.save();
    ctx.translate(0, -32 - cb);
    ctx.rotate(Math.sin(cb * 0.25) * 0.35);
    ctx.fillStyle = '#FFD166';
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, 8);
    ctx.lineTo(-32, -26);
    ctx.lineTo(-10, -6);
    ctx.lineTo(0, -34);
    ctx.lineTo(10, -6);
    ctx.lineTo(32, -26);
    ctx.lineTo(26, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Big adorable blinking eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-13, 4, 9, 0, Math.PI * 2);
    ctx.arc(13, 4, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1F1D24';
    ctx.beginPath();
    ctx.arc(-11, 4, 4.2, 0, Math.PI * 2);
    ctx.arc(15, 4, 4.2, 0, Math.PI * 2);
    ctx.fill();

    if (ib.happy) {
      ctx.strokeStyle = '#FFE066';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(0, 14, 12, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawOsloGuardian(ctx, state, time) {
    const os = ZONES.oslo;
    const anim = state.osloAnim || { bounce: 0, shake: 0, armWave: 0, spin: 0, pinwheelAngle: 0 };
    const idleBob = Math.sin(time * 2.6) * 4;
    const sx = anim.shake > 0 ? Math.sin(time * 55) * 9 : 0;
    const jumpY = anim.bounce > 0 ? -Math.sin(anim.bounce * Math.PI) * 28 : 0;

    ctx.save();
    ctx.translate(os.cx + sx, 680 + idleBob + jumpY);
    if (anim.spin > 0) {
      ctx.rotate(Math.sin(anim.spin * Math.PI * 2) * 0.22);
    }
    ctx.translate(-os.cx, -680);

    // Shield bubble in Battle Mode
    if (state.mode === 'arena' && (state.playerShield > 0 || state.netFlash > 0)) {
      ctx.save();
      ctx.strokeStyle = 'rgba(27, 127, 196, 0.55)';
      ctx.fillStyle = 'rgba(138, 214, 255, 0.15)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(os.cx, 620, 162, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Stick Arms & Legs (crop_mid.jpg!)
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 6.2;
    ctx.lineCap = 'round';
    const wave = Math.sin(time * 12) * (anim.armWave || 0) * 34;
    this._roughLine(ctx, os.arms.leftStart.x, os.arms.leftStart.y, os.arms.leftEnd.x, os.arms.leftEnd.y - Math.abs(wave), 201);
    this._roughLine(ctx, os.arms.rightStart.x, os.arms.rightStart.y, os.arms.rightEnd.x, os.arms.rightEnd.y - Math.abs(wave), 202);
    this._roughLine(ctx, os.legs.leftStart.x, os.legs.leftStart.y, os.legs.leftEnd.x, os.legs.leftEnd.y, 203);
    this._roughLine(ctx, os.legs.rightStart.x, os.legs.rightStart.y, os.legs.rightEnd.x, os.legs.rightEnd.y, 204);

    // 1 | 2 / 3 | 4 Black Head Box
    const h = os.head;
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.roundRect(h.x, h.y, h.w, h.h, 18);
    ctx.fill();

    // Quadrant fills (Defend threats in Battle / Pop-up Doodles in Pok Pok!)
    const quadGlow = state.osloQuadGlow || [0, 0, 0, 0];
    const quadDeflect = state.osloQuadDeflect || [0, 0, 0, 0];
    const quadDoodles = state.osloQuadDoodles || [null, null, null, null];

    for (let i = 0; i < 4; i++) {
      const q = os.quads[i];
      if (quadGlow[i] > 0) {
        ctx.fillStyle = `rgba(255, 212, 71, ${0.35 + quadGlow[i] * 0.5})`;
        ctx.fillRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
      } else if (quadDeflect[i] > 0) {
        ctx.fillStyle = `rgba(82, 196, 110, ${quadDeflect[i] * 0.45})`;
        ctx.fillRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
      } else if (quadDoodles[i] && quadDoodles[i].life > 0) {
        ctx.fillStyle = quadDoodles[i].bg;
        ctx.globalAlpha = Math.min(1, quadDoodles[i].life);
        ctx.fillRect(q.x + 4, q.y + 4, q.w - 8, q.h - 8);
        ctx.globalAlpha = 1;
      }
    }

    // Crisp hand-drawn outline + cross dividers
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 6.2;
    ctx.beginPath();
    ctx.roundRect(h.x, h.y, h.w, h.h, 18);
    ctx.stroke();
    this._roughLine(ctx, h.x + h.w / 2, h.y, h.x + h.w / 2, h.y + h.h, 210);
    this._roughLine(ctx, h.x, h.y + h.h / 2, h.x + h.w, h.y + h.h / 2, 211);

    // Numbers 1, 2, 3, 4 (or Pok Pok cute stamp pop!)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) {
      const q = os.quads[i];
      const dd = quadDoodles[i];
      if (dd && dd.life > 0) {
        ctx.font = '38px sans-serif';
        ctx.fillText(dd.emoji, q.cx, q.cy + 2);
      } else {
        ctx.font = '700 54px "Fredoka", sans-serif';
        ctx.fillStyle = quadGlow[i] > 0.25 ? '#D63B3B' : q.color;
        ctx.fillText(String(q.q), q.cx, q.cy + 4);
      }
    }

    // 16-Dot Constellation + Red Cross Chest
    const ch = os.chest;
    ctx.fillStyle = '#FFF8EE';
    ctx.fillRect(ch.x, ch.y, ch.w, ch.h);
    ctx.strokeStyle = '#E86F8C';
    ctx.lineWidth = 3.8;
    this._roughLine(ctx, ch.x, ch.y, ch.x + ch.w, ch.y + ch.h, 220);
    this._roughLine(ctx, ch.x + ch.w, ch.y, ch.x, ch.y + ch.h, 221);
    this._roughLine(ctx, ch.cx, ch.y, ch.cx, ch.y + ch.h, 222);
    this._roughLine(ctx, ch.x, ch.cy, ch.x + ch.w, ch.cy, 223);
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 4.8;
    this._roughRect(ctx, ch.x, ch.y, ch.w, ch.h, 224);

    // 4x4 = 16 Constellation Dots
    const litMask = state.constellationMask; // array of 16 booleans OR number count
    const dotCount = typeof state.constellationDots === 'number' ? state.constellationDots : 0;
    let idx = 0;
    for (let r = 0; r < 4; r++) {
      for (let col = 0; col < 4; col++) {
        const dx = ch.x + 19 + col * 31.3;
        const dy = ch.y + 18 + r * 27.3;
        const isLit = litMask ? !!litMask[idx] : idx < dotCount;
        ctx.beginPath();
        ctx.arc(dx, dy, isLit ? 8.2 : 6.2, 0, Math.PI * 2);
        ctx.fillStyle = isLit ? '#F0B429' : '#1F1D24';
        ctx.fill();
        if (isLit) {
          ctx.strokeStyle = '#D63B3B';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
        idx++;
      }
    }

    // Red 8-Ray Star Core Flag (Pinwheel in Pok Pok / Starburst Ultimate in Battle!)
    const sc = os.starCore;
    const starReady = state.mode === 'arena' && (dotCount >= 16 || (state.combo || 1) >= 6);
    ctx.save();
    ctx.translate(sc.cx, sc.cy);
    if (starReady) {
      const pulse = 1 + Math.sin(time * 7) * 0.08;
      ctx.scale(pulse, pulse);
      ctx.shadowColor = 'rgba(240, 180, 41, 0.75)';
      ctx.shadowBlur = 18;
    }

    ctx.fillStyle = starReady ? '#FFE885' : '#FFF3F3';
    ctx.strokeStyle = '#D63B3B';
    ctx.lineWidth = starReady ? 5.8 : 4.8;
    ctx.fillRect(-sc.w / 2, -sc.h / 2, sc.w, sc.h);
    this._roughRect(ctx, -sc.w / 2, -sc.h / 2, sc.w, sc.h, 240);

    // Inner 8 rays (spins smoothly like a pinwheel in Pok Pok Mode!)
    ctx.save();
    if (anim.pinwheelAngle) ctx.rotate(anim.pinwheelAngle);
    ctx.lineWidth = 5;
    const rx = sc.w / 2 - 6;
    const ry = sc.h / 2 - 6;
    this._roughLine(ctx, 0, -ry, 0, ry, 245);
    this._roughLine(ctx, -rx, 0, rx, 0, 246);
    this._roughLine(ctx, -rx, -ry, rx, ry, 247);
    this._roughLine(ctx, rx, -ry, -rx, ry, 248);
    ctx.restore();

    if (starReady) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 18px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★ STARBURST ★', 0, sc.h / 2 + 22);
    }

    ctx.restore();
    ctx.restore();
  }

  _drawRedGrid(ctx, state, time) {
    const rg = ZONES.redGrid;
    const aimReady = state.mode === 'arena' && state.canAimRedGrid;
    const weakQ = state.mode === 'arena' ? state.weakQuad : null;
    const guardQ = state.mode === 'arena' ? state.guardQuad : null;
    const redStamps = state.redQuadStamps || [null, null, null, null];

    ctx.save();
    // Soft pale warm base
    ctx.fillStyle = 'rgba(255, 248, 247, 0.8)';
    ctx.fillRect(rg.x, rg.y, rg.w, rg.h);

    for (let i = 0; i < 4; i++) {
      const q = rg.quads[i];
      if (q.q === weakQ) {
        ctx.fillStyle = aimReady ? 'rgba(255, 232, 128, 0.65)' : 'rgba(255, 238, 168, 0.45)';
        ctx.fillRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
      } else if (q.q === guardQ) {
        ctx.fillStyle = 'rgba(182, 214, 242, 0.45)';
        ctx.fillRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
      } else if (aimReady) {
        ctx.fillStyle = `rgba(255, 244, 214, ${0.25 + Math.sin(time * 6 + i) * 0.12})`;
        ctx.fillRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
      }
    }

    // Tall Red Marker Grid Outlines (matches far right of crop_br.jpg!)
    ctx.strokeStyle = aimReady ? '#D63B3B' : '#E05A5A';
    ctx.lineWidth = aimReady ? 6.2 : 5.2;
    ctx.lineCap = 'round';
    this._roughRect(ctx, rg.x, rg.y, rg.w, rg.h, 260);
    this._roughLine(ctx, rg.x + rg.w / 2, rg.y, rg.x + rg.w / 2, rg.y + rg.h, 265);
    this._roughLine(ctx, rg.x, rg.y + rg.h / 2, rg.x + rg.w, rg.y + rg.h / 2, 266);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) {
      const q = rg.quads[i];
      ctx.font = '700 62px "Fredoka", sans-serif';
      ctx.fillStyle = '#D63B3B';
      ctx.fillText(String(q.q), q.cx, q.cy - (weakQ || guardQ ? 16 : 0));

      if (q.q === weakQ) {
        ctx.font = '32px sans-serif';
        ctx.fillText('⭐', q.cx, q.cy + 42);
      } else if (q.q === guardQ) {
        ctx.font = '32px sans-serif';
        ctx.fillText('🛡️', q.cx, q.cy + 42);
      } else if (redStamps[i] && redStamps[i].life > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, redStamps[i].life);
        ctx.font = '40px sans-serif';
        ctx.fillText(redStamps[i].emoji, q.cx, q.cy + 48);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  _drawPvzLawnCard(ctx, state, time) {
    const lawn = ZONES.pvzLawn;
    const zh = (state.lang || 'zh') === 'zh';

    ctx.save();
    // Soft hand-drawn checkered PvZ green lawn base!
    ctx.fillStyle = '#F2FAE6';
    ctx.beginPath();
    ctx.roundRect(lawn.x, lawn.y, lawn.w, lawn.h, 16);
    ctx.fill();

    // Alternating light/fresh green grass tiles (2 cols x 4 rows)
    const bodyY = lawn.y + lawn.headerH;
    const bodyH = lawn.h - lawn.headerH;
    const colW = lawn.w / 2;
    const rowH = bodyH / 4;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(lawn.x + 3, bodyY, lawn.w - 6, bodyH - 3, [0, 0, 13, 13]);
    ctx.clip();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 2; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(134, 212, 92, 0.34)' : 'rgba(92, 184, 68, 0.24)';
        ctx.fillRect(lawn.x + c * colW, bodyY + r * rowH, colW, rowH);
      }
    }
    ctx.restore();

    // Header bar ("🌿 植物 VS 僵尸")
    ctx.fillStyle = 'rgba(72, 168, 66, 0.22)';
    ctx.beginPath();
    ctx.roundRect(lawn.x + 3, lawn.y + 3, lawn.w - 6, lawn.headerH - 2, [13, 13, 0, 0]);
    ctx.fill();

    // Hand-drawn green marker outline + column/row dividers
    ctx.strokeStyle = '#3B9634';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    this._roughRect(ctx, lawn.x, lawn.y, lawn.w, lawn.h, 340, 1.3);
    ctx.lineWidth = 2.8;
    this._roughLine(ctx, lawn.x + 4, bodyY, lawn.x + lawn.w - 4, bodyY, 345, 0.9);
    ctx.strokeStyle = 'rgba(59, 150, 52, 0.45)';
    this._roughLine(ctx, lawn.x + colW, bodyY + 4, lawn.x + colW, lawn.y + lawn.h - 4, 346, 0.9);

    // Tiny playful marker grass tufts along top corners
    ctx.strokeStyle = '#3B9634';
    ctx.lineWidth = 2.6;
    const tuftY = lawn.y - 2;
    this._roughLine(ctx, lawn.x + 18, tuftY, lawn.x + 12, tuftY - 9, 347, 0.6);
    this._roughLine(ctx, lawn.x + 22, tuftY, lawn.x + 25, tuftY - 11, 348, 0.6);
    this._roughLine(ctx, lawn.x + lawn.w - 22, tuftY, lawn.x + lawn.w - 26, tuftY - 10, 349, 0.6);
    this._roughLine(ctx, lawn.x + lawn.w - 16, tuftY, lawn.x + lawn.w - 10, tuftY - 8, 350, 0.6);

    // Header Title
    ctx.fillStyle = '#246620';
    ctx.font = '700 15px "Fredoka", "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(zh ? '🌿 植物 · 僵尸 🧟' : '🌿 PLANTS · ZOMBIES', lawn.x + lawn.w / 2, lawn.y + lawn.headerH / 2 + 1);

    ctx.restore();
  }

  _drawSingleSticker(ctx, state, st, time) {
    const img = getStickerImage(st.id, st.mood || 'happy');
    const r = st.r * (st.scale || 1);
    const bob = st.dragging ? 0 : Math.sin(time * 2.5 + (st.stageIdx || 0)) * (st.isActiveOpponent ? 4.5 : 1.4);

    ctx.save();
    ctx.translate(st.x, st.y + bob);
    ctx.rotate(st.rot || 0);

    // Ally ready halo in Battle Mode!
    if (st.allyReady) {
      ctx.strokeStyle = '#F0B429';
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.arc(0, 0, r + 5 + Math.sin(time * 7) * 2.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Soft lifted shadow when dragging or active opponent
    ctx.fillStyle = st.dragging ? 'rgba(31, 29, 36, 0.24)' : 'rgba(31, 29, 36, 0.14)';
    ctx.beginPath();
    ctx.arc(st.dragging ? 10 : 3, st.dragging ? 14 : 4, r, 0, Math.PI * 2);
    ctx.fill();

    if (img.complete) {
      ctx.drawImage(img, -r, -r, r * 2, r * 2);
    }

    // Dynamic holographic rainbow sheen sweep across the sticker!
    const sheenX = Math.sin(time * 1.8 + (st.stageIdx || 0)) * r * 0.7;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.clip();
    const grad = ctx.createLinearGradient(sheenX - r, -r, sheenX + r, r);
    grad.addColorStop(0.32, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.28)');
    grad.addColorStop(0.68, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();

    // Active Opponent HP Plate & Name Tag right above the active sticker in Battle Mode!
    if (st.isActiveOpponent && state.mode === 'arena') {
      const bw = 186;
      const bh = 50;
      const bx = -bw / 2;
      const by = -r - 60;
      ctx.fillStyle = 'rgba(255, 253, 246, 0.96)';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 15px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${state.enemyName || ''}  ${Math.max(0, Math.round(state.enemyHp || 0))}/${state.enemyMaxHp}`, 0, by + 16);

      const barX = bx + 12;
      const barY = by + 29;
      const barW = bw - 24;
      const barH = 13;
      ctx.fillStyle = '#F0E7D8';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, 6.5);
      ctx.fill();
      ctx.stroke();

      const pct = Math.max(0, (state.enemyHp || 0) / (state.enemyMaxHp || 1));
      ctx.fillStyle = '#D63B3B';
      ctx.beginPath();
      ctx.roundRect(barX + 2, barY + 2, Math.max(0, (barW - 4) * pct), barH - 4, 4.5);
      ctx.fill();
    }

    // Small ⚡ badge on summonable Ally Stickers!
    if (st.allyReady) {
      const cost = st.allyCost || 20;
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = '#D98C00';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-26, r - 11, 52, 22, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 13px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`⚡${cost}`, 0, r);
    } else if (st.pvzDuelReady && !st.isActiveOpponent) {
      ctx.fillStyle = '#FFE8EC';
      ctx.strokeStyle = '#D63B3B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-20, r - 10, 40, 20, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D63B3B';
      ctx.font = '700 12px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('VS', 0, r);
    }

    ctx.restore();
  }

  _drawStickerLadderAndStickers(ctx, state, time) {
    const lad = ZONES.stickerLadder;

    // 1. Tall Black Hand-Drawn Ladder Frame (matches crop_br.jpg!)
    ctx.save();
    ctx.strokeStyle = '#1F1D24';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    this._roughLine(ctx, lad.x + 12, lad.y, lad.x + 28, lad.y + lad.h, 300);
    this._roughLine(ctx, lad.x + lad.w - 22, lad.y, lad.x + lad.w - 6, lad.y + lad.h, 301);
    this._roughLine(ctx, lad.x + 8, lad.y, lad.x + lad.w - 18, lad.y, 302);
    this._roughLine(ctx, lad.x + 24, lad.y + lad.h, lad.x + lad.w - 2, lad.y + lad.h, 303);

    // 6 Horizontal ladder rungs
    for (let i = 1; i < 6; i++) {
      const ry = lad.y + (lad.h / 6) * i;
      this._roughLine(ctx, lad.x + 16, ry, lad.x + lad.w - 12, ry, 305 + i);
    }
    ctx.restore();

    // 2. Render all resting / placed Holographic Stickers (exclude actively dragged & VS-seated stickers!)
    const stickers = state.stickers || [];
    const sorted = [...stickers]
      .filter((s) => !s.dragging && !s.vsSlot)
      .sort((a, b) => (a.zOrder || 0) - (b.zOrder || 0));

    for (const st of sorted) {
      this._drawSingleSticker(ctx, state, st, time);
    }
  }

  _drawDraggedStickerTop(ctx, state, time) {
    const stickers = state.stickers || [];
    for (const st of stickers) {
      if (st.dragging) {
        this._drawSingleSticker(ctx, state, st, time);
      }
    }
  }

  _drawVsDuelActorsAndFX(ctx, state, time) {
    if (state.mode !== 'pokpok' || !state.vsDuel) return;
    const vs = state.vsDuel;
    const va = ZONES.vsArena;
    const zh = (state.lang || 'zh') === 'zh';
    if (!vs.leftId && !vs.rightId) return;

    const L = va.leftSlot;
    const R = va.rightSlot;
    const C = va.center;
    const cfg = vs.config;

    ctx.save();

    // 1. Center Beam Struggle (Ice+Fire / OSLO Starburst / Elemental Clash!)
    if (vs.beamProgress > 0.02 && cfg) {
      const bp = vs.beamProgress;
      const wobble = Math.sin(time * 26) * 14;
      const midX = C.x + wobble;
      ctx.save();
      ctx.lineCap = 'round';
      // Left beam
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 18 + bp * 10;
      ctx.beginPath();
      ctx.moveTo(L.x + 28, L.y);
      ctx.lineTo(midX, C.y);
      ctx.stroke();
      // Right beam
      ctx.strokeStyle = cfg.secondaryColor;
      ctx.lineWidth = 18 + bp * 10;
      ctx.beginPath();
      ctx.moveTo(R.x - 28, R.y);
      ctx.lineTo(midX, C.y);
      ctx.stroke();
      // Glowing white-gold core clash ball!
      ctx.fillStyle = '#FFF9C4';
      ctx.strokeStyle = '#F0B429';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(midX, C.y, 18 + bp * 24 + Math.sin(time * 30) * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 2. Solar Eclipse Corona (Sunflower + Noctissa!)
    if (vs.eclipseProgress > 0.02) {
      const ep = vs.eclipseProgress;
      const sep = (1 - ep) * 70;
      ctx.save();
      // Radiant golden sun corona
      const grad = ctx.createRadialGradient(C.x, C.y, 14, C.x, C.y, 76 * ep + 20);
      grad.addColorStop(0, 'rgba(255, 240, 128, 0.92)');
      grad.addColorStop(0.55, 'rgba(255, 190, 50, 0.45)');
      grad.addColorStop(1, 'rgba(165, 92, 232, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(C.x, C.y, 76 * ep + 20, 0, Math.PI * 2);
      ctx.fill();
      // Sun disc + Moon disc aligning!
      ctx.fillStyle = '#FFD43B';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(C.x - sep, C.y, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3B1E66';
      ctx.beginPath();
      ctx.arc(C.x + sep, C.y, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 3. Cute Smiling Snowman (Snow Pea + Colossan!)
    if (vs.snowmanAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = vs.snowmanAlpha;
      ctx.translate(C.x, C.y + 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1B7FC4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 18, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -14, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Carrot nose & eyes
      ctx.fillStyle = '#1F1D24';
      ctx.beginPath();
      ctx.arc(-6, -18, 2.5, 0, Math.PI * 2);
      ctx.arc(6, -18, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FF7F1F';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(14, -11);
      ctx.lineTo(0, -9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 4. Mirror Disco Ball overhead during Disco Party!
    if (vs.discoAlpha > 0.05) {
      const ballY = va.bounds.y + 24 + vs.discoAlpha * 34;
      ctx.save();
      ctx.strokeStyle = '#E8F4FF';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(C.x, va.bounds.y);
      ctx.lineTo(C.x, ballY - 22);
      ctx.stroke();
      ctx.fillStyle = '#E8F4FF';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(C.x, ballY, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Shimmering facets
      const facetCols = ['#FF80E5', '#64F0FF', '#FFE066', '#FFFFFF'];
      for (let i = 0; i < 6; i++) {
        const fx = C.x + Math.sin(time * 4 + i * 1.1) * 14;
        const fy = ballY + Math.cos(time * 3 + i * 1.5) * 12;
        ctx.fillStyle = facetCols[i % facetCols.length];
        ctx.fillRect(fx - 3, fy - 3, 6, 6);
      }
      ctx.restore();
    }

    // 4b. Blazing Cartoon Torchwood Stump (Peashooter + Magos Easter Egg!)
    if (vs.torchwoodAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = vs.torchwoodAlpha;
      ctx.translate(C.x, C.y + 8);
      // Glowing fire aura
      const fg = ctx.createRadialGradient(0, -18, 6, 0, -14, 48);
      fg.addColorStop(0, 'rgba(255, 240, 120, 0.95)');
      fg.addColorStop(0.55, 'rgba(255, 110, 30, 0.65)');
      fg.addColorStop(1, 'rgba(255, 80, 20, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(0, -14, 48, 0, Math.PI * 2);
      ctx.fill();
      // Dancing flames on top of stump
      const flH = 26 + Math.sin(time * 18) * 6;
      ctx.fillStyle = '#FF5722';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-22, -6);
      ctx.quadraticCurveTo(-24, -flH, -8, -flH - 12);
      ctx.quadraticCurveTo(0, -flH - 22, 10, -flH - 8);
      ctx.quadraticCurveTo(26, -flH, 22, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.moveTo(-12, -8);
      ctx.quadraticCurveTo(0, -flH - 8, 12, -8);
      ctx.closePath();
      ctx.fill();
      // Sturdy wooden Torchwood trunk with fierce cute eyes
      ctx.fillStyle = '#8C5228';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-24, -10, 48, 36, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(-8, 6, 4, 0, Math.PI * 2);
      ctx.arc(8, 6, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4c. Twin Spinning Galaxy Portals (Grimlord Portal Warp!)
    if (vs.portals && vs.portals.length > 0) {
      for (const pt of vs.portals) {
        if (pt.alpha <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.translate(pt.x, pt.y);
        ctx.rotate(time * 5);
        const pg = ctx.createRadialGradient(0, 0, 4, 0, 0, pt.r);
        pg.addColorStop(0, '#FFFFFF');
        pg.addColorStop(0.5, pt.color);
        pg.addColorStop(1, 'rgba(30, 16, 72, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(0, 0, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, pt.r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 4d. Prismatic Mirror Reflection Laser Segments (Sunflower + Buckethead/Knight!)
    if (vs.laserSegments && vs.laserSegments.length > 0) {
      ctx.save();
      ctx.lineCap = 'round';
      for (const seg of vs.laserSegments) {
        const la = Math.max(0, seg.life / seg.maxLife);
        ctx.globalAlpha = la;
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = 14 * la + 4;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4 * la + 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Render Left & Right Seated Fighters with Dynamic Poses + 9 Bespoke Loser Gags + Sole Winner Crown!
    const drawSeatedFighter = (fighterId, slot, pose, side) => {
      if (!fighterId) return;
      const meta = FIGHTER_META[fighterId] || FIGHTER_META.oslo;
      const mood = pose.mood || (vs.active ? 'battle' : 'happy');
      const img = getStickerImage(fighterId, mood);
      const r = 48 * (pose.scale || 1);
      const fx = slot.x + (pose.dx || 0);
      const fy = slot.y + (pose.dy || 0);

      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(pose.rot || 0);

      // Soft shadow
      ctx.fillStyle = 'rgba(31, 29, 36, 0.18)';
      ctx.beginPath();
      ctx.arc(4, 7, r, 0, Math.PI * 2);
      ctx.fill();

      if (img.complete) {
        ctx.drawImage(img, -r, -r, r * 2, r * 2);
      }

      // ---- BESPOKE LOSER COMIC GAGS ----
      const gag = pose.gag;

      // (a) Ice Cube Freeze!
      if (pose.frozen > 0.15 || gag === 'frozen') {
        ctx.save();
        ctx.globalAlpha = Math.min(0.76, Math.max(pose.frozen || 0, gag === 'frozen' ? 0.76 : 0));
        ctx.fillStyle = '#B8F2FF';
        ctx.strokeStyle = '#1B7FC4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-r * 1.08, -r * 1.08, r * 2.16, r * 2.16, 16);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-r * 0.65, -r * 0.75);
        ctx.lineTo(r * 0.25, -r * 0.1);
        ctx.moveTo(-r * 0.35, -r * 0.78);
        ctx.lineTo(r * 0.45, -r * 0.22);
        ctx.stroke();
        ctx.restore();
      }

      // (b) Giant Floating Iridescent Pink Soda Bubble!
      if (gag === 'bubbled') {
        ctx.save();
        const br = r * 1.24;
        ctx.fillStyle = 'rgba(255, 166, 208, 0.34)';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#7CE8FF';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, br - 3, 0.3, 2.2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.ellipse(-br * 0.36, -br * 0.36, br * 0.24, br * 0.14, -0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // (c) Playful Paint / Ink Splatters!
      if (gag === 'inked') {
        ctx.save();
        const splats = [
          { x: -18, y: -12, rad: 12, c: '#E54848' },
          { x: 20, y: 10, rad: 14, c: '#1F1D24' },
          { x: -8, y: 20, rad: 10, c: '#1B7FC4' },
          { x: 14, y: -22, rad: 9, c: '#F4B400' },
        ];
        ctx.globalAlpha = 0.85;
        for (const sp of splats) {
          ctx.fillStyle = sp.c;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();

      // Overhead Comic Gag Overlays (unrotated for crisp legibility!)
      if (gag === 'dizzy' || gag === 'knocked') {
        ctx.save();
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let k = 0; k < 3; k++) {
          const ang = time * 5.2 + (k * Math.PI * 2) / 3;
          ctx.fillText('⭐', fx + Math.cos(ang) * 32, fy - r - 8 + Math.sin(ang) * 9);
        }
        ctx.restore();
      } else if (gag === 'flower_hat') {
        ctx.save();
        ctx.font = '32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🌻', fx, fy - r - 8 + Math.sin(time * 4) * 3);
        ctx.font = '20px sans-serif';
        ctx.fillText('🌸', fx - 24, fy - r + 4);
        ctx.fillText('🌼', fx + 24, fy - r + 4);
        ctx.restore();
      } else if (gag === 'singed') {
        ctx.save();
        ctx.font = '26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const drift = (time * 28) % 24;
        ctx.globalAlpha = 1 - drift / 28;
        ctx.fillText('💨', fx + Math.sin(time * 6) * 8, fy - r - 8 - drift);
        ctx.restore();
      } else if (gag === 'starstruck') {
        ctx.save();
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✨', fx - r * 0.85, fy - r * 0.65 + Math.sin(time * 6) * 5);
        ctx.fillText('🎵', fx + r * 0.85, fy - r * 0.55 + Math.cos(time * 6) * 5);
        ctx.restore();
      } else if (gag === 'shrunk') {
        ctx.save();
        ctx.fillStyle = '#7B8FFF';
        ctx.font = '700 13px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MINI ✨', fx, fy - r - 12);
        ctx.restore();
      }

      // Sole Decisive Winner Golden Crown + WIN Pill! (ZERO ties!)
      if (vs.finished && cfg && cfg.winner === side) {
        const cw = vs.winnerCrown || 1;
        ctx.save();
        ctx.translate(fx, fy - r - 22 - Math.sin(time * 6) * 4);
        ctx.scale(cw, cw);
        ctx.font = '36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', 0, 0);
        ctx.restore();
      }

      // Crisp Name Pill below fighter (gold WIN highlight for sole winner!)
      ctx.save();
      const isWinner = vs.finished && cfg && cfg.winner === side;
      const nameStr = isWinner ? `🏆 ${zh ? meta.zhName : meta.enName}` : (zh ? meta.zhName : meta.enName);
      ctx.font = '700 13.5px "Fredoka", "Noto Sans SC", sans-serif';
      const nw = Math.max(80, ctx.measureText(nameStr).width + 22);
      ctx.fillStyle = isWinner ? '#FFE066' : 'rgba(255, 253, 246, 0.95)';
      ctx.strokeStyle = isWinner ? '#1F1D24' : meta.color;
      ctx.lineWidth = isWinner ? 2.8 : 2.4;
      ctx.beginPath();
      ctx.roundRect(slot.x - nw / 2, slot.y + 56, nw, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(nameStr, slot.x, slot.y + 68);
      ctx.restore();
    };

    drawSeatedFighter(vs.leftId, L, vs.leftPose, 'left');
    drawSeatedFighter(vs.rightId, R, vs.rightPose, 'right');

    // 6. Shockwave Rings
    for (const sw of vs.shockwaves) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - sw.t);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 10 * (1 - sw.t) + 2;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, 16 + sw.t * sw.maxR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 7. VS Projectiles (peas, flames, frost orbs, suns, snowballs!)
    for (const p of vs.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      if (p.emoji) {
        ctx.font = `${Math.round(p.r * 2.1)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.stroke || '#1F1D24';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-p.r * 0.3, -p.r * 0.3, p.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 8. Flying Comic Props (🚧 cone, 🪣 bucket, 🫧 bubbles, 🦋 butterflies, 👑 crown!)
    for (const fp of vs.flyingProps) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, fp.life * 1.4);
      ctx.translate(fp.x, fp.y);
      ctx.rotate(fp.rot);
      ctx.font = `${Math.round(fp.size || 38)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(fp.emoji, 0, 0);
      ctx.restore();
    }

    // 9. Comic Combo Title & Subtitle Banner at top of VS Mat!
    if (cfg) {
      const bx = va.banner.x;
      const by = va.banner.y;
      ctx.save();
      ctx.font = '700 19px "Fredoka", "Noto Sans SC", sans-serif';
      const titleW = ctx.measureText(cfg.title).width;
      ctx.font = '600 12.5px "Fredoka", "Noto Sans SC", sans-serif';
      const subW = ctx.measureText(cfg.subtitle).width;
      const tw = Math.min(va.bounds.w - 20, Math.max(300, titleW + 48, subW + 58));
      ctx.fillStyle = '#FFF4C2';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(bx - tw / 2, by - 26, tw, 56, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 19px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.title, bx, by - 7);

      ctx.font = '600 12.5px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.fillStyle = '#575162';
      ctx.fillText(cfg.subtitle, bx, by + 16);
      ctx.restore();
    } else {
      // Waiting for 2nd fighter banner + quick "OSLO 应战" pill!
      const emptySide = vs.leftId ? 'right' : 'left';
      const emptyPos = emptySide === 'left' ? L : R;
      const bx = va.banner.x;
      const by = va.banner.y - 6;

      ctx.save();
      ctx.fillStyle = 'rgba(255, 248, 224, 0.96)';
      ctx.strokeStyle = '#E86F8C';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(bx - 190, by - 18, 380, 36, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 15px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(zh ? '✨ 再拖入第 2 位角色立刻开打！' : '✨ Drop a 2nd character to battle!', bx, by);

      // Quick "OSLO 应战" button right below empty slot
      const obx = emptyPos.x - va.osloJoinBtnW / 2;
      const oby = emptyPos.y + emptyPos.r + 12;
      ctx.fillStyle = '#FFE066';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(obx, oby, va.osloJoinBtnW, va.osloJoinBtnH, 15);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.font = '700 13px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.fillText(zh ? '⭐ OSLO 应战' : '⭐ Add OSLO', emptyPos.x, oby + va.osloJoinBtnH / 2 + 1);
      ctx.restore();
    }

    // 10. Tactile Action Pills along the bottom of the VS Mat!
    const drawPill = (rect, label, bg, fg = '#1F1D24') => {
      ctx.save();
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = '700 14px "Fredoka", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
      ctx.restore();
    };

    if (vs.leftId && vs.rightId) {
      drawPill(va.btnReplay, zh ? '🔄 再战' : '🔄 Replay', '#FFE066');
      drawPill(va.btnRandom, zh ? '🎲 随机' : '🎲 Random', '#D9EFFD');
      drawPill(va.btnClear,  zh ? '✖ 清空' : '✖ Clear',  '#FDE7EE');
    } else {
      drawPill(va.btnRandom, zh ? '🎲 随机' : '🎲 Random', '#D9EFFD');
      drawPill(va.btnClear,  zh ? '✖ 清空' : '✖ Clear',  '#FDE7EE');
    }

    ctx.restore();
  }

  _drawForegroundFX(ctx, state, time) {
    // 1. Marbles rolling along the winding black road!
    if (state.marbles) {
      for (const m of state.marbles) {
        ctx.save();
        ctx.fillStyle = m.color;
        ctx.strokeStyle = '#1F1D24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(m.x - 4, m.y - 4, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. Paper butterflies from the Oslo Flag!
    if (state.butterflies) {
      for (const bf of state.butterflies) {
        ctx.save();
        ctx.translate(bf.x, bf.y);
        ctx.rotate(bf.rot);
        const flap = Math.abs(Math.sin(time * 14 + bf.phase));
        ctx.fillStyle = bf.color;
        ctx.strokeStyle = '#1F1D24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-8 * flap, 0, 10 * flap + 2, 12, -0.3, 0, Math.PI * 2);
        ctx.ellipse(8 * flap, 0, 10 * flap + 2, 12, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Bouncing physics polka dots (from 6x ribbon!)
    if (state.polkaDots) {
      for (const d of state.polkaDots) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, d.life);
        ctx.fillStyle = d.color;
        ctx.strokeStyle = '#1F1D24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 4. Flying Player Spell + Golden Timing Ring (Battle Mode!)
    if (state.playerSpell) {
      const s = state.playerSpell;
      if (!s.timed && s.t >= 0.3) {
        const ringScale = Math.max(0.35, (0.78 - s.t) * 3.8 + 1);
        ctx.save();
        ctx.strokeStyle = '#1F1D24';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.arc(s.endX, s.endY, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = Math.abs(s.t - 0.78) <= 0.12 ? '#F0B429' : '#E86F8C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(s.endX, s.endY, Math.max(14, 46 * ringScale), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.fillStyle = s.accent;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.color;
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Incoming Enemy Projectiles (numbered 1-4 for direct OSLO-head deflect!)
    if (state.enemyProjectiles) {
      for (const p of state.enemyProjectiles) {
        if (p.elapsed < 0 || (p.resolved && !p.deflected)) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#1F1D24';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 26px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p.quad), 0, 2);
        ctx.restore();
      }
    }

    // 6. Ally Sticker Slap Pop (Battle Mode)
    if (state.allyBurst) {
      const ab = state.allyBurst;
      const img = getStickerImage(ab.id, 'befriended');
      if (img.complete) {
        ctx.save();
        const pop = ab.t < 0.2 ? 1.8 - ab.t * 4 : 1.0;
        const alpha = ab.t > 0.72 ? (1 - ab.t) * 3.5 : 1;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.translate(860, 560);
        ctx.rotate(Math.sin(ab.t * 14) * 0.08);
        ctx.scale(pop, pop);
        ctx.drawImage(img, -95, -95, 190, 190);
        ctx.restore();
      }
    }

    // 7. Particles & Confetti
    if (state.particles) {
      for (const pt of state.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot || 0);
        ctx.fillStyle = pt.color;
        if (pt.shape === 'heart') {
          ctx.font = `${Math.round(pt.size * 3.2)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('❤️', 0, 0);
        } else if (pt.shape === 'note') {
          ctx.font = `${Math.round(pt.size * 3.2)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('🎵', 0, 0);
        } else if (pt.shape === 'confetti') {
          ctx.fillRect(-pt.size, -pt.size * 0.6, pt.size * 2, pt.size * 1.2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 8. Speech Bubble & Floating Text Callouts
    if (state.speechBubble && state.speechBubble.life > 0) {
      const sb = state.speechBubble;
      ctx.save();
      ctx.globalAlpha = Math.min(1, sb.life * 2);
      ctx.font = '700 19px "Fredoka", "Noto Sans SC", sans-serif';
      const w = Math.min(A4_W - 100, ctx.measureText(sb.text).width + 46);
      const bx = Math.max(36, Math.min(A4_W - w - 36, sb.x - w / 2));
      const by = Math.max(58, sb.y);
      ctx.fillStyle = 'rgba(255, 253, 247, 0.97)';
      ctx.strokeStyle = '#1F1D24';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, w, 46, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1F1D24';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sb.text, bx + w / 2, by + 23);
      ctx.restore();
    }

    if (state.floaters) {
      for (const fl of state.floaters) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, fl.life / fl.maxLife);
        ctx.font = `700 ${Math.round(30 * (fl.scale || 1))}px "Fredoka", "Noto Sans SC", sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#FFFDF7';
        ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = fl.color;
        ctx.fillText(fl.text, fl.x, fl.y);
        ctx.restore();
      }
    }
  }
}
