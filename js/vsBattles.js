/**
 * Plants vs. Zombies Character Roster & Fantastical VS Matchup Engine (v4)
 * - Every single character has its own strict CHARACTER_KIT (weapons, colors, sounds — Sunflower NEVER spits peas!)
 * - ZERO ties ("绝不平局"): Every pairing resolves to a clear, funny, lore-consistent winner + bespoke loser comic gag!
 * - 48+ hand-crafted Easter egg matchups with full-page A4 fantastical world transformations (worldFx)!
 */

export const PVZ_CHARACTERS = [
  {
    id: 'peashooter',
    faction: 'plant',
    archetype: 'pea',
    color: '#55BF3D',
    accent: '#B5FF7A',
    zh: {
      name: '豌豆射手',
      allyName: '连射豌豆炮',
      allyDesc: '连射 3 颗弹跳绿豌豆，造成 24 点伤害并 +1x 连击！',
      allyQuote: '“噗噗噗！豌豆射手前来支援草坪！”',
    },
    en: {
      name: 'Peashooter',
      allyName: 'Pea Volley',
      allyDesc: 'Fires 3 rapid green peas for 24 damage & +1x combo!',
      allyQuote: '"Pew-pew-pew! Peashooter reporting for duty!"',
    },
    allyCost: 15,
    allyEffect: { damage: 24, heal: 0, shield: 0, freeze: false, combo: 1, sparks: 0, pierce: false },
  },
  {
    id: 'sunflower',
    faction: 'plant',
    archetype: 'sun',
    color: '#F4B400',
    accent: '#FFF28A',
    zh: {
      name: '向日葵',
      allyName: '金色阳光浴',
      allyDesc: '回复 24 点体力并洒下 +22 魔法火花！',
      allyQuote: '“向日葵闪耀登场！暖洋洋的阳光送给你！”',
    },
    en: {
      name: 'Sunflower',
      allyName: 'Sunny Bloom',
      allyDesc: 'Restores +24 HP and showers +22 Sparks!',
      allyQuote: '"Sunflower shining bright! Catch these warm suns!"',
    },
    allyCost: 15,
    allyEffect: { damage: 0, heal: 24, shield: 8, freeze: false, combo: 0, sparks: 22, pierce: false },
  },
  {
    id: 'snow_pea',
    faction: 'plant',
    archetype: 'ice',
    color: '#38B6F0',
    accent: '#C4F3FF',
    zh: {
      name: '寒冰射手',
      allyName: '寒冰冻结豆',
      allyDesc: '造成 18 点冰霜伤害，并冻结减慢怪兽弹幕！',
      allyQuote: '“嗖嗖！寒冰射手把坏脾气全冻成冰棒！”',
    },
    en: {
      name: 'Snow Pea',
      allyName: 'Frost Pea Freeze',
      allyDesc: 'Deals 18 frost damage & freezes enemy projectiles!',
      allyQuote: '"Brrr! Snow Pea chilling the battlefield!"',
    },
    allyCost: 15,
    allyEffect: { damage: 18, heal: 0, shield: 8, freeze: true, combo: 1, sparks: 0, pierce: false },
  },
  {
    id: 'cherry_bomb',
    faction: 'plant',
    archetype: 'bomb',
    color: '#E02432',
    accent: '#FFE066',
    zh: {
      name: '樱桃炸弹',
      allyName: '双子樱桃大爆',
      allyDesc: '无视护盾炸出 38 点超级爆发伤害！',
      allyQuote: '“3、2、1……樱桃炸弹 BOOOOM！”',
    },
    en: {
      name: 'Cherry Bomb',
      allyName: 'Twin Cherry Boom',
      allyDesc: 'Pierces guard with a massive 38-damage BOOOOM!',
      allyQuote: '"3, 2, 1... Cherry Bomb BOOOOM!"',
    },
    allyCost: 20,
    allyEffect: { damage: 38, heal: 0, shield: 0, freeze: false, combo: 2, sparks: 0, pierce: true },
  },
  {
    id: 'conehead',
    faction: 'zombie',
    archetype: 'zombie',
    color: '#FF8C24',
    accent: '#FFD39E',
    zh: {
      name: '路障僵尸',
      intro: '“唔哇～我的橙色路障帽子超结实，敢不敢来碰碰看？”',
      win: '“哎呀路障飞走啦！哈哈玩得真开心，咱们握手言和！”',
    },
    en: {
      name: 'Conehead Zombie',
      intro: '"Mwaah~ My orange road cone is extra bouncy! Catch!"',
      win: '"Whoa, my cone flew off! That was a blast!"',
    },
    arenaDuel: { maxHp: 96, atkBase: 12, projSpeed: 0.78, projCount: 2, projColor: '#FF8C24', projShape: 'cone' },
  },
  {
    id: 'buckethead',
    faction: 'zombie',
    archetype: 'shield',
    color: '#738EA8',
    accent: '#DCE6F2',
    zh: {
      name: '铁桶僵尸',
      intro: '“当当当！头顶铁桶防御拉满，听听我的铁桶鼓点！”',
      win: '“叮铃咣啷！铁桶被你敲成音乐铃啦，佩服佩服！”',
    },
    en: {
      name: 'Buckethead Zombie',
      intro: '"Clang-clang! Steel bucket armor engaged!"',
      win: '"Ding-dong! You turned my bucket into a musical bell!"',
    },
    arenaDuel: { maxHp: 118, atkBase: 14, projSpeed: 0.82, projCount: 3, projColor: '#6B88A8', projShape: 'bucket' },
  },
  {
    id: 'disco_zombie',
    faction: 'zombie',
    archetype: 'disco',
    color: '#A548E8',
    accent: '#FF9EEB',
    zh: {
      name: '舞王僵尸',
      intro: '“Yo！灯光音乐起！跟着我的霓虹迪斯科节拍一起弹反！”',
      win: '“太摇摆啦！OSLO 是整张 A4 纸最闪亮的舞王搭档！”',
    },
    en: {
      name: 'Disco Zombie',
      intro: '"Yo! Cue the disco ball! Bounce to my funky groove!"',
      win: '"Groovy moves! You own the A4 dance floor!"',
    },
    arenaDuel: { maxHp: 112, atkBase: 14, projSpeed: 0.88, projCount: 3, projColor: '#A548E8', projShape: 'disco' },
  },
  {
    id: 'gargantuar',
    faction: 'zombie',
    archetype: 'giant',
    color: '#C7582E',
    accent: '#FFD199',
    zh: {
      name: '巨人僵尸',
      intro: '“轰隆隆！电线杆挥起来，背上的小鬼也要凑热闹！”',
      win: '“哇哈哈！四格小队长力气居然这么大，服气服气！”',
    },
    en: {
      name: 'Gargantuar',
      intro: '"STOMP! Watch out for my utility pole and mischievous Imp!"',
      win: '"Bwaha! What a mighty little paper hero!"',
    },
    arenaDuel: { maxHp: 148, atkBase: 16, projSpeed: 0.9, projCount: 4, projColor: '#C7582E', projShape: 'giant' },
  },
];

/**
 * Character-accurate identity + authentic weapon kit!
 * Every fighter ALWAYS fires their own weapon/element — never borrowing someone else's projectile!
 */
export const FIGHTER_META = {
  armored_knight: {
    id: 'armored_knight', faction: 'monster', archetype: 'shield',
    color: '#6E5BB8', accent: '#C6D4F2', zhName: '铁甲小骷髅', enName: 'Armored Knight',
    weaponEmoji: '🛡️', weaponColor: '#8CA4CC', sound: 'clang', power: 72,
  },
  magos: {
    id: 'magos', faction: 'monster', archetype: 'fire',
    color: '#E5482B', accent: '#FFE082', zhName: '红角火焰兽', enName: 'Magos',
    weaponEmoji: '🔥', weaponColor: '#FF5722', sound: 'fire', power: 82,
  },
  cerek: {
    id: 'cerek', faction: 'monster', archetype: 'giant',
    color: '#48A842', accent: '#B8F08A', zhName: '木棒大绿怪', enName: 'Cerek',
    weaponEmoji: '🪵', weaponColor: '#66B848', sound: 'slam', power: 80,
  },
  colossan: {
    id: 'colossan', faction: 'monster', archetype: 'ice',
    color: '#2998DE', accent: '#C2F3FF', zhName: '冰晶大巨人', enName: 'Colossan',
    weaponEmoji: '💎', weaponColor: '#48C2F8', sound: 'ice', power: 84,
  },
  noctissa: {
    id: 'noctissa', faction: 'monster', archetype: 'moon',
    color: '#9B4BD6', accent: '#FFF29C', zhName: '月夜蝙蝠仙', enName: 'Noctissa',
    weaponEmoji: '🌙', weaponColor: '#C982FF', sound: 'eclipse', power: 79,
  },
  grimlord: {
    id: 'grimlord', faction: 'monster', archetype: 'magic',
    color: '#3B4C8A', accent: '#B8D4FF', zhName: '星杖兜帽王', enName: 'Grimlord',
    weaponEmoji: '⭐', weaponColor: '#7B8FFF', sound: 'magic', power: 88,
  },
  peashooter: {
    id: 'peashooter', faction: 'plant', archetype: 'pea',
    color: '#55BF3D', accent: '#B5FF7A', zhName: '豌豆射手', enName: 'Peashooter',
    weaponEmoji: null, weaponColor: '#7CE844', sound: 'pea', power: 70,
  },
  sunflower: {
    id: 'sunflower', faction: 'plant', archetype: 'sun',
    color: '#F4B400', accent: '#FFF28A', zhName: '向日葵', enName: 'Sunflower',
    weaponEmoji: '☀️', weaponColor: '#FFD43B', sound: 'sun', power: 74,
  },
  snow_pea: {
    id: 'snow_pea', faction: 'plant', archetype: 'ice',
    color: '#38B6F0', accent: '#C4F3FF', zhName: '寒冰射手', enName: 'Snow Pea',
    weaponEmoji: '❄️', weaponColor: '#7CE8FF', sound: 'ice', power: 78,
  },
  cherry_bomb: {
    id: 'cherry_bomb', faction: 'plant', archetype: 'bomb',
    color: '#E02432', accent: '#FFE066', zhName: '樱桃炸弹', enName: 'Cherry Bomb',
    weaponEmoji: '🍒', weaponColor: '#FF4538', sound: 'boom', power: 90,
  },
  conehead: {
    id: 'conehead', faction: 'zombie', archetype: 'zombie',
    color: '#FF8C24', accent: '#FFD39E', zhName: '路障僵尸', enName: 'Conehead',
    weaponEmoji: '🚧', weaponColor: '#FF8C24', sound: 'cone', power: 58,
  },
  buckethead: {
    id: 'buckethead', faction: 'zombie', archetype: 'shield',
    color: '#6E8BA8', accent: '#DCE6F2', zhName: '铁桶僵尸', enName: 'Buckethead',
    weaponEmoji: '🪣', weaponColor: '#8CA4C2', sound: 'clang', power: 75,
  },
  disco_zombie: {
    id: 'disco_zombie', faction: 'zombie', archetype: 'disco',
    color: '#A548E8', accent: '#FF9EEB', zhName: '舞王僵尸', enName: 'Disco Zombie',
    weaponEmoji: '💿', weaponColor: '#E070FF', sound: 'disco', power: 77,
  },
  gargantuar: {
    id: 'gargantuar', faction: 'zombie', archetype: 'giant',
    color: '#C7582E', accent: '#FFD199', zhName: '巨人僵尸', enName: 'Gargantuar',
    weaponEmoji: '🪵', weaponColor: '#D96E3B', sound: 'slam', power: 87,
  },
  oslo: {
    id: 'oslo', faction: 'hero', archetype: 'oslo',
    color: '#E86F8C', accent: '#FFE066', zhName: 'OSLO 小队长', enName: 'OSLO',
    weaponEmoji: '★', weaponColor: '#F0B429', sound: 'oslo', power: 92,
  },
  ink_crown: {
    id: 'ink_crown', faction: 'hero', archetype: 'ink',
    color: '#1F1D24', accent: '#FFD166', zhName: '皇冠小墨团', enName: 'Ink Crown',
    weaponEmoji: '👑', weaponColor: '#2B2836', sound: 'ink', power: 76,
  },
};

export const ALL_STICKER_IDS = Object.keys(FIGHTER_META);

/**
 * 48 Hand-Crafted Fantastical Easter Egg Matchups!
 * Every single combo has:
 * - Strict winner ('star' or 'other' — NEVER a draw!)
 * - Full-page A4 fantastical worldFx transformation
 * - Bespoke comic loserGag ('dizzy'|'frozen'|'flower_hat'|'singed'|'bubbled'|'inked'|'shrunk'|'starstruck'|'knocked')
 * - Character-accurate weapons & non-flat trajectories!
 */
const SIGNATURE_COMBOS = [
  // ==================== 🌻 SUNFLOWER EASTER EGGS (NEVER SPITS PEAS!) ====================
  {
    pair: ['sunflower', 'noctissa'],
    star: 'sunflower',
    animType: 'solar_eclipse',
    worldFx: 'eclipse_night',
    winner: 'star',
    loserGag: 'starstruck',
    propEmoji: '🌘',
    fxColor: '#FFD43B',
    zh: { title: '🌘 全纸日全食！破晓太阳神！', sub: '满纸星空降临日食奇观，向日葵超级晨光压过金月夺冠！', word: '破晓日食！' },
    en: { title: '🌘 Grand Paper Eclipse!', sub: 'The whole A4 turns starry night until Sunflower\'s Dawn Ray wins!', word: 'ECLIPSE DAWN!' },
  },
  {
    pair: ['sunflower', 'buckethead'],
    star: 'sunflower',
    animType: 'mirror_reflect',
    worldFx: 'sun_garden',
    winner: 'other', // Plot twist! Metal bucket acts as a giant laser mirror!
    loserGag: 'starstruck',
    propEmoji: '🪞',
    fxColor: '#FFE066',
    zh: { title: '🪞 彩蛋反转！铁桶太阳反光镜！', sub: '向日葵射出耀眼金光，却被锃亮铁桶折返变身七彩激光！', word: '镜面反杀！' },
    en: { title: '🪞 Secret Reversal! Bucket Mirror!', sub: 'Buckethead\'s shiny steel bucket reflects the sunbeam right back!', word: 'MIRROR LASER!' },
  },
  {
    pair: ['sunflower', 'armored_knight'],
    star: 'sunflower',
    animType: 'mirror_reflect',
    worldFx: 'sun_garden',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🌻',
    fxColor: '#FFD43B',
    zh: { title: '☀️ 圣光棱镜！骑士长出花冠！', sub: '金光在铁甲上折射出漫天彩虹，融化盔甲开出向日葵！', word: '圣光开花！' },
    en: { title: '☀️ Prism Armor Bloom!', sub: 'Sunbeams refract across the steel armor and crown Knight with flowers!', word: 'SUN BLOOM!' },
  },
  {
    pair: ['sunflower', 'conehead'],
    star: 'sunflower',
    animType: 'sun_garden_bloom',
    worldFx: 'sun_garden',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🌻',
    fxColor: '#FFD43B',
    zh: { title: '🚧 彩蛋！路障里长出大太阳花！', sub: '暖阳照耀整张画纸，直接从路障帽顶萌出一朵大向日葵！', word: '帽子开花啦！' },
    en: { title: '🚧 Cone-Top Sunflower!', sub: 'Golden sunbeams sprout a giant sunflower right out of the cone!', word: 'BLOOM POP!' },
  },
  {
    pair: ['sunflower', 'grimlord'],
    star: 'sunflower',
    animType: 'sun_garden_bloom',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🦋',
    fxColor: '#FFE066',
    zh: { title: '🌅 晨光驱散黑夜！蝴蝶满纸飞！', sub: '向日葵太阳波把兜帽王的暗夜魔雾全变成缤纷彩蝶与彩虹！', word: '阳光破晓！' },
    en: { title: '🌅 Dawn Turns Night to Butterflies!', sub: 'Warm golden sunbeams turn Grimlord\'s dark mist into rainbow butterflies!', word: 'SUNRISE!' },
  },
  {
    pair: ['sunflower', 'peashooter'],
    star: 'sunflower',
    animType: 'gatling_sun_boost',
    worldFx: 'sun_garden',
    winner: 'other', // Supercharged Golden Gatling Pea wins the MVP duel!
    loserGag: 'starstruck',
    propEmoji: '☀️',
    fxColor: '#FFD43B',
    zh: { title: '☀️ 隐藏彩蛋！黄金机枪豌豆皇！', sub: '向日葵灌注三颗超级太阳，豌豆射手进化机枪扫射夺得冠军！', word: '机枪进化！' },
    en: { title: '☀️ Hidden Egg! Golden Gatling Pea!', sub: 'Triple golden suns evolve Peashooter into Mega Gatling Champion!', word: 'GATLING!' },
  },
  {
    pair: ['sunflower', 'snow_pea'],
    star: 'sunflower',
    animType: 'sun_rainbow_shower',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🌈',
    fxColor: '#FFD43B',
    zh: { title: '🌦️ 奇幻太阳雨！全纸双彩虹！', sub: '骄阳与寒冰豆在半空折射出横跨整张 A4 的双层大彩虹！', word: '双彩虹奇观！' },
    en: { title: '🌦️ Double-Rainbow Sunshower!', sub: 'Sunbeams + frost crystals paint a full-page double rainbow!', word: 'RAINBOW!' },
  },
  {
    pair: ['sunflower', 'cherry_bomb'],
    star: 'sunflower',
    animType: 'cherry_supernova',
    worldFx: 'fireworks_sky',
    winner: 'other',
    loserGag: 'singed',
    propEmoji: '🎆',
    fxColor: '#FF9A2B',
    zh: { title: '☀️ 太阳过载！超新星樱桃烟花！', sub: '阳光给樱桃炸弹充能 300%，炸出照亮整张纸的黄金烟花雨！', word: '太阳超新星！' },
    en: { title: '☀️ Solar Supernova Cherry!', sub: 'Sunlight overcharges Cherry Bomb 300% into a golden fireworks blast!', word: 'SUPERNOVA!' },
  },
  {
    pair: ['sunflower', 'colossan'],
    star: 'sunflower',
    animType: 'sun_rainbow_shower',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'bubbled',
    propEmoji: '🌈',
    fxColor: '#FFD43B',
    zh: { title: '☀️ 暖阳融化冰山！彩虹瀑布！', sub: '超级太阳把冰晶巨人融成闪亮彩虹喷泉，顺手摘走皇冠！', word: '冰雪融化！' },
    en: { title: '☀️ Melting Glacier Rainbow!', sub: 'Golden sunshine melts the Ice Titan into a sparkling rainbow waterfall!', word: 'MELT BLOOM!' },
  },
  {
    pair: ['sunflower', 'magos'],
    star: 'sunflower',
    animType: 'beam_eclipse_clash',
    worldFx: 'fireworks_sky',
    winner: 'other',
    loserGag: 'singed',
    propEmoji: '🔥',
    fxColor: '#FF782B',
    zh: { title: '🌋 骄阳碰烈焰！盛夏超级热浪！', sub: '两股炙热光波冲破纸面，红角火焰兽吞下烈焰更胜一筹！', word: '盛夏超燃！' },
    en: { title: '🌋 Solar Flare Heatwave!', sub: 'Sunbeam meets demon flame—Magos absorbs the heat to win!', word: 'SOLAR FLARE!' },
  },
  {
    pair: ['sunflower', 'cerek'],
    star: 'sunflower',
    animType: 'sun_garden_bloom',
    worldFx: 'sun_garden',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🌻',
    fxColor: '#FFD43B',
    zh: { title: '🌿 苔藓木棒开花啦！春日魔法！', sub: '阳光一照，大绿怪的木棒瞬间发芽开满向日葵，甘拜下风！', word: '木棒发芽！' },
    en: { title: '🌿 Sprouting Club Garden!', sub: 'Warm sunlight makes Cerek\'s mossy club bloom with sunflowers!', word: 'MEGA BLOOM!' },
  },
  {
    pair: ['sunflower', 'disco_zombie'],
    star: 'disco_zombie',
    animType: 'disco_takeover',
    worldFx: 'disco_club',
    winner: 'other', // Sunflower outshines the disco ball!
    loserGag: 'starstruck',
    propEmoji: '🪩',
    fxColor: '#FFD43B',
    zh: { title: '🌻 阳光迪斯科！太阳花抢走 C 位！', sub: '舞王放起全屏霓虹灯球，结果向日葵自己发光更耀眼夺冠！', word: '太阳 C 位！' },
    en: { title: '🌻 Sunshine Steals the Disco!', sub: 'Disco Zombie starts the party, then Sunflower outshines the disco ball!', word: 'SUN DIVA!' },
  },
  {
    pair: ['sunflower', 'gargantuar'],
    star: 'gargantuar',
    animType: 'imp_launch',
    worldFx: 'seismic_quake',
    winner: 'other', // Imp gets charmed by Sunflower's giant sun!
    loserGag: 'flower_hat',
    propEmoji: '🌻',
    fxColor: '#FFD43B',
    zh: { title: '🌻 巨人小鬼被阳光萌翻啦！', sub: '电线杆刚砸下，向日葵的大太阳直接把巨人与小鬼哄成花童！', word: '春日野餐！' },
    en: { title: '🌻 Giant Charmed by Sunshine!', sub: 'Sunflower sprouts daisies on the utility pole and wins with warmth!', word: 'DAISY CHARM!' },
  },
  {
    pair: ['sunflower', 'oslo'],
    star: 'sunflower',
    animType: 'sun_rainbow_shower',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'flower_hat',
    propEmoji: '🇳🇴',
    fxColor: '#FFD43B',
    zh: { title: '☀️ 彩蛋！奥斯陆午夜太阳奇观！', sub: '北欧永不落下的黄金太阳升起，全纸彩旗飘扬蝴蝶漫天！', word: '午夜太阳！' },
    en: { title: '☀️ Easter Egg! Oslo Midnight Sun!', sub: 'The legendary Nordic Midnight Sun bathes Oslo in golden petals!', word: 'MIDNIGHT SUN!' },
  },

  // ==================== 🌱 PEASHOOTER EASTER EGGS ====================
  {
    pair: ['peashooter', 'magos'],
    star: 'peashooter',
    animType: 'torchwood_combo',
    worldFx: 'fireworks_sky',
    winner: 'star',
    loserGag: 'singed',
    propEmoji: '🔥',
    fxColor: '#FF6B2B',
    zh: { title: '🔥 隐藏彩蛋！火炬树桩等离子豌豆！', sub: '绿豌豆穿过烈焰升级为蓝焰等离子彗星，全纸流星雨反杀！', word: '等离子火豆！' },
    en: { title: '🔥 Torchwood Plasma Peas!', sub: 'Peas ignite through Torchwood flame into Blue-Fire Plasma Comets!', word: 'PLASMA PEA!' },
  },
  {
    pair: ['peashooter', 'armored_knight'],
    star: 'peashooter',
    animType: 'pinball_ricochet',
    worldFx: 'symphony_waves',
    winner: 'other', // Boomerang pinball bonks Peashooter!
    loserGag: 'dizzy',
    propEmoji: '🛡️',
    fxColor: '#7CD0FF',
    zh: { title: '🏓 全纸弹珠台！铁盾回旋反杀！', sub: '绿豌豆在铁盾上疯狂弹遍整张画纸，最后一球弹回敲晕射手！', word: '弹珠反杀！' },
    en: { title: '🏓 Paper Pinball Boomerang!', sub: 'Peas ricochet across the entire A4 sheet and bonk right back!', word: 'PINBALL KO!' },
  },
  {
    pair: ['peashooter', 'conehead'],
    star: 'peashooter',
    animType: 'pea_barrage',
    worldFx: 'comic_boom',
    winner: 'star',
    loserGag: 'knocked',
    propEmoji: '🚧',
    fxColor: '#69D842',
    zh: { title: '🌱 经典草坪守卫！路障冲上云霄！', sub: '高抛弧线豌豆连射，一发超级巨无霸豌豆把橙色路障打飞！', word: '路障起飞！' },
    en: { title: '🌱 Classic Lawn Defense!', sub: 'Arcing pea volley finishes with a Mega-Pea launching the road cone!', word: 'CONE BLAST!' },
  },
  {
    pair: ['peashooter', 'buckethead'],
    star: 'peashooter',
    animType: 'pinball_ricochet',
    worldFx: 'paint_splatter',
    winner: 'other', // Buckethead armor tanks regular peas & splashes red paint!
    loserGag: 'inked',
    propEmoji: '🪣',
    fxColor: '#D93838',
    zh: { title: '🪣 铁桶硬抗豌豆！红漆反击！', sub: '普通豌豆打在铁桶上叮当弹飞，铁桶僵尸甩出一桶红油漆获胜！', word: '油漆泼墨！' },
    en: { title: '🪣 Bucket Tanks & Paint Splash!', sub: 'Metal bucket shrugs off peas and splashes red paint across the page!', word: 'PAINT SPLAT!' },
  },
  {
    pair: ['peashooter', 'snow_pea'],
    star: 'snow_pea',
    animType: 'twin_helix_duel',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '💚💙 双豆螺旋极光对决！寒冰胜！', sub: '绿豆与冰豆在半空缠绕螺旋对射，寒冰射手一记速冻封箱！', word: '冰豆速冻！' },
    en: { title: '💚💙 Twin Pea Spiral Clash!', sub: 'Green & Frost peas spiral mid-air until Snow Pea freezes the win!', word: 'FROST WIN!' },
  },
  {
    pair: ['peashooter', 'gargantuar'],
    star: 'gargantuar',
    animType: 'imp_launch',
    worldFx: 'seismic_quake',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '😈',
    fxColor: '#D96E3B',
    zh: { title: '🪵 巨人重锤震天！小鬼空降偷家！', sub: '巨人顶着豌豆雨砸出震波，背上小鬼高空空降一击定胜负！', word: '小鬼空降！' },
    en: { title: '🪵 Giant Smash & Imp Drop!', sub: 'Gargantuar tanks the peas and lobs his cheeky Imp from the sky!', word: 'IMP DROP!' },
  },
  {
    pair: ['peashooter', 'oslo'],
    star: 'oslo',
    animType: 'oslo_paper_awakening',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'starstruck',
    propEmoji: '⭐',
    fxColor: '#E86F8C',
    zh: { title: '⭐ 跨次元双主角！四格极光夺冠！', sub: '绿豌豆与 1-2-3-4 彩虹星块漫天交错，OSLO 红星风车绝杀！', word: '纸上星爆！' },
    en: { title: '⭐ Cross-Universe Heroes!', sub: 'Peas & 1-2-3-4 paper tiles weave rainbows—OSLO\'s Starburst wins!', word: 'STARBURST!' },
  },

  // ==================== ❄️ SNOW PEA & COLOSSAN ICE EASTER EGGS ====================
  {
    pair: ['snow_pea', 'magos'],
    star: 'snow_pea',
    animType: 'aurora_steam_clash',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'bubbled',
    propEmoji: '🦆',
    fxColor: '#7CE8FF',
    zh: { title: '♨️ 冰火蒸桑拿！极光蒸汽泡泡浴！', sub: '冰与火螺旋炸出横跨全纸的北欧极光，火焰兽被蒸成泡泡浴！', word: '极光桑拿！' },
    en: { title: '♨️ Aurora Steam Sauna!', sub: 'Ice & fire erupt into Northern Lights, leaving Magos in a bubble bath!', word: 'STEAM NOVA!' },
  },
  {
    pair: ['colossan', 'magos'],
    star: 'colossan',
    animType: 'aurora_steam_clash',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🌈',
    fxColor: '#48C2F8',
    zh: { title: '🌈 挪威峡湾冰火双绝！极光冰封！', sub: '全屏极光帷幕拉满！冰晶巨人凝结大冰柱压制赤炎火焰兽！', word: '峡湾极光！' },
    en: { title: '🌈 Nordic Fjord Aurora Clash!', sub: 'Full-page Northern Lights erupt as Colossan chills Magos solid!', word: 'FJORD NOVA!' },
  },
  {
    pair: ['snow_pea', 'colossan'],
    star: 'colossan',
    animType: 'snowball_avalanche',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '⛄',
    fxColor: '#8CE8FF',
    zh: { title: '⛄ 全纸暴风雪！维京雪人雪崩！', sub: '漫天大雪中滚出巨型维京雪人，冰晶大巨人雪崩压轴夺冠！', word: '雪人大雪崩！' },
    en: { title: '⛄ Viking Snowman Avalanche!', sub: 'Blizzard snow fills the A4 page as Colossan rolls a giant snowman win!', word: 'AVALANCHE!' },
  },
  {
    pair: ['snow_pea', 'gargantuar'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '🧊 冻住电线杆！超大号巨人冰棍！', sub: '暴风雪瞬间席卷画纸，大巨人高举电线杆被冻成晶莹大冰雕！', word: '巨人冰棍！' },
    en: { title: '🧊 Giant Frozen Popsicle!', sub: 'A full-page blizzard freezes Gargantuar mid-swing into an ice statue!', word: 'DEEP FREEZE!' },
  },
  {
    pair: ['snow_pea', 'conehead'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🍦',
    fxColor: '#64D8FF',
    zh: { title: '🍦 彩蛋！橙味路障冰淇淋！', sub: '寒冰豆把橙色路障冻成一只超大号香橙甜筒冰淇淋！', word: '路障甜筒！' },
    en: { title: '🍦 Orange Cone Ice Cream!', sub: 'Snow Pea freezes Conehead\'s traffic cone into a giant orange popsicle!', word: 'ICE CONE!' },
  },
  {
    pair: ['snow_pea', 'buckethead'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '🧊 冰桶大挑战！铁桶冻成冰帽子！', sub: '冰豆敲得铁桶结出冰花，整只铁桶连人冻进透明大方冰！', word: '冰桶挑战！' },
    en: { title: '🧊 Ice Bucket Challenge!', sub: 'Frosty peas crystallize the steel bucket into a sparkling ice cube!', word: 'ICE BUCKET!' },
  },

  // ==================== 🍒 CHERRY BOMB EXPLOSIVE EASTER EGGS ====================
  {
    pair: ['cherry_bomb', 'buckethead'],
    star: 'cherry_bomb',
    animType: 'cherry_supernova',
    worldFx: 'comic_boom',
    winner: 'star',
    loserGag: 'knocked',
    propEmoji: '🪣',
    fxColor: '#FF4F40',
    zh: { title: '💥 樱桃核爆！铁桶绕纸飞一圈！', sub: '全纸漫画冲击波！铁桶被炸飞冲出大气层，绕一圈哐当落回！', word: '铁桶上太空！' },
    en: { title: '💥 Orbital Bucket Blast-Off!', sub: 'Full-page comic shockwave rockets the steel bucket into orbit!', word: 'ORBIT BOOM!' },
  },
  {
    pair: ['cherry_bomb', 'gargantuar'],
    star: 'cherry_bomb',
    animType: 'cherry_supernova',
    worldFx: 'comic_boom',
    winner: 'star',
    loserGag: 'singed',
    propEmoji: '🪂',
    fxColor: '#FF3E30',
    zh: { title: '💣 樱桃核爆！小鬼撑降落伞逃跑！', sub: 'BOOOOM！震翻整张 A4，巨人变爆炸头，小鬼撑伞飘过画纸！', word: '小鬼跳伞啦！' },
    en: { title: '💣 Imp Parachute Ejection!', sub: 'MEGA BOOM! Gargantuar gets a smoky afro while Imp parachutes away!', word: 'MEGA BOOM!' },
  },
  {
    pair: ['cherry_bomb', 'magos'],
    star: 'cherry_bomb',
    animType: 'volcano_fireworks',
    worldFx: 'fireworks_sky',
    winner: 'other', // Fire demon absorbs explosion & reigns over the fireworks festival!
    loserGag: 'starstruck',
    propEmoji: '🎆',
    fxColor: '#FF7038',
    zh: { title: '🎆 全纸跨年烟花祭！火焰兽封王！', sub: '整张 A4 化作绚烂夜空烟花秀，红角火焰兽吞下烈焰高举皇冠！', word: '跨年烟花祭！' },
    en: { title: '🎆 Grand Paper Fireworks!', sub: 'The whole A4 turns into a night fireworks festival—Magos absorbs it to win!', word: 'FIREWORKS!' },
  },
  {
    pair: ['cherry_bomb', 'snow_pea'],
    star: 'cherry_bomb',
    animType: 'cherry_soda_ocean',
    worldFx: 'soda_bubbles',
    winner: 'star',
    loserGag: 'bubbled',
    propEmoji: '🫧',
    fxColor: '#FF7EA8',
    zh: { title: '🫧 全纸冰镇樱桃汽水海！泡泡封印！', sub: '爆炸被寒冰瞬间激出漫天粉蓝汽水大泡泡，把对手飘在半空！', word: '樱桃汽水海！' },
    en: { title: '🫧 Cherry Soda Bubble Ocean!', sub: 'Ice turns the blast into giant iridescent soda bubbles floating the rival!', word: 'SODA POP!' },
  },
  {
    pair: ['cherry_bomb', 'colossan'],
    star: 'colossan',
    animType: 'cherry_soda_ocean',
    worldFx: 'soda_bubbles',
    winner: 'star', // Ice Titan chills the soda into a Cherry Popsicle win!
    loserGag: 'frozen',
    propEmoji: '🍧',
    fxColor: '#7CD8FF',
    zh: { title: '🍧 彩蛋！巨型樱桃刨冰大获全胜！', sub: '冰晶巨人把樱桃爆炸冻成漫天粉蓝泡泡与超大号樱桃刨冰！', word: '樱桃刨冰！' },
    en: { title: '🍧 Giant Cherry Shaved-Ice!', sub: 'Colossan chills Cherry Bomb\'s fizz into a frosty cherry snow-cone win!', word: 'SNOW CONE!' },
  },
  {
    pair: ['cherry_bomb', 'grimlord'],
    star: 'grimlord',
    animType: 'portal_warp',
    worldFx: 'galaxy_portal',
    winner: 'star', // Grimlord teleports Cherry Bomb into a starry galaxy portal!
    loserGag: 'shrunk',
    propEmoji: '🌀',
    fxColor: '#7B8FFF',
    zh: { title: '🌀 星空传送门！把核爆传进外太空！', sub: '兜帽王挥杖打开银河虫洞，把樱桃大爆变成满天流星雨反杀！', word: '虫洞反杀！' },
    en: { title: '🌀 Galaxy Portal Deflect!', sub: 'Grimlord warps Cherry Bomb\'s explosion into deep space meteors!', word: 'PORTAL WIN!' },
  },
  {
    pair: ['cherry_bomb', 'disco_zombie'],
    star: 'cherry_bomb',
    animType: 'cherry_supernova',
    worldFx: 'disco_club',
    winner: 'star',
    loserGag: 'singed',
    propEmoji: '🪩',
    fxColor: '#FF58A6',
    zh: { title: '🪩 炸碎迪斯科灯球！爆炸头变烟花！', sub: '霓虹舞池正嗨，樱桃炸弹砰地把灯球炸成漫天彩片赢下舞台！', word: '灯球大爆！' },
    en: { title: '🪩 Disco Ball Super-Boom!', sub: 'Cherry Bomb shatters the mirror ball into rainbow disco confetti!', word: 'DISCO BOOM!' },
  },
  {
    pair: ['cherry_bomb', 'oslo'],
    star: 'oslo',
    animType: 'oslo_paper_awakening',
    worldFx: 'aurora_rainbow',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '🌀',
    fxColor: '#D63B3B',
    zh: { title: '🌈 红星风车吸爆樱桃！彩虹龙卷风！', sub: 'OSLO 脚下红星高速旋转，把樱桃核爆卷成满纸七彩丝带雨！', word: '风车龙卷！' },
    en: { title: '🌈 Red Pinwheel Rainbow Vortex!', sub: 'OSLO\'s red star spins the cherry blast into a full-page rainbow tornado!', word: 'PINWHEEL!' },
  },

  // ==================== 🪩 DISCO ZOMBIE DANCE-FLOOR EASTER EGGS ====================
  {
    pair: ['disco_zombie', 'noctissa'],
    star: 'disco_zombie',
    animType: 'disco_takeover',
    worldFx: 'disco_club',
    winner: 'star',
    loserGag: 'starstruck',
    propEmoji: '🪩',
    fxColor: '#D56BFF',
    zh: { title: '🪩 全纸午夜迪斯科！舞王称霸舞池！', sub: '整张画纸变身霓虹舞厅，OSLO 也跟着摇摆，蝙蝠仙跳晕认输！', word: '午夜舞王！' },
    en: { title: '🪩 Midnight Neon Disco Club!', sub: 'The whole A4 becomes a disco dance floor—Disco Zombie out-grooves Noctissa!', word: 'DISCO KING!' },
  },
  {
    pair: ['disco_zombie', 'cerek'],
    star: 'cerek',
    animType: 'disco_takeover',
    worldFx: 'disco_club',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '🥁',
    fxColor: '#69D842',
    zh: { title: '🥁 绿怪木棒鼓王！震翻迪斯科！', sub: '大绿怪敲起超快非洲木鼓，舞王僵尸跳太快转成陀螺认输！', word: '鼓王夺冠！' },
    en: { title: '🥁 Ogre Bongo Turbo Beat!', sub: 'Cerek drums so fast Disco Zombie spins into a dizzy tornado!', word: 'BONGO WIN!' },
  },
  {
    pair: ['disco_zombie', 'gargantuar'],
    star: 'disco_zombie',
    animType: 'disco_takeover',
    worldFx: 'disco_club',
    winner: 'star',
    loserGag: 'starstruck',
    propEmoji: '🕺',
    fxColor: '#E070FF',
    zh: { title: '🕺 彩蛋！大巨人被催眠跳霹雳舞！', sub: '舞王放起魔性迪斯科，大巨人扔下电线杆跟着跳起太空步！', word: '巨人太空步！' },
    en: { title: '🕺 Gargantuar Moonwalk!', sub: 'Disco Zombie hypnotizes the giant into dropping his pole to moonwalk!', word: 'MOONWALK!' },
  },

  // ==================== 🪵 GIANT & HEAVYWEIGHT EASTER EGGS ====================
  {
    pair: ['gargantuar', 'cerek'],
    star: 'cerek',
    animType: 'imp_launch',
    worldFx: 'seismic_quake',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '⚾',
    fxColor: '#58C446',
    zh: { title: '⚾ 电线杆碰大木棒！全垒打反杀！', sub: '双巨人震裂画纸！巨人扔出小鬼，反被大绿怪一棒打出本垒打！', word: '超级本垒打！' },
    en: { title: '⚾ Grand Slam Club Home-Run!', sub: 'Gargantuar throws his Imp—Cerek swings his club for a cosmic home run!', word: 'HOME RUN!' },
  },
  {
    pair: ['gargantuar', 'colossan'],
    star: 'colossan',
    animType: 'snowball_avalanche',
    worldFx: 'blizzard_snow',
    winner: 'star',
    loserGag: 'frozen',
    propEmoji: '🏔️',
    fxColor: '#48C2F8',
    zh: { title: '🏔️ 冰山巨兽摔跤！峡湾冰封巨人！', sub: '两位巨无霸撼动整张 A4，冰晶大巨人召唤暴雪冻住巨人僵尸！', word: '冰山封王！' },
    en: { title: '🏔️ Kaiju Blizzard Clash!', sub: 'Two titans shake the A4 paper until Colossan freezes Gargantuar solid!', word: 'ICE TITAN!' },
  },
  {
    pair: ['gargantuar', 'grimlord'],
    star: 'grimlord',
    animType: 'portal_warp',
    worldFx: 'galaxy_portal',
    winner: 'star',
    loserGag: 'shrunk',
    propEmoji: '🌀',
    fxColor: '#7B8FFF',
    zh: { title: '🌀 彩蛋！巨人被星杖变成迷你小豆丁！', sub: '兜帽王展开银河法阵，把威风的大巨人直接缩小成迷你尺寸！', word: '迷你缩小术！' },
    en: { title: '🌀 Mini-Giant Shrink Ray!', sub: 'Grimlord opens a galaxy portal and shrinks Gargantuar to tiny size!', word: 'SHRUNK!' },
  },
  {
    pair: ['gargantuar', 'oslo'],
    star: 'oslo',
    animType: 'oslo_paper_awakening',
    worldFx: 'seismic_quake',
    winner: 'star',
    loserGag: 'knocked',
    propEmoji: '🛡️',
    fxColor: '#1B7FC4',
    zh: { title: '🛡️ 黑格网超级弹反！电线杆弹飞！', sub: 'OSLO 架起画纸左边的黑格弹反网，BOING 一声震飞大巨人！', word: 'MEGA BOING!' },
    en: { title: '🛡️ Checkered Net Mega-BOING!', sub: 'OSLO raises the checkered paper net and bounces the giant slam back!', word: 'MEGA BOING!' },
  },

  // ==================== 🔔 STEEL / PAINT / PORTAL / INK EASTER EGGS ====================
  {
    pair: ['armored_knight', 'buckethead'],
    star: 'armored_knight',
    animType: 'symphony_clang',
    worldFx: 'symphony_waves',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '🔔',
    fxColor: '#9BD3FF',
    zh: { title: '🎼 铁甲撞铁桶！全纸编钟交响曲！', sub: '五线谱横跨整张 A4！叮当奏完欢乐颂，铁骑士掀飞铁桶获胜！', word: '编钟交响！' },
    en: { title: '🎼 Tin-Can Bell Symphony!', sub: 'Musical staves sweep the page as Knight plays a victorious bell solo!', word: 'SYMPHONY!' },
  },
  {
    pair: ['buckethead', 'conehead'],
    star: 'buckethead',
    animType: 'paint_splash_duel',
    worldFx: 'paint_splatter',
    winner: 'star',
    loserGag: 'inked',
    propEmoji: '🎨',
    fxColor: '#E54848',
    zh: { title: '🎨 彩蛋！铁桶僵尸彩色油漆大泼墨！', sub: '铁桶甩出满纸红蓝黄彩漆，把路障染成彩虹派对帽完胜！', word: '油漆大泼墨！' },
    en: { title: '🎨 Buckethead Paint Splash!', sub: 'Buckethead splashes rainbow paint all over Conehead\'s orange cone!', word: 'PAINT WIN!' },
  },
  {
    pair: ['conehead', 'magos'],
    star: 'magos',
    animType: 'fire_meteor_storm',
    worldFx: 'fireworks_sky',
    winner: 'star',
    loserGag: 'singed',
    propEmoji: '🍿',
    fxColor: '#FF6B2B',
    zh: { title: '🍿 彩蛋！烤路障爆出漫天爆米花！', sub: '红角火焰兽吐出烈焰流星，居然把路障烤爆成香喷喷爆米花！', word: '爆米花雨！' },
    en: { title: '🍿 Toasty Cone Popcorn!', sub: 'Magos\'s fireballs pop Conehead\'s orange cone into flying popcorn!', word: 'POPCORN!' },
  },
  {
    pair: ['grimlord', 'noctissa'],
    star: 'noctissa',
    animType: 'solar_eclipse',
    worldFx: 'eclipse_night',
    winner: 'star',
    loserGag: 'starstruck',
    propEmoji: '🦇',
    fxColor: '#C982FF',
    zh: { title: '🌙 满月星空终极夜曲！蝙蝠仙险胜！', sub: '金月与星杖在星空下交织奇幻光幕，月光蝠群绕穿传送门夺冠！', word: '月影绝杀！' },
    en: { title: '🌙 Moonlit Galaxy Waltz!', sub: 'Golden moonbeams & bat swarms slip right past Grimlord\'s portal!', word: 'MOON WIN!' },
  },
  {
    pair: ['oslo', 'ink_crown'],
    star: 'ink_crown',
    animType: 'oslo_paper_awakening',
    worldFx: 'aurora_rainbow',
    winner: 'star', // Heartwarming lore Easter egg: OSLO crowns Little Ink-Blot King of the A4 Paper!
    loserGag: 'starstruck',
    propEmoji: '👑',
    fxColor: '#FFD166',
    zh: { title: '👑 终极隐藏彩蛋！小墨团登基画纸之王！', sub: '整张 A4 画纸全面苏醒放飞蝴蝶与极光，OSLO 把金皇冠让给小墨团！', word: '墨团登基！' },
    en: { title: '👑 Secret Lore! Ink-Blot Crowned King!', sub: 'The entire A4 drawing awakens in aurora as OSLO crowns Little Ink-Blot!', word: 'INK KING!' },
  },
  {
    pair: ['ink_crown', 'cherry_bomb'],
    star: 'ink_crown',
    animType: 'ink_carnival',
    worldFx: 'paint_splatter',
    winner: 'star',
    loserGag: 'inked',
    propEmoji: '🖤',
    fxColor: '#1F1D24',
    zh: { title: '🖤 彩蛋！小墨团墨水泼灭樱桃引线！', sub: '调皮小墨团分裂墨水小分身扑灭引线，把樱桃画成大花脸获胜！', word: '墨水熄火！' },
    en: { title: '🖤 Ink-Blot Douses the Fuse!', sub: 'Cheeky ink-splats put out Cherry Bomb\'s fuse and paint silly mustaches!', word: 'INK PRANK!' },
  },
  {
    pair: ['conehead', 'armored_knight'],
    star: 'conehead',
    animType: 'paint_splash_duel',
    worldFx: 'comic_boom',
    winner: 'star',
    loserGag: 'knocked',
    propEmoji: '🚧',
    fxColor: '#FF8C24',
    zh: { title: '🚧 搞笑反转！路障帽扣住铁甲头盔！', sub: '呆萌路障僵尸一摔跤，橙色路障正好扣在骑士眼睛上爆冷夺冠！', word: '路障盲盒！' },
    en: { title: '🚧 Surprise Upset! Cone Helmet Trap!', sub: 'Conehead trips and his road cone lands right over Knight\'s visor!', word: 'CONE TRAP!' },
  },
  {
    pair: ['conehead', 'noctissa'],
    star: 'noctissa',
    animType: 'mirror_reflect',
    worldFx: 'eclipse_night',
    winner: 'other',
    loserGag: 'starstruck',
    propEmoji: '🚧',
    fxColor: '#FFE066',
    zh: { title: '🚧 彩蛋！路障反光条晃晕蝙蝠仙！', sub: '月光照在路障白色反光条上爆出超强闪光，路障僵尸爆冷胜出！', word: '反光闪瞎！' },
    en: { title: '🚧 Reflective Cone Flash!', sub: 'Moonlight hits the cone\'s safety stripe and dazzles Noctissa for an upset!', word: 'CONE FLASH!' },
  },
  {
    pair: ['conehead', 'disco_zombie'],
    star: 'conehead',
    animType: 'disco_takeover',
    worldFx: 'disco_club',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '🚧',
    fxColor: '#FF8C24',
    zh: { title: '🚧 交警迪斯科！路障指挥全场！', sub: '路障僵尸把交通锥当大喇叭跳起交警舞，意外抢走舞王桂冠！', word: '交警舞王！' },
    en: { title: '🚧 Traffic-Cop Disco Upset!', sub: 'Conehead uses his cone as a megaphone and steals the disco crown!', word: 'CONE GROOVE!' },
  },
  {
    pair: ['peashooter', 'noctissa'],
    star: 'peashooter',
    animType: 'pea_barrage',
    worldFx: 'eclipse_night',
    winner: 'star',
    loserGag: 'dizzy',
    propEmoji: '🌙',
    fxColor: '#69D842',
    zh: { title: '🌙 高空穿月豌豆！夜空神枪手！', sub: '夜空星空下绿豌豆划出超高弯月弧线，精准击落金月赢得胜利！', word: '穿月一击！' },
    en: { title: '🌙 Moonlit Sky-Arc Sniper!', sub: 'Peashooter curves a sky-high green pea right across the starry night!', word: 'MOON SHOT!' },
  },
];

// Fast symmetric lookup table
const SIGNATURE_MAP = new Map();
for (const c of SIGNATURE_COMBOS) {
  const key = [...c.pair].sort().join('+');
  SIGNATURE_MAP.set(key, c);
}

/**
 * Resolve ANY ordered pair (leftId VS rightId) into a rich, ZERO-TIE, character-accurate battle config!
 */
export function getMatchupConfig(leftId, rightId, lang = 'zh') {
  const zh = lang === 'zh';
  const a = FIGHTER_META[leftId] || FIGHTER_META.oslo;
  const b = FIGHTER_META[rightId] || FIGHTER_META.peashooter;
  const key = [leftId, rightId].sort().join('+');

  // 1. Hand-crafted Signature Easter Eggs!
  const sig = SIGNATURE_MAP.get(key);
  if (sig) {
    const primarySide = leftId === sig.star ? 'left' : 'right';
    const otherSide = primarySide === 'left' ? 'right' : 'left';
    const winner = sig.winner === 'star' ? primarySide : otherSide;
    const txt = zh ? sig.zh : sig.en;
    return {
      comboId: key,
      leftId,
      rightId,
      title: txt.title,
      subtitle: txt.sub,
      comicWord: txt.word,
      animType: sig.animType,
      worldFx: sig.worldFx,
      primarySide,
      winner,
      loserGag: sig.loserGag || 'dizzy',
      propEmoji: sig.propEmoji,
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: sig.fxColor,
      duration: 4.1,
      isSignature: true,
    };
  }

  // 2. Character-Accurate Archetype Fallbacks — STRICTLY ZERO TIES & AUTHENTIC WEAPONS!
  const has = (id) => leftId === id || rightId === id;
  const sideOf = (id) => (leftId === id ? 'left' : 'right');
  const otherOf = (side) => (side === 'left' ? 'right' : 'left');
  const hasArch = (arch) => a.archetype === arch || b.archetype === arch;
  const sideOfArch = (arch) => (a.archetype === arch ? 'left' : 'right');

  // Deterministic power tiebreaker (never draws!)
  const powerWinner = a.power >= b.power ? 'left' : 'right';

  if (has('cherry_bomb')) {
    const pSide = sideOf('cherry_bomb');
    return {
      comboId: `cherry_${key}`,
      leftId, rightId,
      title: zh ? '🍒 全纸樱桃大核爆！' : '🍒 Full-Page Cherry Boom!',
      subtitle: zh ? '双子樱桃蓄力鼓爆，漫画冲击波直接定胜负！' : 'Twin cherries inflate and unleash a full-page comic shockwave!',
      comicWord: 'BOOOOM!',
      animType: 'cherry_supernova',
      worldFx: 'comic_boom',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'singed',
      propEmoji: '💥',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FF4F40',
      duration: 4.0,
    };
  }

  if (has('disco_zombie')) {
    const pSide = sideOf('disco_zombie');
    const winSide = (pSide === 'left' ? b.power : a.power) > 84 ? otherOf(pSide) : pSide;
    return {
      comboId: `disco_${key}`,
      leftId, rightId,
      title: zh ? '🪩 全纸霓虹迪斯科舞会！' : '🪩 Full-Page Neon Disco!',
      subtitle: winSide === pSide
        ? (zh ? '旋转灯球闪耀整张画纸，舞王把对手跳晕夺冠！' : 'Disco ball lights the A4 sheet—Disco Zombie out-dances the rival!')
        : (zh ? '舞池狂欢后对手放大招逆转，摘走霓虹皇冠！' : 'After a neon dance-off, the rival steals the disco crown!'),
      comicWord: 'DISCO!!',
      animType: 'disco_takeover',
      worldFx: 'disco_club',
      primarySide: pSide,
      winner: winSide,
      loserGag: 'starstruck',
      propEmoji: '🪩',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#D56BFF',
      duration: 4.1,
    };
  }

  if (has('sunflower')) {
    // Sunflower ALWAYS uses radiant golden sunshine & flowers — NEVER peas!
    const pSide = sideOf('sunflower');
    const rival = pSide === 'left' ? b : a;
    const winSide = rival.power > 82 ? otherOf(pSide) : pSide;
    return {
      comboId: `sun_${key}`,
      leftId, rightId,
      title: zh ? '🌻 黄金太阳花海奇迹！' : '🌻 Golden Sunflower Miracle!',
      subtitle: winSide === pSide
        ? (zh ? '满纸洒下金色阳光与盛开鲜花，给对手戴上花环获胜！' : 'Radiant sunbeams sprout flowers across the A4 sheet for the win!')
        : (zh ? '暖阳照耀整张画纸，但对手顶着金光绝地反超！' : 'Golden sunbeams bloom everywhere, yet the rival edges out the win!'),
      comicWord: 'SUNSHINE!',
      animType: 'sun_garden_bloom',
      worldFx: 'sun_garden',
      primarySide: pSide,
      winner: winSide,
      loserGag: winSide === pSide ? 'flower_hat' : 'starstruck',
      propEmoji: '☀️',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FFD43B',
      duration: 4.0,
    };
  }

  if (has('oslo')) {
    const pSide = sideOf('oslo');
    return {
      comboId: `oslo_${key}`,
      leftId, rightId,
      title: zh ? '✨ OSLO 四格画纸苏醒！' : '✨ OSLO Paper Awakening!',
      subtitle: zh ? '1-2-3-4 红星风车旋转出漫天彩虹极光，小队长稳赢！' : 'OSLO\'s red 8-ray pinwheel awakens the whole A4 sheet in aurora!',
      comicWord: 'STARBURST!',
      animType: 'oslo_paper_awakening',
      worldFx: 'aurora_rainbow',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'starstruck',
      propEmoji: '⭐',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#F0B429',
      duration: 4.0,
    };
  }

  if (has('ink_crown')) {
    const pSide = sideOf('ink_crown');
    const rival = pSide === 'left' ? b : a;
    const winSide = rival.power >= 84 ? otherOf(pSide) : pSide;
    return {
      comboId: `ink_${key}`,
      leftId, rightId,
      title: zh ? '👑 皇冠小墨团全纸涂鸦反击！' : '👑 Ink-Blot Scribble Carnival!',
      subtitle: winSide === pSide
        ? (zh ? '墨团分身四处泼墨弹飞皇冠，调皮智取胜利！' : 'Ink-Blot clones splash playful paint & steal the crown!')
        : (zh ? '小墨团捣蛋一阵后被对手华丽大招反制！' : 'Ink-Blot splashes playfully, then the rival clinches the win!'),
      comicWord: 'SPLASH!',
      animType: 'ink_carnival',
      worldFx: 'paint_splatter',
      primarySide: pSide,
      winner: winSide,
      loserGag: winSide === pSide ? 'inked' : 'dizzy',
      propEmoji: '👑',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FFD166',
      duration: 3.9,
    };
  }

  if (has('grimlord')) {
    const pSide = sideOf('grimlord');
    return {
      comboId: `portal_${key}`,
      leftId, rightId,
      title: zh ? '🌀 银河星杖传送门奇袭！' : '🌀 Galaxy Portal Ambush!',
      subtitle: zh ? '满纸星辰旋转，星杖开启虫洞天降流星直接缩小对手！' : 'Cosmic portals open overhead, raining stars and shrinking the rival!',
      comicWord: 'PORTAL!!',
      animType: 'portal_warp',
      worldFx: 'galaxy_portal',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'shrunk',
      propEmoji: '🌀',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#7B8FFF',
      duration: 4.0,
    };
  }

  if (hasArch('ice') && hasArch('fire')) {
    const iceSide = sideOfArch('ice');
    return {
      comboId: `steam_${key}`,
      leftId, rightId,
      title: zh ? '♨️ 冰火双旋极光风暴！' : '♨️ Frost & Flame Aurora Storm!',
      subtitle: zh ? '冰霜与烈焰螺旋撞出全纸彩虹极光，极寒冰柱压轴取胜！' : 'Frost & flame spiral into full-page aurora—ice chills out the win!',
      comicWord: 'AURORA!!',
      animType: 'aurora_steam_clash',
      worldFx: 'aurora_rainbow',
      primarySide: iceSide,
      winner: iceSide,
      loserGag: 'frozen',
      propEmoji: '🌈',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#7CE8FF',
      duration: 4.0,
    };
  }

  if (hasArch('ice')) {
    const pSide = sideOfArch('ice');
    return {
      comboId: `ice_${key}`,
      leftId, rightId,
      title: zh ? '❄️ 全纸暴风雪极寒冰封！' : '❄️ Full-Page Blizzard Freeze!',
      subtitle: zh ? '大雪飘满 A4 画纸，对手被稳稳封进晶莹冰块里！' : 'Swirling snow fills the A4 page and freezes the rival solid!',
      comicWord: 'FREEZE!',
      animType: 'frost_freeze',
      worldFx: 'blizzard_snow',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'frozen',
      propEmoji: '🧊',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#64D8FF',
      duration: 4.0,
    };
  }

  if (has('gargantuar')) {
    const pSide = sideOf('gargantuar');
    return {
      comboId: `garg_${key}`,
      leftId, rightId,
      title: zh ? '🪵 巨人电线杆 + 小鬼高空奇袭！' : '🪵 Giant Slam & Flying Imp!',
      subtitle: zh ? '电线杆震出满纸裂纹，背上小鬼高空俯冲一举拿下！' : 'Utility pole cracks the paper while the tiny Imp dives from above!',
      comicWord: 'WHAM!!',
      animType: 'imp_launch',
      worldFx: 'seismic_quake',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'dizzy',
      propEmoji: '😈',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#D96E3B',
      duration: 4.0,
    };
  }

  if (has('magos')) {
    const pSide = sideOf('magos');
    return {
      comboId: `fire_${key}`,
      leftId, rightId,
      title: zh ? '☄️ 炙热火焰流星天降！' : '☄️ Crimson Fire Meteor Shower!',
      subtitle: zh ? '红角火焰兽召唤高空火球流星雨，燃爆全场夺冠！' : 'Magos summons arcing fire meteors from the sky to claim victory!',
      comicWord: 'METEOR!!',
      animType: 'fire_meteor_storm',
      worldFx: 'fireworks_sky',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'singed',
      propEmoji: '🔥',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FF5722',
      duration: 4.0,
    };
  }

  if (has('peashooter')) {
    const pSide = sideOf('peashooter');
    const rival = pSide === 'left' ? b : a;
    const winSide = rival.power > a.power && pSide === 'left' ? 'right' : (rival.power > b.power && pSide === 'right' ? 'left' : pSide);
    return {
      comboId: `pea_${key}`,
      leftId, rightId,
      title: zh ? '🌱 高抛弹跳豌豆机关枪！' : '🌱 Arcing Pea-Cannon Barrage!',
      subtitle: winSide === pSide
        ? (zh ? '漫天弧线绿豌豆连射，最后一发巨型豌豆漂亮击倒！' : 'High-arcing green peas finish with a giant Mega-Pea knockout!')
        : (zh ? '连射豌豆激烈交锋，对手硬扛过后强力反击胜出！' : 'Peas fly fast, yet the tough rival rallies back to win!'),
      comicWord: 'MEGA PEA!',
      animType: 'pea_barrage',
      worldFx: 'comic_boom',
      primarySide: pSide,
      winner: winSide,
      loserGag: 'knocked',
      propEmoji: '🌱',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#69D842',
      duration: 3.9,
    };
  }

  if (has('buckethead')) {
    const pSide = sideOf('buckethead');
    const winSide = powerWinner;
    return {
      comboId: `bkt_${key}`,
      leftId, rightId,
      title: zh ? '🪣 铁桶油漆叮当大乱斗！' : '🪣 Clanging Bucket Paint Clash!',
      subtitle: zh ? '铁桶叮当弹反再甩满纸彩漆，激烈对决分出胜负！' : 'Clanging steel & colorful paint splatters decide the champion!',
      comicWord: 'SPLASH!!',
      animType: 'paint_splash_duel',
      worldFx: 'paint_splatter',
      primarySide: pSide,
      winner: winSide,
      loserGag: winSide === pSide ? 'inked' : 'dizzy',
      propEmoji: '🎨',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#8CA4C2',
      duration: 3.9,
    };
  }

  if (has('cerek')) {
    const pSide = sideOf('cerek');
    return {
      comboId: `club_${key}`,
      leftId, rightId,
      title: zh ? '🪵 苔藓巨棒震天全垒打！' : '🪵 Mossy Club Quake Slam!',
      subtitle: zh ? '大绿怪蓄力挥棒震出满纸圆波，一记漂亮全垒打胜出！' : 'Cerek swings his mossy club for a paper-shaking knockout!',
      comicWord: 'BONK!!',
      animType: 'giant_bonk',
      worldFx: 'seismic_quake',
      primarySide: pSide,
      winner: pSide,
      loserGag: 'dizzy',
      propEmoji: '🪵',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#58C446',
      duration: 3.9,
    };
  }

  // Character-accurate elemental duel (each side fires THEIR OWN weaponEmoji & color!)
  return {
    comboId: `duel_${key}`,
    leftId, rightId,
    title: zh
      ? `⚡ ${a.zhName} VS ${b.zhName}！`
      : `⚡ ${a.enName} VS ${b.enName}!`,
    subtitle: zh
      ? `${(powerWinner === 'left' ? a : b).zhName} 祭出专属秘技打破僵局，摘下胜利皇冠！`
      : `${(powerWinner === 'left' ? a : b).enName} unleashes a signature finisher to win the crown!`,
    comicWord: 'FINISH!!',
    animType: 'character_duel',
    worldFx: has('noctissa') ? 'eclipse_night' : 'symphony_waves',
    primarySide: powerWinner,
    winner: powerWinner,
    loserGag: 'dizzy',
    propEmoji: (powerWinner === 'left' ? a : b).weaponEmoji || '⭐',
    primaryColor: a.color,
    secondaryColor: b.color,
    fxColor: (powerWinner === 'left' ? a : b).weaponColor,
    duration: 4.0,
  };
}

/**
 * Picks an exciting, fresh Easter egg pairing for the "🎲 随机" quick-battle button!
 */
export function pickRandomMatchup(lastComboId = '') {
  const showcasePairs = SIGNATURE_COMBOS.map((c) => c.pair);
  const candidates = showcasePairs.filter((p) => [...p].sort().join('+') !== lastComboId);
  const pool = candidates.length > 0 ? candidates : showcasePairs;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  return Math.random() < 0.5 ? [pick[0], pick[1]] : [pick[1], pick[0]];
}
