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

      // Interactive VS Bar Battle State (v4: full-page worldFx + bespoke loser gags + curved/pinball/portal trajectories!)
      vsDuel: {
        leftId: null,
        rightId: null,
        dragHighlight: false,
        hoverSide: null,
        active: false,
        finished: false,
        elapsed: 0,
        duration: 4.0,
        config: null,
        beatIdx: 0,
        projectiles: [],
        shockwaves: [],
        flyingProps: [],
        laserSegments: [],
        portals: [],
        leftPose: { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, gag: null, mood: 'happy' },
        rightPose: { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, gag: null, mood: 'happy' },
        discoAlpha: 0,
        eclipseProgress: 0,
        beamProgress: 0,
        snowmanAlpha: 0,
        torchwoodAlpha: 0,
        winnerCrown: 0,
        worldFx: { type: null, alpha: 0, timer: 0, items: [] },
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

  _resetVsFx() {
    const vs = this.state.vsDuel;
    vs.active = false;
    vs.finished = false;
    vs.elapsed = 0;
    vs.config = null;
    vs.beatIdx = 0;
    vs.projectiles = [];
    vs.shockwaves = [];
    vs.flyingProps = [];
    vs.laserSegments = [];
    vs.portals = [];
    vs.discoAlpha = 0;
    vs.eclipseProgress = 0;
    vs.beamProgress = 0;
    vs.snowmanAlpha = 0;
    vs.torchwoodAlpha = 0;
    vs.winnerCrown = 0;
    vs.worldFx = { type: null, alpha: 0, timer: 0, items: [] };
    vs.leftPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, gag: null, mood: 'happy' };
    vs.rightPose = { dx: 0, dy: 0, scale: 1, rot: 0, frozen: 0, gag: null, mood: 'happy' };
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
    this._resetVsFx();
  }

  _seatFighter(fighterId, side) {
    const vs = this.state.vsDuel;
    const slotPos = side === 'left' ? ZONES.vsArena.leftSlot : ZONES.vsArena.rightSlot;
    const otherSide = side === 'left' ? 'right' : 'left';
    const currentInSlot = side === 'left' ? vs.leftId : vs.rightId;
    const currentInOther = otherSide === 'left' ? vs.leftId : vs.rightId;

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
      this._resetVsFx();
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
    this._resetVsFx();
  }

  _startRandomVs() {
    this._clearVsArena(true);
    const [a, b] = pickRandomMatchup(this.lastComboId);
    this._seatFighter(a, 'left');
    this._seatFighter(b, 'right');
  }

  _initWorldFx(type) {
    const items = [];
    if (type === 'blizzard_snow') {
      for (let i = 0; i < 60; i++) {
        items.push({
          x: Math.random() * A4_W,
          y: Math.random() * A4_H,
          r: 4 + Math.random() * 8,
          vx: -45 - Math.random() * 55,
          vy: 75 + Math.random() * 95,
          phase: Math.random() * 6,
        });
      }
    } else if (type === 'soda_bubbles') {
      const cols = ['#FF8FB8', '#7CE8FF', '#FFE08A', '#C9A8FF'];
      for (let i = 0; i < 42; i++) {
        items.push({
          x: 40 + Math.random() * (A4_W - 80),
          y: A4_H + Math.random() * 320,
          r: 14 + Math.random() * 28,
          vy: -120 - Math.random() * 140,
          color: cols[i % cols.length],
          phase: Math.random() * 6,
        });
      }
    } else if (type === 'sun_garden') {
      const emojis = ['🌻', '🌼', '🌸', '🌺', '🌷'];
      for (let i = 0; i < 16; i++) {
        items.push({
          x: 55 + i * 86 + (Math.random() - 0.5) * 24,
          y: A4_H - 18,
          size: 32 + Math.random() * 18,
          emoji: emojis[i % emojis.length],
          delay: i * 0.08,
        });
      }
    } else if (type === 'eclipse_night' || type === 'galaxy_portal') {
      for (let i = 0; i < 48; i++) {
        items.push({
          x: Math.random() * A4_W,
          y: Math.random() * A4_H,
          r: 1.8 + Math.random() * 3.5,
          twinkle: Math.random() * 6,
          shooting: i < 7,
          vx: -340 - Math.random() * 220,
          vy: 140 + Math.random() * 130,
        });
      }
    } else if (type === 'paint_splatter') {
      const cols = ['#E54848', '#1B7FC4', '#F4B400', '#55BF3D', '#A548E8', '#E86F8C'];
      for (let i = 0; i < 18; i++) {
        items.push({
          x: 90 + Math.random() * (A4_W - 180),
          y: 90 + Math.random() * (A4_H - 180),
          r: 16 + Math.random() * 34,
          color: cols[i % cols.length],
          delay: 0.35 + i * 0.14,
          seed: i * 17,
        });
      }
    } else if (type === 'fireworks_sky') {
      const cols = ['#FF5E5E', '#FFE066', '#64F0FF', '#FF8CE6', '#8CFF66'];
      for (let i = 0; i < 8; i++) {
        items.push({
          x: 130 + (i % 4) * 350 + (Math.random() - 0.5) * 90,
          y: 120 + Math.floor(i / 4) * 260 + (Math.random() - 0.5) * 60,
          color: cols[i % cols.length],
          delay: 0.45 + i * 0.36,
          maxR: 95 + Math.random() * 65,
        });
      }
    } else if (type === 'symphony_waves') {
      const notes = ['🎵', '🎶', '🎼', '🔔'];
      for (let i = 0; i < 18; i++) {
        items.push({
          x: -60 - i * 85,
          y: 220 + (i % 3) * 230,
          emoji: notes[i % notes.length],
          phase: i * 0.7,
        });
      }
    } else if (type === 'seismic_quake') {
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10 + 0.2;
        items.push({ angle: a, len: 240 + Math.random() * 380, seed: i * 13 });
      }
    }
    return { type, alpha: 0, timer: 0, items };
  }

  _startVsShowdown() {
    const vs = this.state.vsDuel;
    if (!vs.leftId || !vs.rightId) return;
    const cfg = getMatchupConfig(vs.leftId, vs.rightId, this.lang);
    this.lastComboId = cfg.comboId;

    this._resetVsFx();
    vs.config = cfg;
    vs.active = true;
    vs.duration = cfg.duration || 4.0;
    vs.leftPose.mood = 'battle';
    vs.rightPose.mood = 'battle';
    vs.worldFx = this._initWorldFx(cfg.worldFx);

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

  // ==================== CHOREOGRAPHED FANTASTICAL VS ENGINE (v4) ====================

  _playKitSound(meta, step = 0) {
    const s = meta ? meta.sound : 'magic';
    if (s === 'pea') audio.playPeaPop(0.95 + (step % 4) * 0.08);
    else if (s === 'sun') audio.playKalimba(step * 2 + 2);
    else if (s === 'ice') audio.playIceFreeze();
    else if (s === 'boom') audio.playCherryBoom();
    else if (s === 'clang') audio.playMetalClang(step);
    else if (s === 'disco') audio.playDiscoBeat(step);
    else if (s === 'slam') audio.playGiantSlam();
    else if (s === 'eclipse') audio.playEclipseChime();
    else if (s === 'oslo') audio.playStarburst();
    else if (s === 'ink') audio.playMonsterVoice('ink_crown');
    else if (s === 'cone') audio.playMonsterVoice('conehead');
    else if (s === 'fire') audio.playHit(step + 2, true);
    else audio.playMagicMix();
  }

  _spawnFlagButterflies(count = 4) {
    const bCols = ['#FF9AB5', '#8AD6FF', '#FFE066', '#B39DDB', '#9BE5A8'];
    this.state.flagWind = 1.4;
    for (let k = 0; k < count; k++) {
      this.state.butterflies.push({
        x: ZONES.flag.cloth.x + 60 + Math.random() * 80,
        y: ZONES.flag.cloth.y + 30 + Math.random() * 90,
        vx: 95 + Math.random() * 105,
        vy: -30 + Math.random() * 75,
        rot: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * 6,
        color: bCols[Math.floor(Math.random() * bCols.length)],
        life: 5.0,
      });
    }
  }

  _updateWorldFx(dt, keepAlive) {
    const wf = this.state.vsDuel.worldFx;
    if (!wf || !wf.type) return;
    wf.timer += dt;
    const targetAlpha = keepAlive ? 1 : (wf.timer < 6.2 ? 0.55 : 0);
    wf.alpha += (targetAlpha - wf.alpha) * Math.min(1, dt * (keepAlive ? 4.5 : 1.6));

    if (wf.type === 'blizzard_snow') {
      for (const s of wf.items) {
        s.x += (s.vx + Math.sin(wf.timer * 3 + s.phase) * 28) * dt;
        s.y += s.vy * dt;
        if (s.y > A4_H + 16) { s.y = -12; s.x = Math.random() * A4_W; }
        if (s.x < -16) s.x = A4_W + 12;
      }
    } else if (wf.type === 'soda_bubbles') {
      for (const b of wf.items) {
        b.y += b.vy * dt;
        b.x += Math.sin(wf.timer * 2.5 + b.phase) * 35 * dt;
        if (b.y < -40) { b.y = A4_H + 30; b.x = 40 + Math.random() * (A4_W - 80); }
      }
    } else if (wf.type === 'eclipse_night' || wf.type === 'galaxy_portal') {
      for (const st of wf.items) {
        if (st.shooting) {
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          if (st.x < -60 || st.y > A4_H + 60) {
            st.x = A4_W * (0.4 + Math.random() * 0.7);
            st.y = -20 - Math.random() * 80;
          }
        }
      }
    } else if (wf.type === 'symphony_waves') {
      for (const n of wf.items) {
        n.x += 175 * dt;
        if (n.x > A4_W + 60) n.x = -60;
      }
    }
  }

  _updateVsBattle(dt) {
    const vs = this.state.vsDuel;
    if (!vs.active && !vs.finished) return;
    const cfg = vs.config;
    if (!cfg) return;

    const L = ZONES.vsArena.leftSlot;
    const R = ZONES.vsArena.rightSlot;
    const C = ZONES.vsArena.center;

    // Update full-page world magic FX!
    this._updateWorldFx(dt, vs.active);

    // Update laser segments (mirror reflections & lightning beams)
    for (let i = vs.laserSegments.length - 1; i >= 0; i--) {
      vs.laserSegments[i].life -= dt;
      if (vs.laserSegments[i].life <= 0) vs.laserSegments.splice(i, 1);
    }

    // Update multi-trajectory VS projectiles (curved arc / spiral helix / multi-bounce waypoints!)
    for (let i = vs.projectiles.length - 1; i >= 0; i--) {
      const p = vs.projectiles[i];
      p.t += dt / p.dur;
      if (p.t >= 1) {
        if (p.onHit) p.onHit();
        vs.projectiles.splice(i, 1);
        continue;
      }
      if (p.waypoints && p.waypoints.length >= 2) {
        const segs = p.waypoints.length - 1;
        const scaled = p.t * segs;
        const segIdx = Math.min(segs - 1, Math.floor(scaled));
        const localT = scaled - segIdx;
        const a = p.waypoints[segIdx];
        const b = p.waypoints[segIdx + 1];
        if (segIdx !== (p._lastSeg ?? -1)) {
          p._lastSeg = segIdx;
          if (segIdx > 0) {
            audio.playMetalClang(segIdx);
            this._spawnSparkles(a.x, a.y, p.color || '#FFE066', 10);
          }
        }
        p.x = a.x + (b.x - a.x) * localT;
        p.y = a.y + (b.y - a.y) * localT;
      } else {
        const bx = p.x0 + (p.x1 - p.x0) * p.t;
        const by = p.y0 + (p.y1 - p.y0) * p.t;
        const arc = Math.sin(p.t * Math.PI) * (p.arc || 0);
        const wave = p.waveAmp ? Math.sin(p.t * Math.PI * (p.waveFreq || 4)) * p.waveAmp : 0;
        p.x = bx;
        p.y = by - arc + wave;
      }
      p.rot = (p.rot || 0) + (p.vrot || 8) * dt;
      if (p.trailColor && Math.random() < 0.65) {
        this.state.particles.push({
          x: p.x, y: p.y, vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40,
          size: 3.5 + Math.random() * 4, color: p.trailColor, life: 0.35, maxLife: 0.35,
        });
      }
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
      fp.vy += (fp.gravity ?? 440) * dt;
      fp.rot += fp.vrot * dt;
      if (fp.life <= 0) vs.flyingProps.splice(i, 1);
    }

    // Decisive Post-Match Pose (ZERO ties! Clear winner bounces with crown, loser shows comic gag!)
    if (vs.finished) {
      vs.winnerCrown = Math.min(1, vs.winnerCrown + dt * 3.5);
      const now = performance.now() / 1000;
      const winSide = cfg.winner;
      const winPose = winSide === 'left' ? vs.leftPose : vs.rightPose;
      const losePose = winSide === 'left' ? vs.rightPose : vs.leftPose;
      const loseDir = winSide === 'left' ? 1 : -1;

      winPose.dy += (Math.abs(Math.sin(now * 5.5)) * -14 - winPose.dy) * Math.min(1, dt * 10);
      winPose.dx *= Math.pow(0.05, dt);
      winPose.rot += (Math.sin(now * 4) * 0.08 - winPose.rot) * Math.min(1, dt * 8);
      winPose.scale += (1.16 - winPose.scale) * Math.min(1, dt * 7);

      const gag = losePose.gag;
      const targetScale = gag === 'shrunk' ? 0.62 : 0.9;
      losePose.scale += (targetScale - losePose.scale) * Math.min(1, dt * 6);
      losePose.dx *= Math.pow(0.06, dt);
      if (gag === 'bubbled') {
        losePose.dy += (Math.sin(now * 2.6) * 14 - 22 - losePose.dy) * Math.min(1, dt * 5);
        losePose.rot = Math.sin(now * 2) * 0.14;
      } else if (gag === 'knocked') {
        losePose.rot += (loseDir * 0.42 - losePose.rot) * Math.min(1, dt * 8);
        losePose.dy += (10 - losePose.dy) * Math.min(1, dt * 8);
      } else if (gag === 'frozen') {
        losePose.dx = Math.sin(now * 38) * 1.8;
        losePose.dy *= Math.pow(0.08, dt);
      } else {
        losePose.dy *= Math.pow(0.08, dt);
        losePose.rot = Math.sin(now * 5) * 0.12;
      }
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

    const leftMeta = FIGHTER_META[vs.leftId] || FIGHTER_META.oslo;
    const rightMeta = FIGHTER_META[vs.rightId] || FIGHTER_META.peashooter;
    const pMeta = pSide === 'left' ? leftMeta : rightMeta;
    const sMeta = sSide === 'left' ? leftMeta : rightMeta;
    const winSide = cfg.winner;
    const losePose = winSide === 'left' ? vs.rightPose : vs.leftPose;
    const loseSlot = winSide === 'left' ? R : L;
    const anim = cfg.animType;

    // ---- 1. MIRROR REFLECTION (Golden Sunbeams or Moonbeams bounced by Steel Bucket / Shield / Reflective Cone!) ----
    if (anim === 'mirror_reflect') {
      const fireTimes = [0.4, 1.05, 1.75, 2.5];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === fireTimes.length - 1;
        const orbColor = pMeta.weaponColor || '#FFD43B';
        const orbEmoji = pMeta.weaponEmoji || '☀️';
        pPose.scale = 1.25;
        this._playKitSound(pMeta, idx);
        // Primary caster launches radiant spinning weapon orb in a high arc!
        vs.projectiles.push({
          x0: pSlot.x + dir * 28, y0: pSlot.y - 8,
          x1: sSlot.x - dir * 18, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: 0.38, r: 16, color: orbColor, stroke: '#1F1D24', emoji: orbEmoji,
          arc: 68, trailColor: pMeta.accent || '#FFE066',
          onHit: () => {
            audio.playMetalClang(idx);
            sPose.scale = 1.2;
            this._spawnSparkles(sSlot.x, sSlot.y, orbColor, 14);
            // Shiny metal bucket / shield / safety cone reflects zig-zag prismatic laser beams across the A4 paper!
            const bounce1 = { x: C.x + (Math.random() - 0.5) * 240, y: 60 + idx * 14 };
            const bounce2 = { x: winSide === sSide ? pSlot.x : sSlot.x, y: pSlot.y };
            vs.laserSegments.push(
              { x1: pSlot.x, y1: pSlot.y, x2: sSlot.x, y2: sSlot.y, color: orbColor, life: 0.55, maxLife: 0.55 },
              { x1: sSlot.x, y1: sSlot.y, x2: bounce1.x, y2: bounce1.y, color: '#FF94E8', life: 0.65, maxLife: 0.65 },
              { x1: bounce1.x, y1: bounce1.y, x2: bounce2.x, y2: bounce2.y, color: '#64F0FF', life: 0.72, maxLife: 0.72 }
            );
            if (isFinal) {
              this.state.screenShake = 0.28;
              this._spawnFlagButterflies(4);
              audio.playMagicMix();
              vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: orbColor, maxR: 155, t: 0, dur: 0.6 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, '#D68A00', 1.25);
              losePose.gag = cfg.loserGag;
              losePose.mood = 'hurt';
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
      }
      pPose.scale += (1 - pPose.scale) * Math.min(1, dt * 7);
      sPose.scale += (1 - sPose.scale) * Math.min(1, dt * 7);
    }

    // ---- 2. SUN GARDEN BLOOM & SUN RAINBOW SHOWER (Radiant Suns, Flowers, Butterflies, Double Rainbow!) ----
    else if (anim === 'sun_garden_bloom' || anim === 'sun_rainbow_shower') {
      const fireTimes = [0.35, 0.9, 1.45, 2.05, 2.65];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === fireTimes.length - 1;
        pPose.scale = 1.26;
        pPose.rot = Math.sin(idx * 1.4) * 0.22;
        audio.playKalimba(idx * 2 + 1);
        if (idx === 1) this._spawnFlagButterflies(5);
        vs.projectiles.push({
          x0: pSlot.x, y0: pSlot.y - 24,
          x1: sSlot.x, y1: sSlot.y - 16,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: 0.48, r: isFinal ? 22 : 16, color: '#FFD43B', emoji: isFinal ? '🌻' : '☀️',
          arc: 105 + idx * 14, trailColor: '#FFE066',
          onHit: () => {
            this._spawnSparkles(sSlot.x, sSlot.y, '#FFE066', 14);
            vs.flyingProps.push({
              emoji: idx % 2 === 0 ? '🦋' : '🌸', x: sSlot.x, y: sSlot.y - 24,
              vx: (Math.random() - 0.5) * 200, vy: -220 - Math.random() * 140,
              rot: 0, vrot: 3, life: 2.0, size: 32, gravity: 180,
            });
            if (isFinal) {
              audio.playEclipseChime();
              vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFD43B', maxR: 220, t: 0, dur: 0.75 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, '#D68A00', 1.25);
              losePose.gag = cfg.loserGag;
              this._spawnConfetti(C.x, C.y, 44);
            }
          },
        });
      }
      pPose.scale += (1 - pPose.scale) * Math.min(1, dt * 6);
    }

    // ---- 3. GATLING SUN BOOST (Sunflower supercharges Peashooter -> 12-pea Curved Golden Gatling!) ----
    else if (anim === 'gatling_sun_boost') {
      if (t < 1.35) {
        const feedTimes = [0.25, 0.65, 1.0];
        if (vs.beatIdx < feedTimes.length && t >= feedTimes[vs.beatIdx]) {
          const idx = vs.beatIdx++;
          audio.playKalimba(idx * 3 + 2);
          vs.projectiles.push({
            x0: pSlot.x, y0: pSlot.y - 20, x1: sSlot.x, y1: sSlot.y,
            x: pSlot.x, y: pSlot.y, t: 0, dur: 0.34, r: 17, emoji: '☀️', color: '#FFD43B',
            arc: 85, trailColor: '#FFE066',
            onHit: () => {
              sPose.scale = 1.15 + idx * 0.16;
              this._spawnSparkles(sSlot.x, sSlot.y, '#FFE066', 16);
            },
          });
        }
      } else {
        const gatlingBeat = Math.floor((t - 1.35) / 0.16) + 3;
        if (gatlingBeat > vs.beatIdx && gatlingBeat <= 13) {
          vs.beatIdx = gatlingBeat;
          const k = gatlingBeat - 3;
          sPose.dx = dir * 12;
          audio.playPeaPop(1.0 + k * 0.06);
          // Golden Gatling Peas arc HIGH out across the entire A4 paper!
          const targetX = 160 + ((k * 137) % 1080);
          const targetY = 120 + ((k * 97) % 620);
          vs.projectiles.push({
            x0: sSlot.x - dir * 22, y0: sSlot.y,
            x1: targetX, y1: targetY,
            x: sSlot.x, y: sSlot.y, t: 0, dur: 0.42, r: 13,
            color: k % 2 === 0 ? '#FFE066' : '#7CE844', stroke: '#1F1D24',
            arc: 95, trailColor: '#FFE066',
            onHit: () => {
              this._spawnSparkles(targetX, targetY, '#FFE066', 10);
              if (k === 10) {
                audio.playCherryBoom();
                this._addFloater(C.x, C.y - 44, cfg.comicWord, '#D68A00', 1.3);
                losePose.gag = cfg.loserGag;
                this._spawnConfetti(C.x, C.y, 48);
              }
            },
          });
        }
        sPose.dx *= Math.pow(0.02, dt);
      }
    }

    // ---- 4. TORCHWOOD PLASMA FIRE-PEAS (Blazing Torchwood Stump pops up -> Green -> Fire -> Blue Plasma Pea!) ----
    else if (anim === 'torchwood_combo') {
      vs.torchwoodAlpha = Math.min(1, t / 0.4);
      const fireTimes = [0.45, 0.95, 1.45, 1.95, 2.55];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isPlasma = idx === fireTimes.length - 1;
        pPose.dx = -dir * (isPlasma ? 24 : 14);
        audio.playPeaPop(isPlasma ? 0.7 : 1 + idx * 0.07);
        // Phase 1: Green pea arcs into the blazing Torchwood Stump at center!
        vs.projectiles.push({
          x0: pSlot.x + dir * 28, y0: pSlot.y,
          x1: C.x, y1: C.y - 8,
          x: pSlot.x, y: pSlot.y, t: 0, dur: 0.26, r: isPlasma ? 19 : 13,
          color: '#69D842', stroke: '#1F1D24', arc: 38, trailColor: '#8BFF5E',
          onHit: () => {
            audio.playHit(idx + 2, true);
            this._spawnSparkles(C.x, C.y, isPlasma ? '#64F0FF' : '#FF6B2B', 16);
            // Phase 2: Upgrades into BLAZING FIRE-PEA (or Blue Plasma Comet!) soaring high onto Magos!
            vs.projectiles.push({
              x0: C.x, y0: C.y - 8,
              x1: sSlot.x, y1: sSlot.y,
              x: C.x, y: C.y, t: 0, dur: isPlasma ? 0.45 : 0.3, r: isPlasma ? 25 : 17,
              color: isPlasma ? '#48C8FF' : '#FF5722', stroke: isPlasma ? '#FFFFFF' : '#FFE066',
              emoji: isPlasma ? '☄️' : '🔥', arc: isPlasma ? 130 : 62,
              trailColor: isPlasma ? '#64F0FF' : '#FF8A38',
              onHit: () => {
                sPose.dx = dir * (isPlasma ? 36 : 16);
                sPose.rot = dir * (isPlasma ? 0.4 : 0.18);
                sPose.mood = 'hurt';
                this._spawnSparkles(sSlot.x, sSlot.y, isPlasma ? '#64F0FF' : '#FF6B2B', 22);
                if (isPlasma) {
                  this.state.screenShake = 0.48;
                  audio.playCherryBoom();
                  vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#64F0FF', maxR: 220, t: 0, dur: 0.72 });
                  this._addFloater(C.x, C.y - 46, cfg.comicWord, '#1B7FC4', 1.3);
                  losePose.gag = cfg.loserGag;
                  this._spawnConfetti(C.x, C.y, 50);
                }
              },
            });
          },
        });
      }
      pPose.dx *= Math.pow(0.03, dt);
      sPose.dx *= Math.pow(0.04, dt);
      sPose.rot *= Math.pow(0.05, dt);
    }

    // ---- 5. FULL-PAPER PINBALL RICOCHET (Multi-waypoint bounces all over the A4 sheet!) ----
    else if (anim === 'pinball_ricochet') {
      const shotTimes = [0.4, 1.3, 2.25];
      if (vs.beatIdx < shotTimes.length && t >= shotTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === shotTimes.length - 1;
        pPose.dx = -dir * 16;
        this._playKitSound(pMeta, idx);
        // Build wild non-flat multi-bounce waypoints across the A4 paper!
        const waypoints = isFinal
          ? [
              { x: pSlot.x, y: pSlot.y },
              { x: sSlot.x, y: sSlot.y },
              { x: 460, y: 120 },
              { x: 210, y: 560 },
              { x: 712, y: 520 }, // bounces right off OSLO's head!
              { x: loseSlot.x, y: loseSlot.y },
            ]
          : [
              { x: pSlot.x, y: pSlot.y },
              { x: sSlot.x, y: sSlot.y },
              { x: 350 + idx * 320, y: 80 + idx * 60 },
              { x: 640 + idx * 140, y: 520 },
              { x: pSlot.x, y: pSlot.y - 50 },
            ];
        vs.projectiles.push({
          waypoints, x: pSlot.x, y: pSlot.y, t: 0, dur: isFinal ? 1.15 : 0.85,
          r: isFinal ? 18 : 13,
          color: pMeta.weaponColor, stroke: '#1F1D24',
          emoji: pMeta.weaponEmoji, trailColor: pMeta.accent,
          onHit: () => {
            this.state.osloAnim.bounce = 0.8;
            if (isFinal) {
              this.state.screenShake = 0.35;
              audio.playHit(6, true);
              vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: cfg.fxColor, maxR: 165, t: 0, dur: 0.6 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, cfg.fxColor, 1.25);
              losePose.gag = cfg.loserGag;
              losePose.mood = 'hurt';
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
      }
      pPose.dx *= Math.pow(0.03, dt);
    }

    // ---- 6. PEA BARRAGE (High Parabolic Arcing Peas + Giant Sky-Arc Mega Pea!) ----
    else if (anim === 'pea_barrage') {
      const fireTimes = [0.4, 0.8, 1.2, 1.6, 2.05, 2.55];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isMega = idx === fireTimes.length - 1;
        pPose.dx = -dir * (isMega ? 26 : 12);
        pPose.scale = isMega ? 1.3 : 1.12;
        audio.playPeaPop(isMega ? 0.68 : 1 + idx * 0.07);
        vs.projectiles.push({
          x0: pSlot.x + dir * 32, y0: pSlot.y,
          x1: sSlot.x - dir * 20, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y,
          t: 0, dur: isMega ? 0.52 : 0.36,
          r: isMega ? 24 : 12,
          color: '#7CE844', stroke: '#1F1D24',
          arc: isMega ? 135 : 42 + (idx % 3) * 24,
          trailColor: '#9CFF57',
          onHit: () => {
            sPose.dx = dir * (isMega ? 34 : 14);
            sPose.rot = dir * (isMega ? 0.42 : 0.16);
            sPose.mood = 'hurt';
            this._spawnSparkles(sSlot.x, sSlot.y, '#8BFF5E', isMega ? 24 : 9);
            audio.playHit(idx + 1, isMega);
            if (isMega) {
              this.state.screenShake = 0.38;
              vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: '#7CE844', maxR: 185, t: 0, dur: 0.6 });
              this._addFloater(C.x, C.y - 42, cfg.comicWord, '#2F8A1E', 1.25);
              losePose.gag = cfg.loserGag;
              if (cfg.propEmoji === '🚧' || cfg.propEmoji === '🪣') {
                vs.flyingProps.push({
                  emoji: cfg.propEmoji, x: sSlot.x, y: sSlot.y - 32,
                  vx: dir * 150, vy: -420, rot: 0, vrot: dir * 14, life: 2.1, size: 46,
                });
              }
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
      }
      pPose.dx *= Math.pow(0.02, dt);
      pPose.scale += (1 - pPose.scale) * Math.min(1, dt * 8);
      sPose.dx *= Math.pow(0.03, dt);
      sPose.rot *= Math.pow(0.04, dt);
    }

    // ---- 7. TWIN HELIX DUEL (Green Peas & Frost Peas spiraling in sine double-helix!) ----
    else if (anim === 'twin_helix_duel') {
      const fireTimes = [0.35, 0.85, 1.35, 1.9, 2.45];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === fireTimes.length - 1;
        audio.playPeaPop(1.1 + idx * 0.08);
        // Frost orb waves UP-DOWN while Green pea waves DOWN-UP!
        vs.projectiles.push({
          x0: pSlot.x, y0: pSlot.y, x1: sSlot.x, y1: sSlot.y,
          x: pSlot.x, y: pSlot.y, t: 0, dur: 0.45, r: isFinal ? 20 : 14,
          color: '#7CE8FF', emoji: '❄️', waveAmp: 54, waveFreq: 3, trailColor: '#B8F5FF',
          onHit: () => {
            sPose.frozen = Math.min(1, sPose.frozen + 0.25);
            this._spawnSparkles(sSlot.x, sSlot.y, '#9EF0FF', 14);
            if (isFinal) {
              sPose.frozen = 1;
              sPose.gag = 'frozen';
              sPose.mood = 'hurt';
              audio.playIceFreeze();
              vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#64D8FF', maxR: 185, t: 0, dur: 0.65 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, '#1B7FC4', 1.25);
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
        if (!isFinal) {
          vs.projectiles.push({
            x0: sSlot.x, y0: sSlot.y, x1: pSlot.x, y1: pSlot.y,
            x: sSlot.x, y: sSlot.y, t: 0, dur: 0.45, r: 13,
            color: '#7CE844', stroke: '#1F1D24', waveAmp: -54, waveFreq: 3, trailColor: '#9CFF57',
          });
        }
      }
    }

    // ---- 8. IMP LAUNCH & GIANT BONK (Utility Pole Quake + High-Arc Flying Imp Easter Egg!) ----
    else if (anim === 'imp_launch' || anim === 'giant_bonk') {
      const beats = [0.65, 1.5, 2.35];
      if (vs.beatIdx < beats.length && t >= beats[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        if (idx === 0) {
          // Seismic Pole / Club Ground Slam!
          pPose.dx = dir * 68;
          pPose.scale = 1.32;
          this.state.screenShake = 0.42;
          audio.playGiantSlam();
          vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: 210, t: 0, dur: 0.65 });
          this._spawnSparkles(C.x, C.y, '#FFE066', 20);
        } else if (idx === 1 && anim === 'imp_launch') {
          // ICONIC PVZ EASTER EGG: Gargantuar lobs tiny cheeky Imp in a giant sky arc!
          const gargSide = vs.leftId === 'gargantuar' ? 'left' : 'right';
          const gSlot = gargSide === 'left' ? L : R;
          const tSlot = gargSide === 'left' ? R : L;
          audio.playLaunch();
          this._addFloater(gSlot.x, gSlot.y - 68, '😈 IMP!!', '#C7582E', 1.0);
          vs.projectiles.push({
            x0: gSlot.x, y0: gSlot.y - 34, x1: tSlot.x, y1: tSlot.y - 10,
            x: gSlot.x, y: gSlot.y, t: 0, dur: 0.72, r: 22, emoji: '😈', color: '#9AC47C',
            arc: 185, vrot: 14, trailColor: '#FFD199',
            onHit: () => {
              audio.playGiantSlam();
              this.state.screenShake = 0.35;
              this._spawnSparkles(tSlot.x, tSlot.y, '#FFD166', 18);
              if (winSide !== gargSide) {
                // Counter-Home-Run Easter Egg (e.g. Cerek whacks the Imp or Sunflower charms him!)
                vs.flyingProps.push({
                  emoji: cfg.propEmoji || '😈', x: tSlot.x, y: tSlot.y - 20,
                  vx: (gargSide === 'left' ? -1 : 1) * 320, vy: -380, rot: 0, vrot: 18, life: 2.0, size: 42,
                });
              }
            },
          });
        } else {
          // Decisive Climax Finish!
          const winPose = winSide === 'left' ? vs.leftPose : vs.rightPose;
          winPose.dx = (winSide === 'left' ? 1 : -1) * 84;
          winPose.scale = 1.36;
          this.state.screenShake = 0.5;
          audio.playGiantSlam();
          vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: cfg.fxColor, maxR: 230, t: 0, dur: 0.7 });
          this._addFloater(C.x, C.y - 46, cfg.comicWord, cfg.fxColor, 1.3);
          losePose.gag = cfg.loserGag;
          losePose.mood = 'hurt';
          this._spawnConfetti(C.x, C.y, 46);
        }
      }
      vs.leftPose.dx *= Math.pow(0.03, dt);
      vs.rightPose.dx *= Math.pow(0.03, dt);
      vs.leftPose.scale += (1 - vs.leftPose.scale) * Math.min(1, dt * 5);
      vs.rightPose.scale += (1 - vs.rightPose.scale) * Math.min(1, dt * 5);
    }

    // ---- 9. CHERRY SUPERNOVA / VOLCANO FIREWORKS / CHERRY SODA OCEAN ----
    else if (anim === 'cherry_supernova' || anim === 'volcano_fireworks' || anim === 'cherry_soda_ocean') {
      const cherrySide = vs.leftId === 'cherry_bomb' ? 'left' : 'right';
      const cPose = cherrySide === 'left' ? vs.leftPose : vs.rightPose;
      const cSlot = cherrySide === 'left' ? L : R;
      if (t < 1.55) {
        const charge = t / 1.55;
        cPose.scale = 1 + charge * 1.05;
        cPose.dx = (Math.random() - 0.5) * 16 * charge;
        cPose.dy = (Math.random() - 0.5) * 16 * charge;
        if (vs.beatIdx === 0 && t > 0.2) { vs.beatIdx = 1; audio.playMonsterVoice('cherry_bomb'); }
        if (vs.beatIdx === 1 && t > 0.85) { vs.beatIdx = 2; audio.playPeaPop(1.35); this._addFloater(cSlot.x, cSlot.y - 74, '3...2...1!', '#D63B3B', 1.05); }
      } else if (vs.beatIdx < 3) {
        vs.beatIdx = 3;
        cPose.scale = 1.08;
        cPose.dx = 0;
        cPose.dy = 0;
        this.state.screenShake = 0.65;
        audio.playCherryBoom();

        vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: 320, t: 0, dur: 0.85 });
        vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: '#FFE066', maxR: 190, t: 0, dur: 0.62 });
        this._spawnConfetti(C.x, C.y, 65);
        this._addFloater(C.x, C.y - 46, cfg.comicWord, '#D63B3B', 1.4);

        losePose.gag = cfg.loserGag;
        losePose.mood = 'hurt';
        if (cfg.loserGag === 'frozen') losePose.frozen = 1;

        if (anim === 'cherry_soda_ocean') {
          this._spawnCloud(C.x, C.y, '#FF88B4', '#8CE8FF', 220);
        }
        if (cfg.propEmoji === '🪣' || cfg.propEmoji === '🚧' || cfg.propEmoji === '🪂' || cfg.propEmoji === '🪩') {
          vs.flyingProps.push({
            emoji: cfg.propEmoji, x: loseSlot.x, y: loseSlot.y - 30,
            vx: (cherrySide === 'left' ? 1 : -1) * 140,
            vy: cfg.propEmoji === '🪂' ? -240 : -460,
            rot: 0, vrot: cfg.propEmoji === '🪂' ? 1.5 : 14,
            life: 2.6, size: 50, gravity: cfg.propEmoji === '🪂' ? 95 : 440,
          });
        }
      }
    }

    // ---- 10. FROST FREEZE & SNOWBALL AVALANCHE (Full-Page Blizzard + Ice Cube / Viking Snowman!) ----
    else if (anim === 'frost_freeze' || anim === 'snowball_avalanche') {
      const fireTimes = [0.4, 0.9, 1.4, 1.95, 2.5];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === fireTimes.length - 1;
        const isAvalanche = anim === 'snowball_avalanche';
        pPose.dx = -dir * 14;
        audio.playIceFreeze();
        vs.projectiles.push({
          x0: pSlot.x + dir * 24, y0: pSlot.y - 12,
          x1: isAvalanche && !isFinal ? C.x : loseSlot.x, y1: loseSlot.y,
          x: pSlot.x, y: pSlot.y, t: 0, dur: 0.42,
          r: isFinal ? 26 : 16,
          color: '#D4F6FF', stroke: '#1B7FC4',
          emoji: isAvalanche ? '❄️' : (isFinal && cfg.propEmoji === '🍦' ? '🍦' : '❄️'),
          arc: isAvalanche ? 120 : 62, waveAmp: isAvalanche ? 0 : 28, waveFreq: 2,
          trailColor: '#9EF0FF',
          onHit: () => {
            if (isAvalanche) vs.snowmanAlpha = Math.min(1, (idx + 1) / 4);
            else losePose.frozen = Math.min(1, losePose.frozen + 0.25);
            this._spawnSparkles(loseSlot.x, loseSlot.y, '#9EF0FF', 14);
            if (isFinal) {
              losePose.frozen = 1;
              losePose.gag = cfg.loserGag;
              losePose.mood = 'hurt';
              this.state.screenShake = 0.36;
              audio.playIceFreeze();
              vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: '#64D8FF', maxR: 210, t: 0, dur: 0.7 });
              this._addFloater(C.x, C.y - 48, cfg.comicWord, '#1B7FC4', 1.3);
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
      }
      pPose.dx *= Math.pow(0.03, dt);
    }

    // ---- 11. AURORA STEAM CLASH & BEAM ECLIPSE CLASH (Double-Helix Beam Lock -> Full-Page Northern Lights!) ----
    else if (anim === 'aurora_steam_clash' || anim === 'beam_eclipse_clash') {
      vs.beamProgress = t < 2.25 ? Math.min(1, t / 1.9) : 0;
      if (vs.beatIdx === 0 && t > 0.25) { vs.beatIdx = 1; this._playKitSound(leftMeta, 0); }
      if (vs.beatIdx === 1 && t > 1.1) { vs.beatIdx = 2; this._playKitSound(rightMeta, 1); }
      if (vs.beatIdx === 2 && t > 2.25) {
        vs.beatIdx = 3;
        this.state.screenShake = 0.45;
        this.state.starburstWave = 0.9;
        audio.playStarburst();
        this._spawnCloud(C.x, C.y, cfg.primaryColor, cfg.secondaryColor, 220);
        this._spawnCloud(C.x - 180, C.y + 40, '#FFE066', '#9AE6FF', 160);
        vs.shockwaves.push({ x: C.x, y: C.y, color: cfg.fxColor, maxR: 280, t: 0, dur: 0.8 });
        this._addFloater(C.x, C.y - 46, cfg.comicWord, '#7B4CE2', 1.3);
        losePose.gag = cfg.loserGag;
        losePose.mood = 'hurt';
        if (cfg.loserGag === 'frozen') losePose.frozen = 1;
        if (cfg.propEmoji === '🦆') {
          vs.flyingProps.push({
            emoji: '🦆', x: loseSlot.x, y: loseSlot.y - 30,
            vx: 60, vy: -240, rot: 0, vrot: 4, life: 2.0, size: 42, gravity: 240,
          });
        }
        this._spawnConfetti(C.x, C.y, 48);
      }
      if (t < 2.25) {
        vs.leftPose.dx = Math.sin(t * 28) * 5;
        vs.rightPose.dx = -Math.sin(t * 28) * 5;
      }
    }

    // ---- 12. SOLAR ECLIPSE (Full-Page Starry Twilight + Sun & Moon Alignment + Light Up 16-Dot Chest!) ----
    else if (anim === 'solar_eclipse') {
      vs.eclipseProgress = Math.min(1, t / 2.2);
      if (vs.beatIdx === 0 && t > 0.2) {
        vs.beatIdx = 1;
        audio.playEclipseChime();
        this.state.constellationMask.fill(true);
      }
      if (vs.beatIdx === 1 && t > 1.85) {
        vs.beatIdx = 2;
        audio.playStarburst();
        this.state.screenShake = 0.38;
        vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFD43B', maxR: 260, t: 0, dur: 0.85 });
        vs.shockwaves.push({ x: C.x, y: C.y, color: '#A55CE8', maxR: 200, t: 0, dur: 0.7 });
        this._spawnSparkles(C.x, C.y, '#FFE066', 30);
        this._spawnSparkles(C.x, C.y, '#D3A6FF', 22);
        this._addFloater(C.x, C.y - 54, cfg.comicWord, '#B87200', 1.3);
        losePose.gag = cfg.loserGag;
        losePose.mood = 'hurt';
        this._spawnConfetti(C.x, C.y, 48);
      }
      vs.leftPose.dy = Math.sin(t * 4) * -12;
      vs.rightPose.dy = Math.sin(t * 4 + Math.PI) * -12;
    }

    // ---- 13. DISCO CLUB TAKEOVER (Full-Page Neon Spotlights + OSLO & Ink-Blot Dance + Flying Vinyls!) ----
    else if (anim === 'disco_takeover') {
      vs.discoAlpha = Math.min(1, t / 0.5);
      const beatTime = 0.34;
      const expectedBeat = Math.floor(t / beatTime);
      if (expectedBeat > vs.beatIdx && expectedBeat <= 9) {
        vs.beatIdx = expectedBeat;
        audio.playDiscoBeat(expectedBeat);
        // Whole A4 paper grooves along!
        this.state.osloAnim.bounce = 0.65;
        this.state.osloAnim.armWave = 0.9;
        this.state.inkBlot.crownBounce = 0.5;
        this._spawnEmojiParticles(expectedBeat % 2 === 0 ? L.x : R.x, L.y - 36, 'note', 2);
        if (expectedBeat === 3 || expectedBeat === 6) {
          const throwSide = expectedBeat === 3
            ? (vs.leftId === 'disco_zombie' ? 'left' : 'right')
            : pSide;
          const tFrom = throwSide === 'left' ? L : R;
          const tTo = throwSide === 'left' ? R : L;
          const tMeta = throwSide === 'left' ? leftMeta : rightMeta;
          vs.projectiles.push({
            x0: tFrom.x, y0: tFrom.y, x1: tTo.x, y1: tTo.y,
            x: tFrom.x, y: tFrom.y, t: 0, dur: 0.44, r: 16,
            emoji: throwSide === (vs.leftId === 'disco_zombie' ? 'left' : 'right') ? '💿' : (cfg.propEmoji || tMeta.weaponEmoji || '🎵'),
            color: tMeta.weaponColor || '#E070FF',
            arc: 80, vrot: 16, trailColor: '#64F0FF',
          });
        }
        if (expectedBeat === 7) {
          audio.playVictory();
          this._addFloater(C.x, C.y - 46, cfg.comicWord, '#E070FF', 1.3);
          losePose.gag = cfg.loserGag;
          losePose.mood = 'hurt';
          this._spawnConfetti(C.x, C.y, 46);
        }
      }
      vs.leftPose.dy = Math.abs(Math.sin(t * 9.5)) * -20;
      vs.leftPose.rot = Math.sin(t * 4.8) * 0.24;
      vs.rightPose.dy = Math.abs(Math.cos(t * 9.5)) * -20;
      vs.rightPose.rot = -Math.sin(t * 4.8) * 0.24;
    }

    // ---- 14. GALAXY PORTAL WARP (Twin Spinning Portals teleport cosmic stars straight onto rival's head!) ----
    else if (anim === 'portal_warp') {
      vs.portals = [
        { x: pSlot.x + dir * 72, y: pSlot.y, r: 34, color: '#8A6CFF', alpha: Math.min(1, t / 0.45) },
        { x: sSlot.x, y: sSlot.y - 108, r: 38, color: '#64F0FF', alpha: Math.min(1, Math.max(0, (t - 0.35) / 0.4)) },
      ];
      const fireTimes = [0.65, 1.3, 1.95, 2.5];
      if (vs.beatIdx < fireTimes.length && t >= fireTimes[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === fireTimes.length - 1;
        audio.playEclipseChime();
        // Shoot into Portal 1 -> pop out of Portal 2 right above rival's head!
        vs.projectiles.push({
          x0: sSlot.x, y0: sSlot.y - 108, x1: sSlot.x, y1: sSlot.y,
          x: sSlot.x, y: sSlot.y - 108, t: 0, dur: 0.36, r: isFinal ? 22 : 15,
          emoji: isFinal ? '🌟' : '⭐', color: '#7B8FFF', arc: 0, waveAmp: 18, waveFreq: 2,
          trailColor: '#B8D4FF',
          onHit: () => {
            sPose.scale = Math.max(0.62, sPose.scale - 0.1);
            this._spawnSparkles(sSlot.x, sSlot.y, '#9AE6FF', 16);
            if (isFinal) {
              this.state.screenShake = 0.34;
              audio.playStarburst();
              vs.shockwaves.push({ x: sSlot.x, y: sSlot.y, color: '#8A6CFF', maxR: 190, t: 0, dur: 0.68 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, '#6B5CE7', 1.3);
              losePose.gag = cfg.loserGag;
              losePose.mood = 'hurt';
              this._spawnConfetti(C.x, C.y, 44);
            }
          },
        });
      }
    }

    // ---- 15. OSLO PAPER AWAKENING (Whole A4 Sheet Comes Alive: Flag + Net + 16-Dot Chest + Red Pinwheel!) ----
    else if (anim === 'oslo_paper_awakening') {
      const beats = [0.35, 1.0, 1.65, 2.35];
      if (vs.beatIdx < beats.length && t >= beats[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        if (idx === 0) {
          this._spawnFlagButterflies(6);
          audio.playWindChime();
        } else if (idx === 1) {
          for (let s = 0; s < 5; s++) this.state.netStrings[s] = 1;
          audio.playHarpString(3);
          this.state.constellationMask.fill(true);
        } else if (idx === 2) {
          this.state.osloAnim.pinwheelVel = 24;
          this.state.starburstWave = 1.0;
          audio.playPinwheelWhoosh(2.0);
          // 1-2-3-4 colorful blocks arc across!
          ['1️⃣', '2️⃣', '3️⃣', '4️⃣'].forEach((em, k) => {
            vs.projectiles.push({
              x0: pSlot.x, y0: pSlot.y, x1: loseSlot.x, y1: loseSlot.y,
              x: pSlot.x, y: pSlot.y, t: 0, dur: 0.45 + k * 0.08, r: 16,
              emoji: em, color: '#E86F8C', arc: 70 + k * 25, trailColor: '#FFE066',
            });
          });
        } else {
          this.state.screenShake = 0.44;
          audio.playStarburst();
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#F0B429', maxR: 280, t: 0, dur: 0.8 });
          this._addFloater(C.x, C.y - 46, cfg.comicWord, '#D63B3B', 1.35);
          losePose.gag = cfg.loserGag;
          losePose.mood = 'hurt';
          this._spawnConfetti(C.x, C.y, 55);
        }
      }
    }

    // ---- 16. SYMPHONY CLANG & PAINT SPLASH / INK CARNIVAL / FIRE METEOR STORM ----
    else if (anim === 'symphony_clang' || anim === 'paint_splash_duel' || anim === 'ink_carnival' || anim === 'fire_meteor_storm') {
      const beats = [0.4, 0.9, 1.4, 1.95, 2.5];
      if (vs.beatIdx < beats.length && t >= beats[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === beats.length - 1;
        if (anim === 'symphony_clang') {
          vs.leftPose.dx = 76; vs.rightPose.dx = -76;
          vs.leftPose.dy = -34; vs.rightPose.dy = -34;
          audio.playMetalClang(idx);
          this._spawnEmojiParticles(C.x, C.y - 30, 'note', 3);
          vs.shockwaves.push({ x: C.x, y: C.y, color: '#FFE066', maxR: 135, t: 0, dur: 0.5 });
        } else if (anim === 'fire_meteor_storm') {
          // Sky-drop fire meteors plummeting diagonally from the top of the A4 sheet!
          audio.playHit(idx + 2, isFinal);
          const startX = loseSlot.x - dir * 180 + (idx - 2) * 55;
          vs.projectiles.push({
            x0: startX, y0: -30, x1: loseSlot.x, y1: loseSlot.y,
            x: startX, y: -30, t: 0, dur: 0.42, r: isFinal ? 24 : 16,
            emoji: '🔥', color: '#FF5722', arc: -30, trailColor: '#FFE066',
            onHit: () => {
              this._spawnSparkles(loseSlot.x, loseSlot.y, '#FF6B2B', 16);
              if (cfg.propEmoji === '🍿') {
                vs.flyingProps.push({
                  emoji: '🍿', x: loseSlot.x, y: loseSlot.y - 20,
                  vx: (Math.random() - 0.5) * 260, vy: -300 - Math.random() * 140,
                  rot: 0, vrot: 10, life: 1.9, size: 34,
                });
              }
            },
          });
        } else {
          // Paint Splash / Cone Toss / Ink Carnival: lobbing rainbow paint drops, traffic cones, or bouncing crowns & ink!
          this._playKitSound(pMeta, idx);
          const emoji = anim === 'ink_carnival' ? (idx % 2 === 0 ? '👑' : '🖤') : (cfg.propEmoji || '🎨');
          vs.projectiles.push({
            x0: pSlot.x, y0: pSlot.y - 16, x1: loseSlot.x, y1: loseSlot.y,
            x: pSlot.x, y: pSlot.y, t: 0, dur: 0.42, r: 17, emoji, color: cfg.fxColor,
            arc: 105 + idx * 14, vrot: 12, trailColor: cfg.fxColor,
            onHit: () => { this._spawnSparkles(loseSlot.x, loseSlot.y, cfg.fxColor, 16); },
          });
        }
        if (isFinal) {
          this.state.screenShake = 0.36;
          audio.playVictory();
          vs.shockwaves.push({ x: loseSlot.x, y: loseSlot.y, color: cfg.fxColor, maxR: 195, t: 0, dur: 0.65 });
          this._addFloater(C.x, C.y - 44, cfg.comicWord, cfg.fxColor, 1.3);
          losePose.gag = cfg.loserGag;
          losePose.mood = 'hurt';
          this._spawnConfetti(C.x, C.y, 44);
        }
      }
      vs.leftPose.dx *= Math.pow(0.03, dt);
      vs.rightPose.dx *= Math.pow(0.03, dt);
      vs.leftPose.dy *= Math.pow(0.05, dt);
      vs.rightPose.dy *= Math.pow(0.05, dt);
    }

    // ---- 17. CHARACTER-ACCURATE FALLBACK DUEL (Each fighter ALWAYS fires THEIR OWN authentic weapon on high curved arcs!) ----
    else {
      const beats = [0.4, 1.0, 1.65, 2.35];
      if (vs.beatIdx < beats.length && t >= beats[vs.beatIdx]) {
        const idx = vs.beatIdx++;
        const isFinal = idx === beats.length - 1;
        const attackerSide = isFinal ? winSide : (idx % 2 === 0 ? 'left' : 'right');
        const attMeta = attackerSide === 'left' ? leftMeta : rightMeta;
        const aSlot = attackerSide === 'left' ? L : R;
        const dSlot = attackerSide === 'left' ? R : L;
        const aPose = attackerSide === 'left' ? vs.leftPose : vs.rightPose;
        const dPose = attackerSide === 'left' ? vs.rightPose : vs.leftPose;
        aPose.scale = isFinal ? 1.3 : 1.16;
        this._playKitSound(attMeta, idx);
        vs.projectiles.push({
          x0: aSlot.x, y0: aSlot.y - 10, x1: dSlot.x, y1: dSlot.y,
          x: aSlot.x, y: aSlot.y, t: 0, dur: 0.44, r: isFinal ? 22 : 15,
          color: attMeta.weaponColor, stroke: '#1F1D24',
          emoji: attMeta.weaponEmoji, arc: isFinal ? 125 : 75,
          waveAmp: isFinal ? 22 : 0, waveFreq: 3, trailColor: attMeta.accent,
          onHit: () => {
            dPose.dx = (attackerSide === 'left' ? 1 : -1) * 24;
            dPose.mood = 'hurt';
            this._spawnSparkles(dSlot.x, dSlot.y, attMeta.weaponColor, 16);
            if (isFinal) {
              this.state.screenShake = 0.36;
              vs.shockwaves.push({ x: dSlot.x, y: dSlot.y, color: attMeta.weaponColor, maxR: 185, t: 0, dur: 0.62 });
              this._addFloater(C.x, C.y - 44, cfg.comicWord, attMeta.color, 1.25);
              losePose.gag = cfg.loserGag;
              this._spawnConfetti(C.x, C.y, 40);
            }
          },
        });
      }
      vs.leftPose.dx *= Math.pow(0.03, dt);
      vs.rightPose.dx *= Math.pow(0.03, dt);
      vs.leftPose.scale += (1 - vs.leftPose.scale) * Math.min(1, dt * 6);
      vs.rightPose.scale += (1 - vs.rightPose.scale) * Math.min(1, dt * 6);
    }

    // Complete showdown -> STRICTLY ONE WINNER gets the golden crown + loser locks comic gag!
    if (vs.elapsed >= vs.duration) {
      vs.active = false;
      vs.finished = true;
      vs.beamProgress = 0;
      audio.playVictory();
      const winPose = winSide === 'left' ? vs.leftPose : vs.rightPose;
      const winSlot = winSide === 'left' ? L : R;
      winPose.mood = 'befriended';
      winPose.gag = null;
      losePose.mood = 'hurt';
      if (!losePose.gag) losePose.gag = cfg.loserGag || 'dizzy';
      if (losePose.gag === 'frozen') losePose.frozen = 1;
      this._spawnSparkles(winSlot.x, winSlot.y - 48, '#FFD43B', 22);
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
