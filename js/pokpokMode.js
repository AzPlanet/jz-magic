/**
 * MODE 1: Pok Pok Style Montessori Open-Ended Sensory Playroom on the A4 Paper!
 * Zero text barriers, zero fail states — every single stroke & sticker on the A4 sheet
 * is a joyful, responsive, cause-and-effect acoustic toy, now upgraded with:
 * - 8 Plants vs. Zombies holographic stickers on an upper-right hand-drawn green lawn
 * - Magnetic Interactive VS Bar supporting ANY 2 characters (Monsters, PvZ, OSLO, Ink-Blot)
 *   with 26+ iconic signature matchup combos & bespoke animated showdowns!
 */

import { A4_W, A4_H, ZONES, pointInRect, pointInCircle } from './a4Layout.js';
import { audio } from './audio.js';
import { FIGHTER_META, getMatchupConfig, pickRandomMatchup } from './vsBattles.js';

const DOODLE_SETS = [
  { emoji: '☀️', bg: '#FFF4C2' },
  { emoji: '🦋', bg: '#E3F3FC' },
  { emoji: '🌸', bg: '#FDE7EE' },
  { emoji: '⭐', bg: '#FFF2CC' },
  { emoji: '🌈', bg: '#F3E8FF' },
  { emoji: '🎵', bg: '#E2F7E9' },
];

export class PokPokMode {
  constructor(app = null) {
    this.app = app;
    this.state = null;
    this.dragTarget = null;
    this.seqStep = 0;
    this.seqTimer = 0;
    this.hasTouched = false;
    this.lastComboId = '';
    this.reset();
  }

  get lang() {
    return (this.app && this.app.lang) || 'zh';
  }

  reset() {
    const monsterStickers = ZONES.stickerLadder.slots.map((s, idx) => ({
      ...s,
      source: 'ladder',
      faction: 'monster',
      homeX: s.x,
      homeY: s.y,
      mood: 'happy',
      scale: 1,
      rot: (idx % 2 === 0 ? -1 : 1) * 0.04,
      dragging: false,
      zOrder: idx,
      wiggle: 0,
      vsSlot: null,
    }));

    const pvzStickers = ZONES.pvzLawn.slots.map((s, idx) => ({
      ...s,
      source: 'pvz',
      homeX: s.x,
      homeY: s.y,
      mood: 'happy',
      scale: 1,
      rot: (idx % 2 === 0 ? -1 : 1) * 0.03,
      dragging: false,
      zOrder: 6 + idx,
      wiggle: 0,
      vsSlot: null,
    }));

    this.state = {
      mode: 'pokpok',
      lang: this.lang,
      pointer: { x: 700, y: 500 },
      screenShake: 0,
      flagWind: 0,
      catapultPull: 0,
      netGuard: 0,
      netFlash: 0,
      netStrings: [0, 0, 0, 0, 0],

      orbs: ZONES.orbCard.orbs.map((o) => ({
        ...o,
        homeX: o.x,
        homeY: o.y,
        vx: 0,
        vy: 0,
        squash: 0,
        dragging: false,
        selected: false,
      })),
      pinkGridCells: new Array(27).fill(null),

      osloRows: ZONES.osloRows.map(() => ({
        beadT: 1,
        letterJumps: [0, 0, 0, 0],
      })),

      gateFlash: 0,
      badge6xBounce: 0,
      badge100Bounce: 0,
      badge60Bounce: 0,
      inkBlot: {
        x: ZONES.inkBlot.cx,
        y: ZONES.inkBlot.cy,
        homeX: ZONES.inkBlot.cx,
        homeY: ZONES.inkBlot.cy,
        happy: false,
        crownBounce: 0,
        visible: true,
        dragging: false,
        vsSlot: null,
      },

      osloAnim: { bounce: 0, shake: 0, armWave: 0, spin: 0, pinwheelAngle: 0, pinwheelVel: 0 },
      osloQuadGlow: [0, 0, 0, 0],
      osloQuadDeflect: [0, 0, 0, 0],
      osloQuadDoodles: [null, null, null, null],
      constellationMask: new Array(16).fill(false),
      redQuadStamps: [null, null, null, null],

      stickers: [...monsterStickers, ...pvzStickers],

      // Interactive VS Bar Battle State!
      vsDuel: {
        leftId: null,
        rightId: null,
        dragHighlight: false,
        hoverSide: null, // 'left' | 'right' | null while dragging a fighter over VS bar
        active: false,
        finished: false,
        elapsed: 0,
        duration: 3.9,
        config: null,
        beatIdx: 0,
        projectiles: [],
        shockwaves: [],
        flyingProps: [],
        leftPose: { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'happy' },
        rightPose: { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'happy' },
        discoAlpha: 0,
        eclipseProgress: 0,
        beamProgress: 0,
        snowmanAlpha: 0,
        winnerCrown: 0,
      },

      clouds: [],
      trails: [],
      marbles: [],
      butterflies: [],
      polkaDots: [],
      particles: [],
      floaters: [],
      starburstWave: 0,
    };
    this.dragTarget = null;
  }

  refreshLanguage() {
    this.state.lang = this.lang;
    const vs = this.state.vsDuel;
    if (vs && vs.leftId && vs.rightId) {
      vs.config = getMatchupConfig(vs.leftId, vs.rightId, this.lang);
    }
  }

  tidyAll() {
    audio.playWindChime();
    this._clearVsArena(false);
    for (const s of this.state.stickers) {
      s.dragging = false;
      s.vsSlot = null;
      s.x = s.homeX;
      s.y = s.homeY;
      s.scale = 1;
      s.rot = 0;
      s.mood = 'happy';
    }
    this.state.inkBlot.x = this.state.inkBlot.homeX;
    this.state.inkBlot.y = this.state.inkBlot.homeY;
    this.state.inkBlot.dragging = false;
    this.state.inkBlot.vsSlot = null;
    for (const o of this.state.orbs) {
      o.dragging = false;
      o.returning = false;
      o.x = o.homeX;
      o.y = o.homeY;
    }
    for (const r of this.state.osloRows) {
      r.beadT = 1;
    }
    this.state.pinkGridCells.fill(null);
    this.state.constellationMask.fill(false);
    this._spawnSparkles(700, 495, '#F0B429', 18);
  }

  _clearVsArena(returnSeatedHome = true) {
    const vs = this.state.vsDuel;
    if (returnSeatedHome) {
      for (const s of this.state.stickers) {
        if (s.vsSlot) {
          s.vsSlot = null;
          s.x = s.homeX;
          s.y = s.homeY;
          s.scale = 1;
          s.rot = 0;
          s.mood = 'happy';
        }
      }
      if (this.state.inkBlot.vsSlot) {
        this.state.inkBlot.vsSlot = null;
        this.state.inkBlot.x = this.state.inkBlot.homeX;
        this.state.inkBlot.y = this.state.inkBlot.homeY;
      }
    }
    vs.leftId = null;
    vs.rightId = null;
    vs.active = false;
    vs.finished = false;
    vs.elapsed = 0;
    vs.config = null;
    vs.beatIdx = 0;
    vs.projectiles = [];
    vs.shockwaves = [];
    vs.flyingProps = [];
    vs.discoAlpha = 0;
    vs.eclipseProgress = 0;
    vs.beamProgress = 0;
    vs.snowmanAlpha = 0;
    vs.winnerCrown = 0;
    vs.leftPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'happy' };
    vs.rightPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'happy' };
  }

  _seatFighter(fighterId, side) {
    const vs = this.state.vsDuel;
    const slotPos = side === 'left' ? ZONES.vsArena.leftSlot : ZONES.vsArena.rightSlot;
    const otherSide = side === 'left' ? 'right' : 'left';
    const currentInSlot = side === 'left' ? vs.leftId : vs.rightId;
    const currentInOther = otherSide === 'left' ? vs.leftId : vs.rightId;

    // If this same fighter was already seated on the opposite side, swap cleanly!
    if (currentInOther === fighterId) {
      if (currentInSlot && currentInSlot !== fighterId) {
        this._placeTokenAtSlot(currentInSlot, otherSide);
        if (otherSide === 'left') vs.leftId = currentInSlot;
        else vs.rightId = currentInSlot;
      } else {
        if (otherSide === 'left') vs.leftId = null;
        else vs.rightId = null;
      }
    } else if (currentInSlot && currentInSlot !== fighterId) {
      // Return previous occupant smoothly home
      this._returnFighterHome(currentInSlot);
    }

    if (side === 'left') vs.leftId = fighterId;
    else vs.rightId = fighterId;

    this._placeTokenAtSlot(fighterId, side);
    audio.playStickerSlap();
    audio.playMonsterVoice(fighterId);
    const meta = FIGHTER_META[fighterId] || FIGHTER_META.oslo;
    this._spawnSparkles(slotPos.x, slotPos.y, meta.color, 14);

    if (vs.leftId && vs.rightId) {
      this._startVsShowdown();
    } else {
      vs.active = false;
      vs.finished = false;
      vs.config = null;
      vs.projectiles = [];
      vs.shockwaves = [];
      vs.flyingProps = [];
      vs.discoAlpha = 0;
      vs.eclipseProgress = 0;
      vs.beamProgress = 0;
      vs.snowmanAlpha = 0;
      vs.winnerCrown = 0;
    }
  }

  _placeTokenAtSlot(fighterId, side) {
    const slotPos = side === 'left' ? ZONES.vsArena.leftSlot : ZONES.vsArena.rightSlot;
    const st = this.state.stickers.find((s) => s.id === fighterId);
    if (st) {
      st.vsSlot = side;
      st.dragging = false;
      st.x = slotPos.x;
      st.y = slotPos.y;
      st.scale = 1.24;
      st.rot = 0;
      st.mood = 'battle';
      st.zOrder = Math.max(...this.state.stickers.map((x) => x.zOrder)) + 1;
    } else if (fighterId === 'ink_crown') {
      this.state.inkBlot.vsSlot = side;
      this.state.inkBlot.dragging = false;
      this.state.inkBlot.x = this.state.inkBlot.homeX;
      this.state.inkBlot.y = this.state.inkBlot.homeY;
    }
  }

  _returnFighterHome(fighterId) {
    const st = this.state.stickers.find((s) => s.id === fighterId);
    if (st) {
      st.vsSlot = null;
      st.x = st.homeX;
      st.y = st.homeY;
      st.scale = 1;
      st.rot = 0;
      st.mood = 'happy';
    } else if (fighterId === 'ink_crown') {
      this.state.inkBlot.vsSlot = null;
      this.state.inkBlot.x = this.state.inkBlot.homeX;
      this.state.inkBlot.y = this.state.inkBlot.homeY;
    }
  }

  _unseatSide(side) {
    const vs = this.state.vsDuel;
    const oldId = side === 'left' ? vs.leftId : vs.rightId;
    if (!oldId) return;
    if (side === 'left') vs.leftId = null;
    else vs.rightId = null;
    vs.active = false;
    vs.finished = false;
    vs.config = null;
    vs.projectiles = [];
    vs.shockwaves = [];
    vs.flyingProps = [];
    vs.discoAlpha = 0;
    vs.eclipseProgress = 0;
    vs.beamProgress = 0;
    vs.snowmanAlpha = 0;
    vs.winnerCrown = 0;
  }

  _startRandomVs() {
    this._clearVsArena(true);
    const [a, b] = pickRandomMatchup(this.lastComboId);
    this._seatFighter(a, 'left');
    this._seatFighter(b, 'right');
  }

  _startVsShowdown() {
    const vs = this.state.vsDuel;
    if (!vs.leftId || !vs.rightId) return;
    const cfg = getMatchupConfig(vs.leftId, vs.rightId, this.lang);
    this.lastComboId = cfg.comboId;

    vs.config = cfg;
    vs.active = true;
    vs.finished = false;
    vs.elapsed = 0;
    vs.duration = cfg.duration || 3.9;
    vs.beatIdx = 0;
    vs.projectiles = [];
    vs.shockwaves = [];
    vs.flyingProps = [];
    vs.discoAlpha = 0;
    vs.eclipseProgress = 0;
    vs.beamProgress = 0;
    vs.snowmanAlpha = 0;
    vs.winnerCrown = 0;
    vs.leftPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'battle' };
    vs.rightPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, mood: 'battle' };

    audio.playVsStart();
    this._spawnSparkles(ZONES.vsArena.center.x, ZONES.vsArena.center.y, cfg.fxColor, 20);
  }

  _addFloater(x, y, text, color, scale = 1) {
    this.state.floaters.push({ x, y, text, color, scale, life: 1.25, maxLife: 1.25 });
  }

  _playPvzTapBurst(st) {
    const id = st.id;
    if (id === 'peashooter') {
      this._spawnSparkles(st.x + 24, st.y, '#69D842', 10);
      this._addFloater(st.x, st.y - 34, 'PEW! 🌱', '#3D9E28', 0.85);
    } else if (id === 'sunflower') {
      this._spawnSparkles(st.x, st.y, '#FFD43B', 14);
      this._addFloater(st.x, st.y - 34, '☀️ +25', '#D68A00', 0.85);
    } else if (id === 'snow_pea') {
      this._spawnSparkles(st.x, st.y, '#64D8FF', 12);
      this._addFloater(st.x, st.y - 34, '❄️ BRRR!', '#1B7FC4', 0.85);
    } else if (id === 'cherry_bomb') {
      this._spawnSparkles(st.x, st.y, '#FF4F40', 14);
      this._addFloater(st.x, st.y - 34, '💥 3..2..1!', '#D63B3B', 0.85);
    } else if (id === 'disco_zombie') {
      this._spawnEmojiParticles(st.x, st.y, 'note', 4);
    } else if (id === 'gargantuar') {
      this.state.screenShake = 0.16;
      this._spawnSparkles(st.x, st.y, '#C7582E', 12);
    }
  }

  onPointerDown(pt) {
    this.state.pointer = pt;
    this.state.lang = this.lang;
    if (!this.hasTouched) {
      this.hasTouched = true;
      const w = document.getElementById('pokpok-whisper');
      if (w) w.classList.add('faded');
    }

    const va = ZONES.vsArena;
    const vs = this.state.vsDuel;
    const hasFighters = !!(vs.leftId || vs.rightId);

    // 0. Check Interactive VS Bar Controls first!
    if (!hasFighters) {
      // Compact "🎲 随机VS" chip at top of VS bar
      if (pointInRect(pt.x, pt.y, va.idleRandomBtn, 6)) {
        this._startRandomVs();
        return;
      }
    } else {
      // Action pills when 2 fighters seated (Replay / Random / Clear)
      if (vs.leftId && vs.rightId) {
        if (pointInRect(pt.x, pt.y, va.btnReplay, 5)) {
          this._startVsShowdown();
          return;
        }
        if (pointInRect(pt.x, pt.y, va.btnRandom, 5)) {
          this._startRandomVs();
          return;
        }
        if (pointInRect(pt.x, pt.y, va.btnClear, 5)) {
          audio.playWindChime();
          this._clearVsArena(true);
          return;
        }
        // Tapping the big center VS badge also replays the battle!
        if (pointInCircle(pt.x, pt.y, va.center.x, va.center.y, 38)) {
          this._startVsShowdown();
          return;
        }
      } else {
        // 1 fighter seated: check "OSLO 应战" button on the empty slot + Random + Clear
        const emptySide = vs.leftId ? 'right' : 'left';
        const emptyPos = emptySide === 'left' ? va.leftSlot : va.rightSlot;
        const osloBtn = {
          x: emptyPos.x - va.osloJoinBtnW / 2,
          y: emptyPos.y + emptyPos.r + 12,
          w: va.osloJoinBtnW,
          h: va.osloJoinBtnH,
        };
        if (pointInRect(pt.x, pt.y, osloBtn, 6) || pointInCircle(pt.x, pt.y, emptyPos.x, emptyPos.y, emptyPos.r)) {
          this._seatFighter('oslo', emptySide);
          return;
        }
        if (pointInRect(pt.x, pt.y, va.btnRandom, 6)) {
          this._startRandomVs();
          return;
        }
        if (pointInRect(pt.x, pt.y, va.btnClear, 6)) {
          audio.playWindChime();
          this._clearVsArena(true);
          return;
        }
      }

      // Clicking a virtual fighter ('oslo' or 'ink_crown') seated in VS unseats it cleanly
      if (vs.leftId && (vs.leftId === 'oslo' || vs.leftId === 'ink_crown') && pointInCircle(pt.x, pt.y, va.leftSlot.x, va.leftSlot.y, va.leftSlot.r)) {
        audio.playStickerPeel();
        this._returnFighterHome(vs.leftId);
        this._unseatSide('left');
        return;
      }
      if (vs.rightId && (vs.rightId === 'oslo' || vs.rightId === 'ink_crown') && pointInCircle(pt.x, pt.y, va.rightSlot.x, va.rightSlot.y, va.rightSlot.r)) {
        audio.playStickerPeel();
        this._returnFighterHome(vs.rightId);
        this._unseatSide('right');
        return;
      }
    }

    // 1. Check ALL Stickers (6 Monster Ladder + 8 PvZ Lawn, top-most zOrder first!)
    const sortedSt = [...this.state.stickers].sort((a, b) => b.zOrder - a.zOrder);
    for (const st of sortedSt) {
      const hitR = st.vsSlot ? st.r * 1.38 : st.r * 1.15;
      if (pointInCircle(pt.x, pt.y, st.x, st.y, hitR)) {
        if (st.vsSlot) {
          this._unseatSide(st.vsSlot);
          st.vsSlot = null;
        }
        st.dragging = true;
        st.zOrder = Math.max(...this.state.stickers.map((x) => x.zOrder)) + 1;
        st.scale = 1.2;
        st.mood = 'befriended';
        vs.dragHighlight = true;
        audio.playStickerPeel();
        audio.playMonsterVoice(st.id);
        this._spawnSparkles(st.x, st.y, '#FFE066', 10);
        if (st.source === 'pvz') this._playPvzTapBurst(st);
        this.dragTarget = { type: 'sticker', obj: st, ox: pt.x - st.x, oy: pt.y - st.y };
        return;
      }
    }

    // 2. Check the 6 Colored Orbs (squish + drag to mix!)
    for (const orb of this.state.orbs) {
      if (pointInCircle(pt.x, pt.y, orb.x, orb.y, orb.r + 10)) {
        orb.dragging = true;
        orb.squash = 0.45;
        audio.playJellyBloop(orb.element);
        this._spawnSparkles(orb.x, orb.y, orb.color, 10);
        this.dragTarget = { type: 'orb', obj: orb, ox: pt.x - orb.x, oy: pt.y - orb.y };
        return;
      }
    }

    // 3. Check 6 OSLO VS Beads & Letters (only when VS slots are empty so it never clashes!)
    if (!hasFighters) {
      for (let i = 0; i < ZONES.osloRows.length; i++) {
        const r = ZONES.osloRows[i];
        const rs = this.state.osloRows[i];
        const bx = r.lineX1 + (r.endX - r.lineX1) * rs.beadT;
        if (pointInCircle(pt.x, pt.y, bx, r.y, 28)) {
          audio.playBeadSlide(rs.beadT);
          if (r.symbol === '◇') {
            audio.playWindChime();
            this._spawnCloud(bx, r.y, '#FFE066', '#E86F8C', 110);
          }
          this.dragTarget = { type: 'bead', rowIdx: i };
          return;
        }
        // Tap O-S-L-O letters!
        for (let li = 0; li < 4; li++) {
          const lx = r.osloX + li * 36;
          if (pointInCircle(pt.x, pt.y, lx, r.y, 22)) {
            rs.letterJumps[li] = 1;
            audio.playKalimba(i + li);
            this._spawnSparkles(lx, r.y - 12, '#E86F8C', 7);
            return;
          }
        }
      }
    }

    // 4. Pink 3x9 Musical Xylophone Grid
    const g = ZONES.orbCard.grid;
    if (pointInRect(pt.x, pt.y, g, 8)) {
      this._tapXylophoneCell(pt.x, pt.y);
      this.dragTarget = { type: 'xylo' };
      return;
    }

    // 5. Pink Oslo Flag (Wind Gust + Butterflies!)
    if (pointInRect(pt.x, pt.y, ZONES.flag.hitBox)) {
      this.state.flagWind = 1.25;
      audio.playWindChime();
      const bCols = ['#FF9AB5', '#8AD6FF', '#FFE066', '#B39DDB'];
      for (let k = 0; k < 3; k++) {
        this.state.butterflies.push({
          x: ZONES.flag.cloth.x + 80 + Math.random() * 60,
          y: ZONES.flag.cloth.y + 40 + Math.random() * 70,
          vx: 85 + Math.random() * 80,
          vy: -25 + Math.random() * 55,
          rot: (Math.random() - 0.5) * 0.4,
          phase: Math.random() * 6,
          color: bCols[Math.floor(Math.random() * bCols.length)],
          life: 4.5,
        });
      }
      return;
    }

    // 6. Black Checkered Net (Strummable Harp + Paint Catapult!)
    const cat = ZONES.catapult;
    if (pointInCircle(pt.x, pt.y, cat.cx, cat.cy, cat.hitRadius)) {
      this._strumNet(pt);
      this.state.catapultPull = 0.8;
      this.dragTarget = { type: 'net', lastStrumIdx: -1 };
      return;
    }

    // 7. Center OSLO 1-2-3-4 Head Quadrants (Pop-up Doodles + Percussion!)
    for (let i = 0; i < 4; i++) {
      const q = ZONES.oslo.quads[i];
      if (pointInRect(pt.x, pt.y, q)) {
        const pick = DOODLE_SETS[Math.floor(Math.random() * DOODLE_SETS.length)];
        this.state.osloQuadDoodles[i] = { ...pick, life: 2.2 };
        this.state.osloAnim.bounce = 1;
        this.state.osloAnim.armWave = 1;
        audio.playKalimba(i * 2);
        this._spawnSparkles(q.cx, q.cy, q.color, 10);
        return;
      }
    }

    // 8. OSLO 16-Dot Constellation Chest (Firefly light-up!)
    if (pointInRect(pt.x, pt.y, ZONES.oslo.chest, 8)) {
      const nextOff = this.state.constellationMask.findIndex((v) => !v);
      if (nextOff >= 0) {
        this.state.constellationMask[nextOff] = true;
        audio.playKalimba(nextOff);
        this._spawnSparkles(ZONES.oslo.chest.cx, ZONES.oslo.chest.cy, '#F0B429', 9);
        if (this.state.constellationMask.every(Boolean)) {
          audio.playStarburst();
          this.state.osloAnim.spin = 1;
          this.state.osloAnim.bounce = 1;
          this.state.starburstWave = 1;
          this._spawnConfetti(ZONES.oslo.cx, 560, 28);
          setTimeout(() => this.state.constellationMask.fill(false), 1800);
        }
      }
      return;
    }

    // 9. Red 8-Ray Star Core Pinwheel (Spin & Aurora!)
    if (pointInRect(pt.x, pt.y, ZONES.oslo.starCore, 10)) {
      this.state.osloAnim.pinwheelVel = Math.min(22, this.state.osloAnim.pinwheelVel + 9);
      this.state.starburstWave = Math.min(1, this.state.starburstWave + 0.55);
      audio.playPinwheelWhoosh(this.state.osloAnim.pinwheelVel / 10);
      this._spawnSparkles(ZONES.oslo.starCore.cx, ZONES.oslo.starCore.cy, '#D63B3B', 14);
      this._spawnSparkles(ZONES.oslo.starCore.cx, ZONES.oslo.starCore.cy, '#F0B429', 10);
      return;
    }

    // 10. Far Lower-Right Red 1-2-3-4 Stamp Pad!
    for (let i = 0; i < 4; i++) {
      const q = ZONES.redGrid.quads[i];
      if (pointInRect(pt.x, pt.y, q)) {
        const pick = DOODLE_SETS[(i + Math.floor(Math.random() * 3)) % DOODLE_SETS.length];
        this.state.redQuadStamps[i] = { emoji: pick.emoji, life: 2.4 };
        this.state.osloAnim.armWave = 0.8;
        audio.playHarpString(i * 2 + 1);
        this._spawnSparkles(q.cx, q.cy, '#E86F8C', 10);
        return;
      }
    }

    // 11. Bottom-Left Toys: Star-Gate, 6x, 100, 60, Crowned Ink-Blot (now also draggable into VS!)
    if (pointInRect(pt.x, pt.y, ZONES.starGate, 10)) {
      this.state.gateFlash = 1;
      audio.playJellyBloop('blue');
      const cols = ['#1B7FC4', '#E86F8C', '#D63B3B', '#F0B429', '#3A9A4E'];
      this.state.marbles.push({
        t: 0,
        x: ZONES.inkRoad[0].x,
        y: ZONES.inkRoad[0].y,
        color: cols[Math.floor(Math.random() * cols.length)],
      });
      return;
    }

    if (pointInCircle(pt.x, pt.y, this.state.inkBlot.x, this.state.inkBlot.y, 62)) {
      this.state.inkBlot.crownBounce = 1;
      this.state.inkBlot.happy = true;
      this.state.inkBlot.dragging = true;
      vs.dragHighlight = true;
      audio.playMonsterVoice('ink_crown');
      this._spawnSparkles(this.state.inkBlot.x, this.state.inkBlot.y - 20, '#F0B429', 14);
      this._spawnEmojiParticles(this.state.inkBlot.x, this.state.inkBlot.y, 'heart', 4);
      this.dragTarget = {
        type: 'inkblot',
        startX: pt.x,
        startY: pt.y,
        ox: pt.x - this.state.inkBlot.x,
        oy: pt.y - this.state.inkBlot.y,
      };
      return;
    }

    if (pointInCircle(pt.x, pt.y, ZONES.badge6x.cx, ZONES.badge6x.cy, 58)) {
      this.state.badge6xBounce = 1;
      audio.playMagicMix();
      const cols = ['#1B7FC4', '#E86F8C', '#D63B3B', '#F0B429', '#3A9A4E', '#8E5CD6'];
      for (let i = 0; i < 6; i++) {
        this.state.polkaDots.push({
          x: ZONES.badge6x.cx,
          y: ZONES.badge6x.cy,
          vx: -180 + Math.random() * 440,
          vy: -260 - Math.random() * 220,
          r: 14 + Math.random() * 10,
          color: cols[i],
          life: 5.5,
        });
      }
      return;
    }

    if (pointInCircle(pt.x, pt.y, ZONES.badge100.cx, ZONES.badge100.cy, 46)) {
      this.state.badge100Bounce = 1;
      audio.playJellyBloop('pink');
      this._spawnSparkles(ZONES.badge100.cx, ZONES.badge100.cy, '#E86F8C', 14);
      return;
    }

    if (pointInCircle(pt.x, pt.y, ZONES.badge60.cx, ZONES.badge60.cy, 52)) {
      this.state.badge60Bounce = 1;
      audio.playKalimba(5);
      this._spawnEmojiParticles(ZONES.badge60.cx, ZONES.badge60.cy, 'note', 5);
      return;
    }

    // 12. Open blank paper -> Fading Watercolor Starlight Finger-Trail!
    const trailColors = ['#8AD6FF', '#FF9AB5', '#FFD166', '#B39DDB', '#8EE3A4'];
    const trail = {
      color: trailColors[Math.floor(Math.random() * trailColors.length)],
      points: [pt],
      life: 2.8,
      maxLife: 2.8,
    };
    this.state.trails.push(trail);
    audio.playKalimba(Math.floor(pt.x / 180));
    this.dragTarget = { type: 'trail', obj: trail };
  }

  onPointerMove(pt) {
    this.state.pointer = pt;
    if (!this.dragTarget) return;

    const dt = this.dragTarget;
    const va = ZONES.vsArena;
    const vs = this.state.vsDuel;

    if (dt.type === 'sticker') {
      const st = dt.obj;
      const nx = Math.max(50, Math.min(A4_W - 50, pt.x - dt.ox));
      const ny = Math.max(50, Math.min(A4_H - 50, pt.y - dt.oy));
      st.rot = Math.max(-0.35, Math.min(0.35, (nx - st.x) * 0.015));
      st.x = nx;
      st.y = ny;

      if (pointInRect(st.x, st.y, va.bounds, 22)) {
        vs.hoverSide = st.x < va.center.x ? 'left' : 'right';
      } else {
        vs.hoverSide = null;
      }
    } else if (dt.type === 'inkblot') {
      const ib = this.state.inkBlot;
      if (Math.hypot(pt.x - dt.startX, pt.y - dt.startY) > 16) {
        ib.x = Math.max(55, Math.min(A4_W - 55, pt.x - dt.ox));
        ib.y = Math.max(55, Math.min(A4_H - 55, pt.y - dt.oy));
        vs.hoverSide = pointInRect(ib.x, ib.y, va.bounds, 24)
          ? (ib.x < va.center.x ? 'left' : 'right')
          : null;
      }
    } else if (dt.type === 'orb') {
      const o = dt.obj;
      o.x = Math.max(45, Math.min(A4_W - 45, pt.x - dt.ox));
      o.y = Math.max(45, Math.min(A4_H - 45, pt.y - dt.oy));
    } else if (dt.type === 'bead') {
      const r = ZONES.osloRows[dt.rowIdx];
      const rs = this.state.osloRows[dt.rowIdx];
      const nt = Math.max(0, Math.min(1, (pt.x - r.lineX1) / (r.endX - r.lineX1)));
      if (Math.abs(nt - rs.beadT) > 0.14) {
        audio.playBeadSlide(nt);
        this._spawnSparkles(r.lineX1 + (r.endX - r.lineX1) * nt, r.y, '#FFE066', 4);
      }
      rs.beadT = nt;
    } else if (dt.type === 'xylo') {
      this._tapXylophoneCell(pt.x, pt.y);
    } else if (dt.type === 'net') {
      this._strumNet(pt);
    } else if (dt.type === 'trail') {
      dt.obj.points.push(pt);
      dt.obj.life = 2.8;
    }
  }

  onPointerUp() {
    if (!this.dragTarget) return;
    const dt = this.dragTarget;
    const va = ZONES.vsArena;
    const vs = this.state.vsDuel;
    vs.dragHighlight = false;
    vs.hoverSide = null;

    if (dt.type === 'sticker') {
      const st = dt.obj;
      st.dragging = false;

      // Did the user drop this character inside the VS Bar?!
      if (pointInRect(st.x, st.y, va.bounds, 22)) {
        const dropSide = st.x < va.center.x ? 'left' : 'right';
        this._seatFighter(st.id, dropSide);
        this.dragTarget = null;
        return;
      }

      st.scale = 1;
      st.rot = (Math.random() - 0.5) * 0.12;
      audio.playStickerSlap();

      // Check friendship high-five or playful rival spark with another sticker on the paper!
      for (const other of this.state.stickers) {
        if (other !== st && !other.vsSlot && Math.hypot(st.x - other.x, st.y - other.y) < 100) {
          const isPvzClash =
            (st.faction === 'plant' && other.faction === 'zombie') ||
            (st.faction === 'zombie' && other.faction === 'plant');
          if (isPvzClash) {
            audio.playPeaPop();
            this._spawnSparkles((st.x + other.x) / 2, (st.y + other.y) / 2, '#FFE066', 14);
            this._addFloater((st.x + other.x) / 2, (st.y + other.y) / 2 - 28, '⚡ VS!', '#D63B3B', 0.95);
          } else {
            audio.playMagicMix();
            other.mood = 'befriended';
            this._spawnEmojiParticles((st.x + other.x) / 2, (st.y + other.y) / 2, 'heart', 6);
          }
        }
      }
      if (pointInRect(st.x, st.y, { x: ZONES.oslo.head.x - 40, y: ZONES.oslo.head.y - 40, w: 290, h: 350 })) {
        this.state.osloAnim.bounce = 1;
        this.state.osloAnim.armWave = 1;
        audio.playVictory();
        this._spawnEmojiParticles(ZONES.oslo.cx, 540, 'heart', 7);
      }
      if (pointInCircle(st.x, st.y, ZONES.inkBlot.cx, ZONES.inkBlot.cy, 95)) {
        this.state.inkBlot.happy = true;
        this.state.inkBlot.crownBounce = 1;
        audio.playMagicMix();
        this._spawnEmojiParticles(ZONES.inkBlot.cx, ZONES.inkBlot.cy, 'heart', 6);
      }
    } else if (dt.type === 'inkblot') {
      const ib = this.state.inkBlot;
      ib.dragging = false;
      if (pointInRect(ib.x, ib.y, va.bounds, 24)) {
        const dropSide = ib.x < va.center.x ? 'left' : 'right';
        this._seatFighter('ink_crown', dropSide);
      }
      // Return Ink-Blot home smoothly (its die-cut sticker copy battles in VS!)
      ib.x = ib.homeX;
      ib.y = ib.homeY;
    } else if (dt.type === 'orb') {
      const o = dt.obj;
      o.dragging = false;
      o.squash = -0.35;

      let mixed = false;
      for (const other of this.state.orbs) {
        if (other !== o && Math.hypot(o.x - other.x, o.y - other.y) < 76) {
          mixed = true;
          audio.playMagicMix();
          this._spawnCloud((o.x + other.x) / 2, (o.y + other.y) / 2, o.color, other.color, 175);
          this._spawnConfetti((o.x + other.x) / 2, (o.y + other.y) / 2, 22);
          break;
        }
      }
      if (!mixed && Math.hypot(o.x - ZONES.oslo.cx, o.y - 590) < 150) {
        audio.playMagicMix();
        this.state.osloAnim.bounce = 1;
        this.state.osloAnim.spin = 1;
        this._spawnCloud(ZONES.oslo.cx, 580, o.color, '#FFE066', 180);
      }
      for (const st of this.state.stickers) {
        if (Math.hypot(o.x - st.x, o.y - st.y) < 85) {
          audio.playMonsterVoice(st.id);
          st.mood = 'befriended';
          this._spawnSparkles(st.x, st.y, o.color, 16);
        }
      }

      if (mixed || Math.hypot(o.x - o.homeX, o.y - o.homeY) > 120) {
        o.returning = true;
      }
    }

    this.dragTarget = null;
  }

  // ==================== CHOREOGRAPHED VS MATCHUP ANIMATION ENGINE ====================

  _updateVsBattle(dt) {
    const vs = this.state.vsDuel;
    if (!vs.active && !vs.finished) return;
    const cfg = vs.config;
    if (!cfg) return;

    const L = ZONES.vsArena.leftSlot;
    const R = ZONES.vsArena.rightSlot;
    const C = ZONES.vsArena.center;

    // Update VS projectiles, shockwaves, and flying props
    for (let i = vs.projectiles.length - 1; i >= 0; i--) {
      const p = vs.projectiles[i];
      p.t += dt / p.dur;
      if (p.t >= 1) {
        if (p.onHit) p.onHit();
        vs.projectiles.splice(i, 1);
        continue;
      }
      const arc = Math.sin(p.t * Math.PI) * (p.arc || 0);
      p.x = p.x0 + (p.x1 - p.x0) * p.t;
      p.y = p.y0 + (p.y1 - p.y0) * p.t - arc;
      p.rot = (p.rot || 0) + (p.vrot || 8) * dt;
    }

    for (let i = vs.shockwaves.length - 1; i >= 0; i--) {
      const sw = vs.shockwaves[i];
      sw.t += dt / sw.dur;
      if (sw.t >= 1) vs.shockwaves.splice(i, 1);
    }

    for (let i = vs.flyingProps.length - 1; i >= 0; i--) {
      const fp = vs.flyingProps[i];
      fp.life -= dt;
      fp.x += fp.vx * dt;
      fp.y += fp.vy * dt;
      fp.vy += 460 * dt;
      fp.rot += fp.vrot * dt;
      if (fp.life <= 0) vs.flyingProps.splice(i, 1);
    }

    // If showdown finished, hold a lively celebration pose!
    if (vs.finished) {
      vs.winnerCrown = Math.min(1, vs.winnerCrown + dt * 3.5);
      const t = performance.now() / 1000;
      const winBobL = (cfg.winner === 'left' || cfg.winner === 'both') ? Math.abs(Math.sin(t * 5)) * -10 : 0;
      const winBobR = (cfg.winner === 'right' || cfg.winner === 'both') ? Math.abs(Math.sin(t * 5 + 0.8)) * -10 : 0;
      vs.leftPose.dy += (winBobL - vs.leftPose.dy) * Math.min(1, dt * 10);
      vs.rightPose.dy += (winBobR - vs.rightPose.dy) * Math.min(1, dt * 10);
      vs.leftPose.dx *= Math.pow(0.05, dt);
      vs.rightPose.dx *= Math.pow(0.05, dt);
      vs.leftPose.scale += ((cfg.winner === 'left' ? 1.12 : 1) - vs.leftPose.scale) * Math.min(1, dt * 6);
      vs.rightPose.scale += ((cfg.winner === 'right' ? 1.12 : 1) - vs.rightPose.scale) * Math.min(1, dt * 6);
      return;
    }

    vs.elapsed += dt;
    const t = vs.elapsed;
    const pSide = cfg.primarySide;
    const sSide = pSide === 'left' ? 'right' : 'left';
    const pSlot = pSide === 'left' ? L : R;
    const sSlot = sSide === 'left' ? L : R;
    const pPose = pSide === 'left' ? vs.leftPose : vs.rightPose;
    const sPose = sSide === 'left' ? vs.leftPose : vs.rightPose;
    const dir = pSide === 'left' ? 1 : -1;

    const anim = cfg.animType;

    // 1. PEA BARRAGE (Peashooter vs Conehead / Buckethead / Zombies)
    if (anim === 'pea_barrage') {
      const fireTimes = [0.45, 0.85, 1.25, 1.65, 2.05, 2.55];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isMega = idx === fireTimes.length - 1;
        pPose.dx = -dir * (isMega ? 24 : 12);
        pPose.scale = isMega ? 1.28 : 1.12;
        audio.playPeaPop(isMega ? 0.72 : 1 + idx * 0.06);
        vs.projectiles.push({
          x0: pSlot.x + dir * 36, y0: pSlot.y,
          x1: sSlot.x - dir * 24, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: isMega ? 0.44 : 0.34,
          r: isMega ? 22 : 12,
          color: '#7CE844', stroke: '#1F1D24',
          arc: isMega ? 36 : 16,
          onHit: () => {
            sPose.dx = dir * (isMega ? 28 : 14);
            sPose.rot = dir * (isMega ? 0.35 : 0.16);
            sPose.mood = 'hurt';
            this._spawnSparkles(sSlot.x, sSlot.y, '#8BFF5E', isMega ? 20 : 8);
            if (cfg.propEmoji === '🪣') audio.playMetalClang(idx);
            else audio.playHit(idx + 1, isMega);
            if (isMega) {
              this.state.screenShake = 0.28;
              vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#7CE844', maxR: 115, t: 0, dur: 0.55 });
              this._addFloater(C.x, C.y - 34, cfg.comicWord, '#2F8A1E', 1.1);
              if (cfg.propEmoji === '🚧' || cfg.propEmoji === '🪣') {
                vs.flyingProps.push({
                  emoji: cfg.propEmoji, x: sSlot.x, y: sSlot.y - 35,
                  vx: dir * 130, vy: -360, rot: 0, vrot: dir * 11, life: 1.8, size: 44,
                });
              }
            }
          },
        });
      }
      pPose.dx *= Math.pow(0.02, dt);
      pPose.scale += (1 - pPose.scale) * Math.min(1, dt * 8);
      sPose.dx *= Math.pow(0.03, dt);
      sPose.rot *= Math.pow(0.04, dt);
    }

    // 2. TORCHWOOD FIRE-PEAS (Peashooter + Magos!)
    else if (anim === 'torchwood_combo') {
      const fireTimes = [0.4, 0.85, 1.3, 1.75, 2.2];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        pPose.dx = -dir * 14;
        sPose.scale = 1.2;
        audio.playPeaPop(1 + idx * 0.08);
        // Green pea flies to center -> ignites in Magos's flame -> bursts fire-peas!
        vs.projectiles.push({
          x0: pSlot.x + dir * 32, y0: pSlot.y,
          x1: C.x, y1: C.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: 0.28, r: 13, color: '#69D842', stroke: '#1F1D24', arc: 14,
          onHit: () => {
            audio.playHit(idx + 2, true);
            this._spawnSparkles(C.x, C.y, '#FF6B2B', 14);
            this._spawnSparkles(C.x, C.y, '#FFE066', 10);
            vs.shockwaves.push({ x: C.x, y: C.y, color: '#FF6B2B', maxR: 85 + idx * 14, t: 0, dur: 0.45 });
            if (idx === fireTimes.length - 1) {
              audio.playCherryBoom();
              this._addFloater(C.x, C.y - 38, cfg.comicWord, '#D63B3B', 1.15);
              this._spawnConfetti(C.x, C.y, 34);
              pPose.mood = 'befriended';
              sPose.mood = 'befriended';
            }
          },
        });
        // Simultaneous flame tongue from Magos to center!
        vs.projectiles.push({
          x0: sSlot.x - dir * 32, y0: sSlot.y,
          x1: C.x, y1: C.y,
          x: sSlot.x, y: sSlot.y,
          t: 0, dur: 0.28, r: 15, color: '#FF5722', stroke: '#FFE066', emoji: '🔥', arc: 18,
        });
      }
      pPose.dx *= Math.pow(0.03, dt);
      sPose.scale += (1 - sPose.scale) * Math.min(1, dt * 6);
    }

    // 3. CHERRY NUKE / VOLCANO FIREWORKS / CHERRY SODA!
    else if (anim === 'cherry_nuke' || anim === 'volcano_fireworks' || anim === 'cherry_soda') {
      if (t < 1.55) {
        // Cherry Bomb swells huge & shakes violently with rising suspense!
        const charge = t / 1.55;
        pPose.scale = 1 + charge * 0.95;
        pPose.dx = (Math.random() - 0.5) * 14 * charge;
        pPose.dy = (Math.random() - 0.5) * 14 * charge;
        if (vs.beatIdx === 0 && t > 0.2) { vs.beatIdx = 1; audio.playMonsterVoice('cherry_bomb'); }
        if (vs.beatIdx === 1 && t > 0.8) { vs.beatIdx = 2; audio.playPeaPop(1.3); this._addFloater(pSlot.x, pSlot.y - 68, '3...2...1!', '#D63B3B', 0.95); }
      } else if (vs.beatIdx < 3) {
        vs.beatIdx = 3;
        pPose.scale = 1.05;
        pPose.dx = 0;
        pPose.dy = 0;
        this.state.screenShake = 0.55;
        audio.playCherryBoom();

        if (anim === 'cherry_soda') {
          // Sparkling fizzy pink + ice-blue soda bubble fountain!
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FF88B4', maxR: 185, t: 0, dur: 0.7 });
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#7CD8FF', maxR: 145, t: 0, dur: 0.55 });
          this._spawnCloud(C.x, C.y, '#FF88B4', '#8CE8FF', 165);
          for (let k = 0; k < 12; k++) {
            vs.flyingProps.push({
              emoji: '🫧', x: C.x, y: C.y,
              vx: (Math.random() - 0.5) * 320, vy: -180 - Math.random() * 240,
              rot: 0, vrot: (Math.random() - 0.5) * 6, life: 1.9, size: 28 + Math.random() * 14,
            });
          }
          pPose.mood = 'befriended';
          sPose.mood = 'befriended';
        } else if (anim === 'volcano_fireworks') {
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FF6B2B', maxR: 210, t: 0, dur: 0.75 });
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFE066', maxR: 165, t: 0, dur: 0.6 });
          this._spawnConfetti(C.x, C.y, 55);
          this._spawnSparkles(C.x - 110, C.y - 50, '#FFE066', 18);
          this._spawnSparkles(C.x + 110, C.y - 50, '#FF6B6B', 18);
          pPose.mood = 'befriended';
          sPose.mood = 'befriended';
        } else {
          // Pure comic Cherry Nuke!
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FF3E30', maxR: 220, t: 0, dur: 0.72 });
          vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#FFE066', maxR: 160, t: 0, dur: 0.58 });
          this._spawnConfetti(C.x, C.y, 45);
          sPose.dx = dir * 42;
          sPose.rot = dir * 0.55;
          sPose.mood = 'hurt';
          if (cfg.propEmoji === '🪣' || cfg.propEmoji === '🚧') {
            vs.flyingProps.push({
              emoji: cfg.propEmoji, x: sSlot.x, y: sSlot.y - 30,
              vx: dir * 165, vy: -420, rot: 0, vrot: dir * 14, life: 2.0, size: 48,
            });
          }
        }
        this._addFloater(C.x, C.y - 35, cfg.comicWord, '#D63B3B', 1.35);
      } else {
        sPose.dx *= Math.pow(0.12, dt);
        sPose.rot = anim === 'cherry_nuke' ? Math.sin(t * 14) * 0.18 : sPose.rot * Math.pow(0.08, dt);
      }
    }

    // 4. FROST FREEZE (Snow Pea / Colossan freezing rival into an Ice Cube!)
    else if (anim === 'frost_freeze') {
      const fireTimes = [0.45, 0.95, 1.45, 1.95];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        pPose.dx = -dir * 14;
        audio.playPeaPop(1.25 + idx * 0.08);
        vs.projectiles.push({
          x0: pSlot.x + dir * 32, y0: pSlot.y,
          x1: sSlot.x, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: 0.34, r: 14, color: '#8AE8FF', stroke: '#1B7FC4', emoji: '❄️', arc: 18,
          onHit: () => {
            sPose.frozen = Math.min(1, sPose.frozen + 0.32);
            sPose.mood = 'hurt';
            this._spawnSparkles(sSlot.x, sSlot.y, '#9EF0FF', 12);
            if (idx === fireTimes.length - 1) {
              sPose.frozen = 1;
              audio.playIceFreeze();
              vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#64D8FF', maxR: 120, t: 0, dur: 0.6 });
              this._addFloater(C.x, C.y - 34, cfg.comicWord, '#1B7FC4', 1.15);
            }
          },
        });
      }
      pPose.dx *= Math.pow(0.03, dt);
      if (sPose.frozen > 0.5) {
        sPose.dx = Math.sin(t * 44) * 2.5; // shivering inside ice cube!
      }
    }

    // 5. ICE & FIRE STEAM SAUNA (beam lock -> giant rainbow steam cloud!)
    else if (anim === 'steam_clash') {
      vs.beamProgress = Math.min(1, t / 1.8);
      if (vs.beatIdx === 0 && t > 0.25) { vs.beatIdx = 1; audio.playIceFreeze(); }
      if (vs.beatIdx === 1 && t > 1.0) { vs.beatIdx = 2; audio.playHit(4, true); }
      if (vs.beatIdx === 2 && t > 1.95) {
        vs.beatIdx = 3;
        vs.beamProgress = 0;
        audio.playMagicMix();
        this.state.screenShake = 0.3;
        this._spawnCloud(C.x, C.y, '#7CD8FF', '#FF9882', 190);
        this._spawnCloud(C.x, C.y - 20, '#FFE066', '#FFB5D0', 145);
        vs.shockwaves.push({ x: C.x, y: C.y, color: '#9AE6FF', maxR: 180, t: 0, dur: 0.7 });
        this._addFloater(C.x, C.y - 42, cfg.comicWord, '#7B4CE2', 1.2);
        this._spawnEmojiParticles(C.x, C.y, 'heart', 7);
        vs.leftPose.mood = 'befriended';
        vs.rightPose.mood = 'befriended';
      }
      if (t < 1.95) {
        vs.leftPose.dx = Math.sin(t * 24) * 4;
        vs.rightPose.dx = -Math.sin(t * 24) * 4;
      }
    }

    // 6. SNOWBALL PARTY (Ice + Ice -> builds a cute smiling Snowman!)
    else if (anim === 'snowball_party') {
      const fireTimes = [0.4, 0.9, 1.4, 1.9];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const fromL = idx % 2 === 0;
        audio.playJellyBloop('blue');
        vs.projectiles.push({
          x0: fromL ? L.x + 28 : R.x - 28, y0: L.y,
          x1: C.x, y1: C.y + 8,
          x: fromL ? L.x : R.x, y: L.y,
          t: 0, dur: 0.34, r: 16, color: '#FFFFFF', stroke: '#4EBDF0', arc: 48,
          onHit: () => {
            this._spawnSparkles(C.x, C.y, '#C4F3FF', 12);
            vs.snowmanAlpha = Math.min(1, (idx + 1) / fireTimes.length);
            if (idx === fireTimes.length - 1) {
              audio.playMagicMix();
              this._addFloater(C.x, C.y - 68, cfg.comicWord, '#1B7FC4', 1.15);
              this._spawnConfetti(C.x, C.y, 26);
              vs.leftPose.mood = 'befriended';
              vs.rightPose.mood = 'befriended';
            }
          },
        });
      }
      vs.leftPose.dy = Math.sin(t * 7) * 6;
      vs.rightPose.dy = Math.cos(t * 7) * 6;
    }

    // 7. SOLAR ECLIPSE (Sunflower + Noctissa!)
    else if (anim === 'solar_eclipse') {
      vs.eclipseProgress = Math.min(1, t / 2.2);
      if (vs.beatIdx === 0 && t > 0.2) { vs.beatIdx = 1; audio.playEclipseChime(); }
      if (vs.beatIdx === 1 && t > 1.75) {
        vs.beatIdx = 2;
        audio.playStarburst();
        vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFD43B', maxR: 205, t: 0, dur: 0.8 });
        vs.shockwaves.push({ x: C.x, y: C.y, color: '#A55CE8', maxR: 160, t: 0, dur: 0.65 });
        this._spawnSparkles(C.x, C.y, '#FFE066', 26);
        this._spawnSparkles(C.x, C.y, '#D3A6FF', 20);
        this._addFloater(C.x, C.y - 52, cfg.comicWord, '#B87200', 1.25);
        vs.leftPose.mood = 'befriended';
        vs.rightPose.mood = 'befriended';
      }
      vs.leftPose.dy = Math.sin(t * 4) * -10;
      vs.rightPose.dy = Math.sin(t * 4 + Math.PI) * -10;
    }

    // 8. DISCO PARTY (Disco Zombie + anyone!)
    else if (anim === 'disco_party') {
      vs.discoAlpha = Math.min(1, t / 0.55);
      const beatTime = 0.36;
      const expectedBeat = Math.floor(t / beatTime);
      if (expectedBeat > vs.beatIdx && expectedBeat <= 8) {
        vs.beatIdx = expectedBeat;
        audio.playDiscoBeat(expectedBeat);
        this._spawnEmojiParticles(expectedBeat % 2 === 0 ? L.x : R.x, L.y - 36, 'note', 2);
        if (expectedBeat === 4) {
          this._addFloater(C.x, C.y - 42, cfg.comicWord, '#A548E8', 1.2);
          this._spawnConfetti(C.x, C.y, 26);
        }
      }
      vs.leftPose.dy = Math.abs(Math.sin(t * 9)) * -18;
      vs.leftPose.rot = Math.sin(t * 4.5) * 0.22;
      vs.rightPose.dy = Math.abs(Math.cos(t * 9)) * -18;
      vs.rightPose.rot = -Math.sin(t * 4.5) * 0.22;
      vs.leftPose.mood = 'befriended';
      vs.rightPose.mood = 'befriended';
    }

    // 9. GIANT BONK / KAIJU CLASH (Gargantuar / Cerek / Colossan!)
    else if (anim === 'giant_bonk' || anim === 'kaiju_clash') {
      const clashTimes = [0.75, 1.65, 2.4];
      if (vs.beatIdx < clashTimes.length && t >= clashTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === clashTimes.length - 1;
        vs.leftPose.dx = 88;
        vs.rightPose.dx = -88;
        vs.leftPose.scale = anim === 'kaiju_clash' ? 1.38 : 1.24;
        vs.rightPose.scale = anim === 'kaiju_clash' ? 1.38 : 1.24;
        this.state.screenShake = isFinal ? 0.52 : 0.28;
        audio.playGiantSlam();
        vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: isFinal ? 200 : 125, t: 0, dur: 0.58 });
        this._spawnSparkles(C.x, C.y, '#FFE066', isFinal ? 26 : 12);
        if (isFinal) {
          this._addFloater(C.x, C.y - 44, cfg.comicWord, '#C7582E', 1.3);
          this._spawnConfetti(C.x, C.y, 32);
        }
      }
      vs.leftPose.dx *= Math.pow(0.02, dt);
      vs.rightPose.dx *= Math.pow(0.02, dt);
      vs.leftPose.scale += (1.06 - vs.leftPose.scale) * Math.min(1, dt * 5);
      vs.rightPose.scale += (1.06 - vs.rightPose.scale) * Math.min(1, dt * 5);
    }

    // 10. SHIELD BOUNCE / METAL CLANK (Pea Ping-Pong & Tin-Can Symphony!)
    else if (anim === 'shield_bounce' || anim === 'metal_clank') {
      const bounceTimes = [0.35, 0.72, 1.08, 1.44, 1.8, 2.2];
      if (vs.beatIdx < bounceTimes.length && t >= bounceTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        if (anim === 'metal_clank') {
          vs.leftPose.dx = 74;
          vs.rightPose.dx = -74;
          audio.playMetalClang(idx);
          this._spawnEmojiParticles(C.x, C.y - 24, 'note', 2);
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFE066', maxR: 100, t: 0, dur: 0.42 });
          if (idx === bounceTimes.length - 1) {
            this._addFloater(C.x, C.y - 42, cfg.comicWord, '#1B7FC4', 1.2);
            vs.leftPose.mood = 'befriended';
            vs.rightPose.mood = 'befriended';
          }
        } else {
          const fromL = idx % 2 === 0;
          audio.playMetalClang(idx);
          vs.projectiles.push({
            x0: fromL ? L.x + 30 : R.x - 30, y0: L.y,
            x1: fromL ? R.x - 30 : L.x + 30, y1: L.y,
            x: fromL ? L.x : R.x, y: L.y,
            t: 0, dur: 0.3, r: 12, color: '#7CE844', stroke: '#1F1D24', arc: 22,
            onHit: () => {
              const targetPose = fromL ? vs.rightPose : vs.leftPose;
              targetPose.scale = 1.2;
              this._spawnSparkles(fromL ? R.x : L.x, L.y, '#FFE066', 10);
              if (idx === bounceTimes.length - 1) {
                this._addFloater(C.x, C.y - 38, cfg.comicWord, '#1B7FC4', 1.15);
              }
            },
          });
        }
      }
      vs.leftPose.dx *= Math.pow(0.02, dt);
      vs.rightPose.dx *= Math.pow(0.02, dt);
      vs.leftPose.scale += (1 - vs.leftPose.scale) * Math.min(1, dt * 8);
      vs.rightPose.scale += (1 - vs.rightPose.scale) * Math.min(1, dt * 8);
    }

    // 11. SUNFLOWER PHOTOSYNTHESIS / DAWN BREAK / SUN DAZZLE / TWIN PEA COMBO!
    else if (anim === 'photosynthesis' || anim === 'dawn_break' || anim === 'sun_dazzle' || anim === 'twin_pea_combo') {
      const burstTimes = [0.4, 0.9, 1.4, 2.0];
      if (vs.beatIdx < burstTimes.length && t >= burstTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        audio.playKalimba(idx * 2 + 1);
        const emoji = anim === 'twin_pea_combo' ? (idx % 2 === 0 ? '🟢' : '❄️') : '☀️';
        vs.projectiles.push({
          x0: pSlot.x + dir * 24, y0: pSlot.y,
          x1: anim === 'twin_pea_combo' ? C.x : sSlot.x, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: 0.42, r: 16, color: '#FFD43B', stroke: '#E09000', emoji, arc: 42,
          onHit: () => {
            this._spawnSparkles(sSlot.x, sSlot.y, '#FFE066', 14);
            if (anim === 'photosynthesis') {
              sPose.scale = 1.15 + idx * 0.12;
              sPose.mood = 'befriended';
            } else if (anim === 'dawn_break') {
              vs.flyingProps.push({
                emoji: '🦋', x: sSlot.x, y: sSlot.y - 12,
                vx: (Math.random() - 0.5) * 160, vy: -200 - Math.random() * 120,
                rot: 0, vrot: 2, life: 1.8, size: 32,
              });
            }
            if (idx === burstTimes.length - 1) {
              audio.playMagicMix();
              vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: 185, t: 0, dur: 0.7 });
              this._addFloater(C.x, C.y - 42, cfg.comicWord, '#D68A00', 1.2);
              this._spawnConfetti(C.x, C.y, 34);
              pPose.mood = 'befriended';
              sPose.mood = 'befriended';
            }
          },
        });
      }
      pPose.rot = Math.sin(t * 6) * 0.14;
    }

    // 12. OSLO STARBURST / INK PRANK / UNDEAD BOSS / WOBBLY TUMBLE / BEAM STRUGGLE!
    else {
      vs.beamProgress = anim === 'beam_struggle' || anim === 'oslo_starburst' ? Math.min(1, t / 2.1) : 0;
      const stepTimes = [0.45, 1.15, 1.95];
      if (vs.beatIdx < stepTimes.length && t >= stepTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === stepTimes.length - 1;
        if (anim === 'oslo_starburst') {
          this.state.osloAnim.pinwheelVel = 18;
          this.state.starburstWave = 0.8;
          if (isFinal) audio.playStarburst();
          else audio.playKalimba(idx * 3);
        } else if (anim === 'wobbly_tumble') {
          vs.leftPose.dx = 80;
          vs.rightPose.dx = -80;
          audio.playMonsterVoice('conehead');
        } else if (anim === 'ink_prank') {
          audio.playMonsterVoice('ink_crown');
          vs.flyingProps.push({
            emoji: '👑', x: pSlot.x, y: pSlot.y - 20,
            vx: dir * 180, vy: -260, rot: 0, vrot: dir * 9, life: 1.5, size: 34,
          });
        } else {
          audio.playMagicMix();
        }
        vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: isFinal ? 195 : 115, t: 0, dur: 0.6 });
        this._spawnSparkles(C.x, C.y, cfg.fxColor, isFinal ? 26 : 12);
        if (isFinal) {
          vs.beamProgress = 0;
          this.state.screenShake = 0.32;
          this._addFloater(C.x, C.y - 42, cfg.comicWord, cfg.fxColor, 1.25);
          this._spawnConfetti(C.x, C.y, 38);
          if (cfg.winner === 'both') {
            vs.leftPose.mood = 'befriended';
            vs.rightPose.mood = 'befriended';
          } else {
            pPose.mood = 'befriended';
            sPose.mood = 'hurt';
          }
        }
      }
      if (anim === 'wobbly_tumble' || anim === 'undead_boss') {
        sPose.rot = Math.sin(t * 11) * 0.35;
        vs.leftPose.dx *= Math.pow(0.03, dt);
        vs.rightPose.dx *= Math.pow(0.03, dt);
      }
    }

    // Complete showdown & pop winner crown!
    if (vs.elapsed >= vs.duration) {
      vs.active = false;
      vs.finished = true;
      vs.beamProgress = 0;
      audio.playVictory();
      if (cfg.winner === 'left' || cfg.winner === 'both') {
        vs.leftPose.mood = 'befriended';
        this._spawnSparkles(L.x, L.y - 44, '#FFD43B', 16);
      }
      if (cfg.winner === 'right' || cfg.winner === 'both') {
        vs.rightPose.mood = 'befriended';
        this._spawnSparkles(R.x, R.y - 44, '#FFD43B', 16);
      }
    }
  }

  _tapXylophoneCell(px, py) {
    const g = ZONES.orbCard.grid;
    if (!pointInRect(px, py, g, 4)) return;
    const col = Math.max(0, Math.min(g.cols - 1, Math.floor((px - g.x) / (g.w / g.cols))));
    const row = Math.max(0, Math.min(g.rows - 1, Math.floor((py - g.y) / (g.h / g.rows))));
    const idx = row * g.cols + col;
    const palette = ['#8AD6FF', '#FF9AB5', '#FFD166'];
    const nextCol = palette[row];
    if (this.state.pinkGridCells[idx] !== nextCol) {
      this.state.pinkGridCells[idx] = nextCol;
      audio.playKalimba(col + row * 2);
      this._spawnSparkles(g.x + (col + 0.5) * (g.w / g.cols), g.y + (row + 0.5) * (g.h / g.rows), nextCol, 5);
    }
  }

  _strumNet(pt) {
    const cat = ZONES.catapult;
    const idx = Math.max(0, Math.min(4, Math.floor((pt.x - (cat.cx - 60)) / 24)));
    if (!this.dragTarget || this.dragTarget.lastStrumIdx !== idx) {
      if (this.dragTarget) this.dragTarget.lastStrumIdx = idx;
      this.state.netStrings[idx] = 1;
      audio.playHarpString(idx);
      this._spawnSparkles(pt.x, pt.y, ['#1B7FC4', '#E86F8C', '#F0B429', '#3A9A4E', '#8E5CD6'][idx], 7);
    }
  }

  _spawnCloud(x, y, color1, color2, r = 150) {
    this.state.clouds.push({ x, y, vx: (Math.random() - 0.5) * 24, vy: -12, r, color1, color2, alpha: 1 });
    if (this.state.clouds.length > 8) this.state.clouds.shift();
  }

  _spawnSparkles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 60 + Math.random() * 170;
      this.state.particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 30,
        size: 4 + Math.random() * 5, color, life: 0.6 + Math.random() * 0.4, maxLife: 1.0,
      });
    }
  }

  _spawnEmojiParticles(x, y, shape, count = 5) {
    for (let i = 0; i < count; i++) {
      this.state.particles.push({
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 90,
        vy: -90 - Math.random() * 90,
        size: 8 + Math.random() * 3,
        color: '#E86F8C',
        shape,
        life: 1.15,
        maxLife: 1.15,
      });
    }
  }

  _spawnConfetti(x, y, count = 20) {
    const cols = ['#1B7FC4', '#E86F8C', '#D63B3B', '#F0B429', '#3A9A4E'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 80 + Math.random() * 220;
      this.state.particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 80,
        size: 5 + Math.random() * 4, color: cols[i % cols.length],
        shape: 'confetti', rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 10,
        life: 1.2 + Math.random() * 0.8, maxLife: 2.0,
      });
    }
  }

  update(dt) {
    const st = this.state;
    st.lang = this.lang;

    // Decays & springs
    st.screenShake = Math.max(0, st.screenShake - dt);
    st.flagWind = Math.max(0, st.flagWind - dt * 1.1);
    st.catapultPull = Math.max(0, st.catapultPull - dt * 2.5);
    st.gateFlash = Math.max(0, st.gateFlash - dt * 2.5);
    st.badge6xBounce = Math.max(0, st.badge6xBounce - dt * 3);
    st.badge100Bounce = Math.max(0, st.badge100Bounce - dt * 3);
    st.badge60Bounce = Math.max(0, st.badge60Bounce - dt * 3);
    st.inkBlot.crownBounce = Math.max(0, st.inkBlot.crownBounce - dt * 2.2);
    st.starburstWave = Math.max(0, st.starburstWave - dt * 0.7);

    st.osloAnim.bounce = Math.max(0, st.osloAnim.bounce - dt * 2.2);
    st.osloAnim.armWave = Math.max(0, st.osloAnim.armWave - dt * 1.6);
    st.osloAnim.spin = Math.max(0, st.osloAnim.spin - dt * 1.3);
    st.osloAnim.pinwheelAngle += st.osloAnim.pinwheelVel * dt;
    st.osloAnim.pinwheelVel *= Math.pow(0.28, dt);

    for (let i = 0; i < 5; i++) st.netStrings[i] = Math.max(0, st.netStrings[i] - dt * 1.8);

    // Update Interactive VS Showdown!
    this._updateVsBattle(dt);

    // Gentle pastel music-box twinkle across lit xylophone cells!
    const anyLit = st.pinkGridCells.some(Boolean);
    if (anyLit) {
      this.seqTimer += dt;
      if (this.seqTimer >= 0.42) {
        this.seqTimer = 0;
        const col = this.seqStep % 9;
        for (let r = 0; r < 3; r++) {
          if (st.pinkGridCells[r * 9 + col]) {
            audio.playKalimba(col + r * 2);
          }
        }
        this.seqStep++;
      }
    }

    // Orbs spring return & squash settle
    for (const o of st.orbs) {
      o.squash *= Math.pow(0.02, dt);
      if (o.returning && !o.dragging) {
        o.x += (o.homeX - o.x) * Math.min(1, dt * 8);
        o.y += (o.homeY - o.y) * Math.min(1, dt * 8);
        if (Math.hypot(o.x - o.homeX, o.y - o.homeY) < 2) {
          o.x = o.homeX;
          o.y = o.homeY;
          o.returning = false;
        }
      }
    }

    // Letter jumps
    for (const r of st.osloRows) {
      for (let i = 0; i < 4; i++) r.letterJumps[i] = Math.max(0, r.letterJumps[i] - dt * 2.6);
    }

    // Doodle timers
    for (let i = 0; i < 4; i++) {
      if (st.osloQuadDoodles[i]) {
        st.osloQuadDoodles[i].life -= dt;
        if (st.osloQuadDoodles[i].life <= 0) st.osloQuadDoodles[i] = null;
      }
      if (st.redQuadStamps[i]) {
        st.redQuadStamps[i].life -= dt;
        if (st.redQuadStamps[i].life <= 0) st.redQuadStamps[i] = null;
      }
    }

    // Marbles rolling along the winding black ink road!
    const road = ZONES.inkRoad;
    for (let i = st.marbles.length - 1; i >= 0; i--) {
      const m = st.marbles[i];
      m.t += dt * 0.65;
      if (m.t >= 1) {
        st.marbles.splice(i, 1);
        st.inkBlot.crownBounce = 1;
        st.inkBlot.happy = true;
        audio.playMonsterVoice('ink_crown');
        this._spawnSparkles(ZONES.inkBlot.cx, ZONES.inkBlot.cy, m.color, 12);
        continue;
      }
      const u = 1 - m.t;
      m.x = u * u * u * road[0].x + 3 * u * u * m.t * road[1].x + 3 * u * m.t * m.t * road[2].x + m.t * m.t * m.t * road[4].x;
      m.y = u * u * u * road[0].y + 3 * u * u * m.t * road[1].y + 3 * u * m.t * m.t * road[2].y + m.t * m.t * m.t * road[4].y;
    }

    // Butterflies
    for (let i = st.butterflies.length - 1; i >= 0; i--) {
      const bf = st.butterflies[i];
      bf.life -= dt;
      bf.x += bf.vx * dt;
      bf.y += (bf.vy + Math.sin(bf.life * 6 + bf.phase) * 45) * dt;
      if (bf.life <= 0 || bf.x > A4_W + 40) st.butterflies.splice(i, 1);
    }

    // Bouncing physics polka dots inside the A4 paper!
    for (let i = st.polkaDots.length - 1; i >= 0; i--) {
      const d = st.polkaDots[i];
      d.life -= dt;
      d.vy += 580 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y > A4_H - d.r - 12) {
        d.y = A4_H - d.r - 12;
        d.vy *= -0.72;
        d.vx *= 0.92;
      }
      if (d.x < d.r + 12 || d.x > A4_W - d.r - 12) d.vx *= -0.85;
      if (d.life <= 0) st.polkaDots.splice(i, 1);
    }

    // Clouds & fading finger trails
    for (let i = st.clouds.length - 1; i >= 0; i--) {
      const c = st.clouds[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.alpha -= dt * 0.14;
      if (c.alpha <= 0) st.clouds.splice(i, 1);
    }

    for (let i = st.trails.length - 1; i >= 0; i--) {
      st.trails[i].life -= dt;
      if (st.trails[i].life <= 0) st.trails.splice(i, 1);
    }

    // Particles & Floaters
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.shape !== 'heart' && p.shape !== 'note') p.vy += 240 * dt;
      if (p.vrot) p.rot = (p.rot || 0) + p.vrot * dt;
      if (p.life <= 0) st.particles.splice(i, 1);
    }

    for (let i = st.floaters.length - 1; i >= 0; i--) {
      const fl = st.floaters[i];
      fl.life -= dt;
      fl.y -= 44 * dt;
      if (fl.life <= 0) st.floaters.splice(i, 1);
    }
  }
}
