/**
 * Plants vs. Zombies Character Roster & Interactive VS Matchup Combo Engine
 * Every pairing of the 16 characters (8 PvZ + 6 Monster Stickers + OSLO + Ink-Blot)
 * resolves symmetrically into a bespoke, joyful audiovisual battle choreography!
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

export const FIGHTER_META = {
  armored_knight: { id: 'armored_knight', faction: 'monster', archetype: 'shield', color: '#6E5BB8', accent: '#C6D4F2', zhName: '铁甲小骷髅', enName: 'Armored Knight' },
  magos:          { id: 'magos',          faction: 'monster', archetype: 'fire',   color: '#E5482B', accent: '#FFE082', zhName: '红角火焰兽', enName: 'Magos' },
  cerek:          { id: 'cerek',          faction: 'monster', archetype: 'giant',  color: '#48A842', accent: '#B8F08A', zhName: '木棒大绿怪', enName: 'Cerek' },
  colossan:       { id: 'colossan',       faction: 'monster', archetype: 'ice',    color: '#2998DE', accent: '#C2F3FF', zhName: '冰晶大巨人', enName: 'Colossan' },
  noctissa:       { id: 'noctissa',       faction: 'monster', archetype: 'moon',   color: '#9B4BD6', accent: '#FFF29C', zhName: '月夜蝙蝠仙', enName: 'Noctissa' },
  grimlord:       { id: 'grimlord',       faction: 'monster', archetype: 'magic',  color: '#3B4C8A', accent: '#B8D4FF', zhName: '星杖兜帽王', enName: 'Grimlord' },
  peashooter:     { id: 'peashooter',     faction: 'plant',   archetype: 'pea',    color: '#55BF3D', accent: '#B5FF7A', zhName: '豌豆射手',   enName: 'Peashooter' },
  sunflower:      { id: 'sunflower',      faction: 'plant',   archetype: 'sun',    color: '#F4B400', accent: '#FFF28A', zhName: '向日葵',     enName: 'Sunflower' },
  snow_pea:       { id: 'snow_pea',       faction: 'plant',   archetype: 'ice',    color: '#38B6F0', accent: '#C4F3FF', zhName: '寒冰射手',   enName: 'Snow Pea' },
  cherry_bomb:    { id: 'cherry_bomb',    faction: 'plant',   archetype: 'bomb',   color: '#E02432', accent: '#FFE066', zhName: '樱桃炸弹',   enName: 'Cherry Bomb' },
  conehead:       { id: 'conehead',       faction: 'zombie',  archetype: 'zombie', color: '#FF8C24', accent: '#FFD39E', zhName: '路障僵尸',   enName: 'Conehead' },
  buckethead:     { id: 'buckethead',     faction: 'zombie',  archetype: 'shield', color: '#6E8BA8', accent: '#DCE6F2', zhName: '铁桶僵尸',   enName: 'Buckethead' },
  disco_zombie:   { id: 'disco_zombie',   faction: 'zombie',  archetype: 'disco',  color: '#A548E8', accent: '#FF9EEB', zhName: '舞王僵尸',   enName: 'Disco Zombie' },
  gargantuar:     { id: 'gargantuar',     faction: 'zombie',  archetype: 'giant',  color: '#C7582E', accent: '#FFD199', zhName: '巨人僵尸',   enName: 'Gargantuar' },
  oslo:           { id: 'oslo',           faction: 'hero',    archetype: 'oslo',   color: '#E86F8C', accent: '#FFE066', zhName: 'OSLO 小队长', enName: 'OSLO' },
  ink_crown:      { id: 'ink_crown',      faction: 'hero',    archetype: 'ink',    color: '#1F1D24', accent: '#FFD166', zhName: '皇冠小墨团', enName: 'Ink Crown' },
};

export const ALL_STICKER_IDS = Object.keys(FIGHTER_META);

/**
 * 26 Hand-Crafted Iconic Signature Combos!
 * `star` identifies the lead character so animations always orient accurately left↔right.
 */
const SIGNATURE_COMBOS = [
  {
    pair: ['peashooter', 'conehead'],
    star: 'peashooter',
    animType: 'pea_barrage',
    winner: 'star',
    propEmoji: '🚧',
    fxColor: '#69D842',
    zh: { title: '🌱 经典草坪守卫战！', sub: '豌豆连射，把路障打飞上天！', word: '路障飞啦！' },
    en: { title: '🌱 Classic Lawn Defense!', sub: 'Rapid peas send the road cone flying!', word: 'CONE POP!' },
  },
  {
    pair: ['peashooter', 'buckethead'],
    star: 'peashooter',
    animType: 'pea_barrage',
    winner: 'star',
    propEmoji: '🪣',
    fxColor: '#69D842',
    zh: { title: '🪣 豌豆打铁桶！叮当响！', sub: '连环弹跳后一发超级大豌豆掀翻铁桶！', word: '当当飞桶！' },
    en: { title: '🪣 Peas vs. Metal Bucket!', sub: 'Clang-clang until a Mega-Pea pops the bucket!', word: 'CLANG POP!' },
  },
  {
    pair: ['peashooter', 'magos'],
    star: 'peashooter',
    animType: 'torchwood_combo',
    winner: 'both',
    propEmoji: '🔥',
    fxColor: '#FF6B2B',
    zh: { title: '🔥 火炬树桩！烈焰豌豆！', sub: '红角烈焰点燃绿豌豆，升级为爆裂火球雨！', word: '火焰豌豆！' },
    en: { title: '🔥 Torchwood Fire-Peas!', sub: 'Magos ignites the peas into blazing fire-peas!', word: 'FIRE PEAS!' },
  },
  {
    pair: ['peashooter', 'armored_knight'],
    star: 'peashooter',
    animType: 'shield_bounce',
    winner: 'both',
    propEmoji: '🏓',
    fxColor: '#7CD0FF',
    zh: { title: '🏓 豌豆护盾乒乓球！', sub: '绿豌豆在铁盾上来回弹射，打成超速乒乓赛！', word: 'PING PONG!' },
    en: { title: '🏓 Pea-Shield Ping-Pong!', sub: 'Peas ricochet nonstop off the Knight\'s shield!', word: 'BOING!' },
  },
  {
    pair: ['peashooter', 'snow_pea'],
    star: 'peashooter',
    animType: 'twin_pea_combo',
    winner: 'both',
    propEmoji: '❄️',
    fxColor: '#52E0B8',
    zh: { title: '💚💙 冰绿双豆联手齐射！', sub: '普通豌豆 + 寒冰豌豆交织成极光双旋风！', word: '双豆齐发！' },
    en: { title: '💚💙 Twin Pea Aurora!', sub: 'Green & Frost peas weave an aurora spiral!', word: 'TWIN PEW!' },
  },
  {
    pair: ['peashooter', 'gargantuar'],
    star: 'peashooter',
    animType: 'pea_barrage',
    winner: 'both',
    propEmoji: '⚡',
    fxColor: '#7AE848',
    zh: { title: '⚡ 小豌豆智斗大巨人！', sub: '机枪豌豆雨遇上电线杆大锤，火花四溅！', word: 'PEW BOOM!' },
    en: { title: '⚡ Peashooter vs. Giant!', sub: 'Rapid-fire peas meet the mighty utility pole!', word: 'PEW SLAM!' },
  },
  {
    pair: ['snow_pea', 'magos'],
    star: 'snow_pea',
    animType: 'steam_clash',
    winner: 'both',
    propEmoji: '☁️',
    fxColor: '#9AE6FF',
    zh: { title: '♨️ 冰火蒸桑拿！极光云！', sub: '寒冰豆撞上赤炎波，爆出一大团彩虹蒸汽云！', word: '极光桑拿！' },
    en: { title: '♨️ Ice & Fire Steam Sauna!', sub: 'Frost meets flame for a giant pastel steam cloud!', word: 'STEAM POP!' },
  },
  {
    pair: ['snow_pea', 'colossan'],
    star: 'snow_pea',
    animType: 'snowball_party',
    winner: 'both',
    propEmoji: '⛄',
    fxColor: '#8CE8FF',
    zh: { title: '⛄ 奥斯陆极地打雪仗！', sub: '冰系好朋友滚雪球，滚出了一只笑眯眯雪人！', word: '打雪仗啦！' },
    en: { title: '⛄ Oslo Snowball Party!', sub: 'Frost buddies accidentally build a happy snowman!', word: 'SNOWMAN!' },
  },
  {
    pair: ['snow_pea', 'gargantuar'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    winner: 'star',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '🧊 超大号巨人冰棍！', sub: '寒冰豆连射，把挥棒的大巨人冻成闪亮冰雕！', word: '冻住啦！' },
    en: { title: '🧊 Giant Frozen Popsicle!', sub: 'Frost peas freeze the giant solid mid-swing!', word: 'FREEZE!' },
  },
  {
    pair: ['snow_pea', 'conehead'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    winner: 'star',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '❄️ 冰冻慢动作僵尸！', sub: '路障都结霜啦，变成亮晶晶的雪花冰块！', word: '冰封减速！' },
    en: { title: '❄️ Chilly Slow-Mo Zombie!', sub: 'Even the orange cone turns into a frosted popsicle!', word: 'CHILL!' },
  },
  {
    pair: ['snow_pea', 'buckethead'],
    star: 'snow_pea',
    animType: 'frost_freeze',
    winner: 'star',
    propEmoji: '🧊',
    fxColor: '#64D8FF',
    zh: { title: '❄️ 冰镇铁桶大冰块！', sub: '冰豆敲得铁桶结满冰霜，瞬间冰冻！', word: '冰桶挑战！' },
    en: { title: '❄️ Ice Bucket Challenge!', sub: 'Frosty peas turn the metal bucket into an ice cube!', word: 'ICE BUCKET!' },
  },
  {
    pair: ['cherry_bomb', 'buckethead'],
    star: 'cherry_bomb',
    animType: 'cherry_nuke',
    winner: 'star',
    propEmoji: '🪣',
    fxColor: '#FF4F40',
    zh: { title: '💥 樱桃核爆！铁桶上天！', sub: 'BOOOOM！铁桶被直接炸飞旋转冲向太空！', word: 'BOOOOM!' },
    en: { title: '💥 Bucket Blast-Off!', sub: 'BOOOOM! The metal bucket rockets into orbit!', word: 'BOOOOM!' },
  },
  {
    pair: ['cherry_bomb', 'magos'],
    star: 'cherry_bomb',
    animType: 'volcano_fireworks',
    winner: 'both',
    propEmoji: '🎆',
    fxColor: '#FF7038',
    zh: { title: '🎆 双倍火山超级大烟花！', sub: '樱桃炸弹 + 烈焰魔兽 = 满纸绚烂烟花祭！', word: '超级烟花！' },
    en: { title: '🎆 Twin Volcano Fireworks!', sub: 'Cherry Bomb + Magos ignite a paper fireworks show!', word: 'KABOOM!!' },
  },
  {
    pair: ['cherry_bomb', 'colossan'],
    star: 'cherry_bomb',
    animType: 'cherry_soda',
    winner: 'both',
    propEmoji: '🫧',
    fxColor: '#FF7EA8',
    zh: { title: '🫧 冰镇樱桃汽水大喷发！', sub: '爆炸遇上极寒冰晶，噗嗤变成漫天粉色泡泡！', word: '樱桃汽水！' },
    en: { title: '🫧 Fizzy Cherry Soda Pop!', sub: 'Ice chills the boom into sparkling pink soda bubbles!', word: 'FIZZ POP!' },
  },
  {
    pair: ['cherry_bomb', 'snow_pea'],
    star: 'cherry_bomb',
    animType: 'cherry_soda',
    winner: 'both',
    propEmoji: '🫧',
    fxColor: '#FF7EA8',
    zh: { title: '🫧 冰爽樱桃气泡派对！', sub: '寒冰豆把樱桃大爆变成冰凉彩泡泡雨！', word: '气泡喷发！' },
    en: { title: '🫧 Frosted Cherry Fizz!', sub: 'Snow Pea cools the blast into rainbow soda fizz!', word: 'SODA POP!' },
  },
  {
    pair: ['cherry_bomb', 'gargantuar'],
    star: 'cherry_bomb',
    animType: 'cherry_nuke',
    winner: 'star',
    propEmoji: '💨',
    fxColor: '#FF3E30',
    zh: { title: '💣 樱桃核爆！巨人变爆炸头！', sub: '巨响震翻 A4 纸，大巨人冒着彩烟晕乎乎！', word: 'SUPER BOOM!' },
    en: { title: '💣 Cherry Nuke vs. Giant!', sub: 'Giant shockwave leaves Gargantuar hilariously dizzy!', word: 'MEGA BOOM!' },
  },
  {
    pair: ['cherry_bomb', 'grimlord'],
    star: 'cherry_bomb',
    animType: 'volcano_fireworks',
    winner: 'both',
    propEmoji: '⭐',
    fxColor: '#FFD166',
    zh: { title: '✨ 樱桃礼炮炸出满天星！', sub: '砰的一声把兜帽王的星空斗篷炸成金色流星雨！', word: '星光礼炮！' },
    en: { title: '✨ Starlight Confetti Boom!', sub: 'Turns Grimlord\'s starry cloak into a meteor party!', word: 'STAR BOOM!' },
  },
  {
    pair: ['sunflower', 'noctissa'],
    star: 'sunflower',
    animType: 'solar_eclipse',
    winner: 'both',
    propEmoji: '🌘',
    fxColor: '#FFD43B',
    zh: { title: '🌘 日月同辉！奇幻大日食！', sub: '向日葵骄阳与蝙蝠仙金月交汇，流星绽放！', word: '奇幻日食！' },
    en: { title: '🌘 Grand Solar Eclipse!', sub: 'Golden Sun meets Golden Full Moon in celestial harmony!', word: 'ECLIPSE!' },
  },
  {
    pair: ['sunflower', 'grimlord'],
    star: 'sunflower',
    animType: 'dawn_break',
    winner: 'star',
    propEmoji: '🦋',
    fxColor: '#FFE066',
    zh: { title: '🌅 晨光破晓！驱散黑夜！', sub: '温暖金色阳光把黑夜魔法变成满天彩蝶！', word: '阳光破晓！' },
    en: { title: '🌅 Dawn Breaks the Night!', sub: 'Warm golden sunbeams turn midnight mist into butterflies!', word: 'SUNRISE!' },
  },
  {
    pair: ['sunflower', 'disco_zombie'],
    star: 'disco_zombie',
    animType: 'disco_party',
    winner: 'both',
    propEmoji: '🪩',
    fxColor: '#FFD43B',
    zh: { title: '🌻🕺 阳光迪斯科音乐节！', sub: '向日葵化身闪耀舞台灯，全员跟着节拍摇摆！', word: 'SUN DISCO!' },
    en: { title: '🌻🕺 Sunshine Disco Fest!', sub: 'Sunflower lights the stage while Disco Zombie grooves!', word: 'GROOVY!' },
  },
  {
    pair: ['sunflower', 'peashooter'],
    star: 'sunflower',
    animType: 'photosynthesis',
    winner: 'both',
    propEmoji: '☀️',
    fxColor: '#FFD43B',
    zh: { title: '☀️ 光合作用！黄金豌豆！', sub: '满满阳光灌注给豌豆射手，变身黄金连射炮！', word: '阳光充能！' },
    en: { title: '☀️ Super Sun Power-Up!', sub: 'Golden suns supercharge Peashooter to giant size!', word: 'POWER UP!' },
  },
  {
    pair: ['sunflower', 'cherry_bomb'],
    star: 'sunflower',
    animType: 'photosynthesis',
    winner: 'both',
    propEmoji: '☀️',
    fxColor: '#FFAA2B',
    zh: { title: '☀️ 太阳充能！闪耀樱桃！', sub: '金色阳光让樱桃炸弹绽放出温暖彩虹烟花！', word: '阳光礼花！' },
    en: { title: '☀️ Solar Cherry Bloom!', sub: 'Sun power transforms Cherry Bomb into golden fireworks!', word: 'SUN BOOM!' },
  },
  {
    pair: ['disco_zombie', 'noctissa'],
    star: 'disco_zombie',
    animType: 'disco_party',
    winner: 'both',
    propEmoji: '🪩',
    fxColor: '#D56BFF',
    zh: { title: '🪩 午夜月光迪斯科舞会！', sub: '迪斯科霓虹灯球降临金色满月，双人热舞！', word: 'DISCO NIGHT!' },
    en: { title: '🪩 Midnight Disco Ball!', sub: 'Neon disco beams shine beneath Noctissa\'s golden moon!', word: 'BOOGIE!' },
  },
  {
    pair: ['disco_zombie', 'cerek'],
    star: 'disco_zombie',
    animType: 'disco_party',
    winner: 'both',
    propEmoji: '🥁',
    fxColor: '#7BE858',
    zh: { title: '🥁 绿怪敲木鼓！僵尸跳霹雳！', sub: '大绿怪用木棒敲出动感节拍，舞王现场热舞！', word: '摇滚节拍！' },
    en: { title: '🥁 Ogre Bongo Disco!', sub: 'Cerek drums a groovy beat while Disco Zombie moonwalks!', word: 'FUNKY!' },
  },
  {
    pair: ['gargantuar', 'cerek'],
    star: 'gargantuar',
    animType: 'giant_bonk',
    winner: 'both',
    propEmoji: '🪵',
    fxColor: '#F09030',
    zh: { title: '🪵 超级大棒对决！咚咚震天！', sub: '电线杆硬碰苔藓大木棒，敲出惊天震波！', word: 'BONK!!' },
    en: { title: '🪵 Battle of the Big Bonks!', sub: 'Utility pole vs. mossy club shakes the whole A4 sheet!', word: 'MEGA BONK!' },
  },
  {
    pair: ['gargantuar', 'colossan'],
    star: 'gargantuar',
    animType: 'kaiju_clash',
    winner: 'both',
    propEmoji: '❄️',
    fxColor: '#4CC2FF',
    zh: { title: '🏔️ 冰山巨兽摔跤大赛！', sub: '两位超大块头变身巨无霸，震出漫天冰晶星火！', word: '巨兽碰撞！' },
    en: { title: '🏔️ Titan vs. Gargantuar!', sub: 'Two colossal giants clash with icy paper shockwaves!', word: 'KAIJU CLASH!' },
  },
  {
    pair: ['armored_knight', 'buckethead'],
    star: 'armored_knight',
    animType: 'metal_clank',
    winner: 'both',
    propEmoji: '🔔',
    fxColor: '#9BD3FF',
    zh: { title: '🔔 铁甲撞铁桶！叮当交响乐！', sub: '铁头盔撞上大铁桶，敲出清脆悦耳的编钟音乐！', word: '叮叮当当！' },
    en: { title: '🔔 Tin-Can Bell Symphony!', sub: 'Iron helm bonks metal bucket into a musical chime song!', word: 'DING DONG!' },
  },
  {
    pair: ['colossan', 'magos'],
    star: 'colossan',
    animType: 'steam_clash',
    winner: 'both',
    propEmoji: '🌈',
    fxColor: '#8E6CFF',
    zh: { title: '🌈 挪威冰火极光大爆发！', sub: '峡湾冰晶与赤炎魔兽碰撞出七彩极光云！', word: '冰火极光！' },
    en: { title: '🌈 Nordic Ice & Fire Nova!', sub: 'Fjord frost collides with flames in an aurora cloud!', word: 'AURORA!' },
  },
  {
    pair: ['grimlord', 'gargantuar'],
    star: 'grimlord',
    animType: 'undead_boss',
    winner: 'star',
    propEmoji: '👑',
    fxColor: '#7B8FFF',
    zh: { title: '👑 星杖兜帽王收编大巨人！', sub: '骨杖轻轻一挥，大巨人立刻乖乖杂耍星星！', word: '星杖驾到！' },
    en: { title: '👑 Skull King Commands!', sub: 'Grimlord waves his star staff and Gargantuar juggles stars!', word: 'STAR COMMAND!' },
  },
  {
    pair: ['oslo', 'peashooter'],
    star: 'oslo',
    animType: 'oslo_starburst',
    winner: 'both',
    propEmoji: '⭐',
    fxColor: '#69D842',
    zh: { title: '⭐ 纸上队长 × 豌豆英雄！', sub: '跨次元双主角联手，绿豌豆与红星芒满屏绽放！', word: '跨界联手！' },
    en: { title: '⭐ Paper Hero × Pea Hero!', sub: 'Cross-universe team-up of rainbow stars and green peas!', word: 'HERO TEAM!' },
  },
  {
    pair: ['oslo', 'gargantuar'],
    star: 'oslo',
    animType: 'oslo_starburst',
    winner: 'star',
    propEmoji: '🛡️',
    fxColor: '#1B7FC4',
    zh: { title: '🛡️ 四格黑网弹反大巨人！', sub: 'OSLO 架起弹反网 BOING! 弹飞巨人的重击！', word: 'BOING!!' },
    en: { title: '🛡️ OSLO Deflects the Giant!', sub: 'OSLO\'s checkered net bounces the giant slam right back!', word: 'MEGA BOING!' },
  },
];

// Fast lookup map using sorted pair key
const SIGNATURE_MAP = new Map();
for (const c of SIGNATURE_COMBOS) {
  const key = [...c.pair].sort().join('+');
  SIGNATURE_MAP.set(key, c);
}

/**
 * Resolve ANY two characters (leftId VS rightId) into a rich battle config!
 */
export function getMatchupConfig(leftId, rightId, lang = 'zh') {
  const zh = lang === 'zh';
  const leftMeta = FIGHTER_META[leftId] || FIGHTER_META.oslo;
  const rightMeta = FIGHTER_META[rightId] || FIGHTER_META.peashooter;
  const key = [leftId, rightId].sort().join('+');

  // 1. Check hand-crafted signature combos first!
  const sig = SIGNATURE_MAP.get(key);
  if (sig) {
    const primarySide = leftId === sig.star ? 'left' : 'right';
    const winner = sig.winner === 'both' ? 'both' : (sig.winner === 'star' ? primarySide : (primarySide === 'left' ? 'right' : 'left'));
    const txt = zh ? sig.zh : sig.en;
    return {
      comboId: key,
      title: txt.title,
      subtitle: txt.sub,
      comicWord: txt.word,
      animType: sig.animType,
      primarySide,
      winner,
      propEmoji: sig.propEmoji,
      primaryColor: leftMeta.color,
      secondaryColor: rightMeta.color,
      fxColor: sig.fxColor,
      duration: 3.9,
      isSignature: true,
    };
  }

  // 2. Archetype-driven dynamic matchups so ALL 120+ combinations feel distinct & lively!
  const a = leftMeta;
  const b = rightMeta;
  const has = (id) => leftId === id || rightId === id;
  const sideOf = (id) => (leftId === id ? 'left' : 'right');
  const hasArch = (arch) => a.archetype === arch || b.archetype === arch;
  const sideOfArch = (arch) => (a.archetype === arch ? 'left' : 'right');

  if (has('cherry_bomb')) {
    const pSide = sideOf('cherry_bomb');
    return {
      comboId: `cherry_${key}`,
      title: zh ? '🍒 超级樱桃大爆炸！' : '🍒 Super Cherry Boom!',
      subtitle: zh ? '樱桃炸弹鼓起腮帮子，轰隆炸出漫天彩纸！' : 'Cherry Bomb puffs up and erupts in comic confetti!',
      comicWord: 'BOOOOM!',
      animType: 'cherry_nuke',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '💥',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FF4F40',
      duration: 3.8,
    };
  }

  if (has('disco_zombie')) {
    const pSide = sideOf('disco_zombie');
    return {
      comboId: `disco_${key}`,
      title: zh ? '🪩 霓虹迪斯科热舞对决！' : '🪩 Neon Disco Dance-Off!',
      subtitle: zh ? '舞王召唤旋转灯球，把战场变成迪斯科舞池！' : 'Disco Zombie drops the disco ball and everyone grooves!',
      comicWord: 'DISCO!!',
      animType: 'disco_party',
      primarySide: pSide,
      winner: 'both',
      propEmoji: '🪩',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#D56BFF',
      duration: 4.0,
    };
  }

  if (has('oslo')) {
    const pSide = sideOf('oslo');
    return {
      comboId: `oslo_${key}`,
      title: zh ? '✨ OSLO 四格极光星爆！' : '✨ OSLO Aurora Starburst!',
      subtitle: zh ? '1-2-3-4 红星风车全速旋转，彩虹极光席卷纸面！' : 'OSLO\'s 8-ray red star spins into a rainbow aurora wave!',
      comicWord: 'STARBURST!',
      animType: 'oslo_starburst',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '⭐',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#F0B429',
      duration: 3.8,
    };
  }

  if (has('ink_crown')) {
    const pSide = sideOf('ink_crown');
    return {
      comboId: `ink_${key}`,
      title: zh ? '👑 皇冠小墨团捣蛋大反击！' : '👑 Ink-Blot Crown Prank!',
      subtitle: zh ? '小墨团弹飞金色皇冠和涂鸦墨点，把对手挠笑啦！' : 'Little Ink-Blot bounces golden crowns & giggles everywhere!',
      comicWord: 'HEHEHE!',
      animType: 'ink_prank',
      primarySide: pSide,
      winner: 'both',
      propEmoji: '👑',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FFD166',
      duration: 3.7,
    };
  }

  if (hasArch('ice') && hasArch('fire')) {
    return {
      comboId: `steam_${key}`,
      title: zh ? '♨️ 冰火蒸汽大碰撞！' : '♨️ Frost & Flame Steam Clash!',
      subtitle: zh ? '极寒冰霜撞上炙热火焰，升起梦幻水彩云！' : 'Ice collides with fire in a giant rainbow steam burst!',
      comicWord: 'STEAM!!',
      animType: 'steam_clash',
      primarySide: sideOfArch('ice'),
      winner: 'both',
      propEmoji: '☁️',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#9AE6FF',
      duration: 3.9,
    };
  }

  if (has('sunflower')) {
    const pSide = sideOf('sunflower');
    const isPlantPartner = (pSide === 'left' ? b : a).faction === 'plant';
    return {
      comboId: `sun_${key}`,
      title: isPlantPartner
        ? (zh ? '☀️ 草坪光合能量大充能！' : '☀️ Lawn Sun Power-Up!')
        : (zh ? '🌻 太阳花耀眼光波！' : '🌻 Dazzling Sunbeam Wave!'),
      subtitle: isPlantPartner
        ? (zh ? '金色阳光为植物伙伴充能，绽放超级光环！' : 'Golden sunlight supercharges the plant partner!')
        : (zh ? '向日葵洒下满天旋转小太阳，闪耀全场！' : 'Sunflower showers spinning golden suns across the arena!'),
      comicWord: isPlantPartner ? 'POWER UP!' : 'SUNSHINE!',
      animType: isPlantPartner ? 'photosynthesis' : 'sun_dazzle',
      primarySide: pSide,
      winner: isPlantPartner ? 'both' : pSide,
      propEmoji: '☀️',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#FFD43B',
      duration: 3.8,
    };
  }

  if (hasArch('ice')) {
    const pSide = sideOfArch('ice');
    return {
      comboId: `ice_${key}`,
      title: zh ? '❄️ 极寒雪花冰冻阵！' : '❄️ Frosty Snowflake Freeze!',
      subtitle: zh ? '漫天雪花冰棱飞舞，把对手封进透明冰块里！' : 'Sparkling snowflakes freeze the rival inside an ice cube!',
      comicWord: 'FREEZE!',
      animType: 'frost_freeze',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '🧊',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#64D8FF',
      duration: 3.8,
    };
  }

  if (has('peashooter')) {
    const pSide = sideOf('peashooter');
    return {
      comboId: `pea_${key}`,
      title: zh ? '🌱 豌豆连发机关枪！' : '🌱 Rapid Pea-Cannon Volley!',
      subtitle: zh ? '一颗接一颗的绿豌豆弹跳飞射，噗噗连击！' : 'Bouncy green peas fire nonstop across the VS lane!',
      comicWord: 'PEW PEW!',
      animType: 'pea_barrage',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '🟢',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#69D842',
      duration: 3.8,
    };
  }

  if (hasArch('giant')) {
    const pSide = sideOfArch('giant');
    return {
      comboId: `giant_${key}`,
      title: zh ? '💥 超级大力重锤震波！' : '💥 Mega Giant Paper Slam!',
      subtitle: zh ? '蓄力一击咚隆震动整张 A4 画纸，弹飞满天星！' : 'A mighty comic slam sends paper shockwaves flying!',
      comicWord: 'WHAM!!',
      animType: 'giant_bonk',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '💫',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#F09030',
      duration: 3.8,
    };
  }

  if (hasArch('shield')) {
    const pSide = sideOfArch('shield');
    return {
      comboId: `shield_${key}`,
      title: zh ? '🛡️ 钢铁护盾叮当弹反！' : '🛡️ Steel Shield Ricochet!',
      subtitle: zh ? '所有攻击都被当当弹回，火星四溅！' : 'Every shot bounces right back with loud metallic clangs!',
      comicWord: 'CLANG!!',
      animType: 'shield_bounce',
      primarySide: pSide === 'left' ? 'right' : 'left',
      winner: pSide,
      propEmoji: '🛡️',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#8AD6FF',
      duration: 3.7,
    };
  }

  if (a.faction === 'zombie' && b.faction === 'zombie') {
    return {
      comboId: `zombie_${key}`,
      title: zh ? '🧟 僵尸搞笑撞头大赛！' : '🧟 Goofy Zombie Bump-Off!',
      subtitle: zh ? '两只呆萌僵尸迎面撞个满怀，帽子飞满天！' : 'Two goofy zombies bonk heads and spin like tops!',
      comicWord: 'BONK!!',
      animType: 'wobbly_tumble',
      primarySide: 'left',
      winner: 'both',
      propEmoji: '🚧',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#A6D46A',
      duration: 3.7,
    };
  }

  if (has('grimlord') && (a.faction === 'zombie' || b.faction === 'zombie')) {
    const pSide = sideOf('grimlord');
    return {
      comboId: `undead_${key}`,
      title: zh ? '👑 星杖王魔法指挥僵尸！' : '👑 Grimlord Commands Zombie!',
      subtitle: zh ? '星骨魔杖点亮星光，僵尸跟着节奏转圈圈！' : 'Grimlord\'s bone staff charms the zombie into starry spins!',
      comicWord: 'MAGIC!',
      animType: 'undead_boss',
      primarySide: pSide,
      winner: pSide,
      propEmoji: '✨',
      primaryColor: a.color,
      secondaryColor: b.color,
      fxColor: '#7B8FFF',
      duration: 3.8,
    };
  }

  // Default dramatic elemental beam struggle!
  return {
    comboId: `clash_${key}`,
    title: zh
      ? `⚡ ${a.zhName} VS ${b.zhName}！`
      : `⚡ ${a.enName} VS ${b.enName}!`,
    subtitle: zh
      ? '双色魔法光束在 VS 中心猛烈对波，炸出彩色极光！'
      : 'Twin elemental beams lock dead-center in a colorful burst!',
    comicWord: 'CLASH!!',
    animType: 'beam_struggle',
    primarySide: 'left',
    winner: 'both',
    propEmoji: '⚡',
    primaryColor: a.color,
    secondaryColor: b.color,
    fxColor: '#F0B429',
    duration: 3.8,
  };
}

/**
 * Picks an exciting, fresh pairing for the "🎲 随机组合" quick-battle button!
 */
export function pickRandomMatchup(lastComboId = '') {
  const showcasePairs = SIGNATURE_COMBOS.map((c) => c.pair);
  const candidates = showcasePairs.filter((p) => [...p].sort().join('+') !== lastComboId);
  const pool = candidates.length > 0 ? candidates : showcasePairs;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  return Math.random() < 0.5 ? [pick[0], pick[1]] : [pick[1], pick[0]];
}
