// DRACONIS: Cinta Terlarang di Kerajaan Naga - Story Script
// 12 Chapters with 40+ choices

// Export GameState interface
export interface GameState {
  currentScene: string;
  affection: number;
  dragonPower: number;
  unlockedCGs: string[];
  unlockedEndings: string[];
  choices: string[];
}

export interface Choice {
  id: string;
  text: string;
  nextScene: string;
  affectionChange?: number;
  dragonPowerChange?: number;
  consequence?: string;
}

export interface Scene {
  id: string;
  background: string;
  character?: string;
  characterPosition?: 'left' | 'right' | 'center';
  dialogue: string;
  speaker?: string;
  cg?: string;
  choices?: Choice[];
  nextScene?: string;
  chapter?: number;
  music?: string;
  soundEffect?: string;
}

export interface Chapter {
  id: number;
  title: string;
  description: string;
  scenes: string[];
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Kebangkitan Darah Naga",
    description: "Rifky terbangun di gunung berapi naga tanpa ingatan masa lalu.",
    scenes: ['prologue', 'ch1_scene1', 'ch1_scene2', 'ch1_scene3', 'ch1_scene4', 'ch1_scene5']
  },
  {
    id: 2,
    title: "Kota Bersisik",
    description: "Memasuki ibu kota naga yang megah dan berbahaya.",
    scenes: ['ch2_scene1', 'ch2_scene2', 'ch2_scene3', 'ch2_scene4', 'ch2_scene5']
  },
  {
    id: 3,
    title: "Pertemuan Terlarang",
    description: "Rifky bertemu Sinta, seorang pendeta naga yang membawa cahaya.",
    scenes: ['ch3_scene1', 'ch3_scene2', 'ch3_scene3', 'ch3_scene4', 'ch3_scene5', 'ch3_scene6']
  },
  {
    id: 4,
    title: "Darah Dragon Lord",
    description: "Kekuatan Rifky mulai bangkit, mengubah takdirnya.",
    scenes: ['ch4_scene1', 'ch4_scene2', 'ch4_scene3', 'ch4_scene4', 'ch4_scene5']
  },
  {
    id: 5,
    title: "Konspirasi Tahta Naga",
    description: "Council merencanakan pengkhianatan yang akan mengguncang kerajaan.",
    scenes: ['ch5_scene1', 'ch5_scene2', 'ch5_scene3', 'ch5_scene4', 'ch5_scene5', 'ch5_scene6']
  },
  {
    id: 6,
    title: "Perburuan Manusia Suci",
    description: "Sinta diburu karena kontrak terlarangnya dengan roh naga.",
    scenes: ['ch6_scene1', 'ch6_scene2', 'ch6_scene3', 'ch6_scene4', 'ch6_scene5']
  },
  {
    id: 7,
    title: "Segel Naga Kiamat",
    description: "Maldrake mulai bangkit dari tidur purbakala.",
    scenes: ['ch7_scene1', 'ch7_scene2', 'ch7_scene3', 'ch7_scene4', 'ch7_scene5', 'ch7_scene6']
  },
  {
    id: 8,
    title: "Transformasi Dragon Lord",
    description: "Rifky berubah menjadi Dragon Lord sejati.",
    scenes: ['ch8_scene1', 'ch8_scene2', 'ch8_scene3', 'ch8_scene4', 'ch8_scene5']
  },
  {
    id: 9,
    title: "Dragon War",
    description: "Perang naga besar meletus, membelah kerajaan.",
    scenes: ['ch9_scene1', 'ch9_scene2', 'ch9_scene3', 'ch9_scene4', 'ch9_scene5', 'ch9_scene6']
  },
  {
    id: 10,
    title: "Cinta Terlarang",
    description: "Cinta mengubah takdir dunia, membawa harapan atau kehancuran.",
    scenes: ['ch10_scene1', 'ch10_scene2', 'ch10_scene3', 'ch10_scene4', 'ch10_scene5']
  },
  {
    id: 11,
    title: "Pilihan Takdir",
    description: "Pemain menentukan akhir dunia dengan pilihan terakhir.",
    scenes: ['ch11_scene1', 'ch11_scene2', 'ch11_scene3', 'ch11_scene4', 'ch11_scene5', 'ch11_scene6']
  },
  {
    id: 12,
    title: "Ending",
    description: "Takdir akhir dari Draconis Realm.",
    scenes: ['ending_choice', 'ending_1', 'ending_2']
  }
];

export const scenes: Record<string, Scene> = {
  // PROLOGUE
  prologue: {
    id: 'prologue',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Dalam kegelapan yang tak terbatas, aku terbangun. Tidak ada nama, tidak ada masa lalu, hanya api yang membakar di dalam darahku. Dunia ini... berbeda. Langitnya merah seperti darah, dan udara dipenuhi bau belerang. Di mana aku berada?",
    speaker: "Rifky",
    nextScene: 'ch1_scene1',
    chapter: 1,
    music: 'ambient_dark'
  },

  // CHAPTER 1: KEBANGKITAN DARAH NAGA
  ch1_scene1: {
    id: 'ch1_scene1',
    background: '/images/backgrounds/bg_volcano.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'center',
    dialogue: "*terbatuk* Air... aku membutuhkan air. Tapi di sekelilingku hanya ada lava yang mengalir. Tubuhku... terasa aneh. Ada sesuatu yang bergerak di bawah kulitku.",
    speaker: "Rifky",
    nextScene: 'ch1_scene2',
    chapter: 1
  },
  ch1_scene2: {
    id: 'ch1_scene2',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Tiba-tiba, sebuah suara menggema di kepalaku. Bukan suara dari luar, tapi dari dalam darahku sendiri.",
    speaker: "Narrator",
    nextScene: 'ch1_scene3',
    chapter: 1,
    soundEffect: 'dragon_roar'
  },
  ch1_scene3: {
    id: 'ch1_scene3',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Anakku... akhirnya kau bangun. Dragon Lord terakhir... pewaris takhta api purba.",
    speaker: "???",
    nextScene: 'ch1_scene4',
    chapter: 1
  },
  ch1_scene4: {
    id: 'ch1_scene4',
    background: '/images/backgrounds/bg_volcano.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'center',
    dialogue: "Siapa... siapa itu? Kenapa aku bisa mendengar suara di kepalaku? Dan apa maksudnya 'Dragon Lord'?",
    speaker: "Rifky",
    choices: [
      {
        id: 'ch1_choice1',
        text: "Cari sumber suara itu",
        nextScene: 'ch1_scene5',
        affectionChange: 0,
        dragonPowerChange: 5
      },
      {
        id: 'ch1_choice2',
        text: "Abaikan dan cari jalan keluar",
        nextScene: 'ch1_scene5_alt',
        affectionChange: 0,
        dragonPowerChange: -5
      }
    ],
    chapter: 1
  },
  ch1_scene5: {
    id: 'ch1_scene5',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Aku mengikuti suara itu, merasakan panas yang semakin intens. Di tengah lahar, sebuah pedestal batu muncul dengan pedang hitam yang terbenam di dalamnya.",
    speaker: "Narrator",
    nextScene: 'ch2_scene1',
    chapter: 1,
    cg: '/images/cg/cg_awakening.jpg'
  },
  ch1_scene5_alt: {
    id: 'ch1_scene5_alt',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Aku memutuskan untuk tidak mempedulikan suara aneh itu dan mencari jalan keluar. Tapi semakin jauh aku berjalan, semakin sesak napasku. Sesuatu di dalamku... menolak untuk pergi.",
    speaker: "Narrator",
    nextScene: 'ch1_scene5',
    chapter: 1
  },

  // CHAPTER 2: KOTA BERSISIK
  ch2_scene1: {
    id: 'ch2_scene1',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Setelah berhari-hari berjalan, akhirnya aku melihatnya. Kota Bersisik, ibu kota Draconis Empire. Menara-menara obsidian yang menjulang tinggi, jembatan-jembatan dari tulang naga, dan sungai lava yang mengalir di antara bangunan.",
    speaker: "Narrator",
    nextScene: 'ch2_scene2',
    chapter: 2
  },
  ch2_scene2: {
    id: 'ch2_scene2',
    background: '/images/backgrounds/bg_city.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'center',
    dialogue: "Kota ini... megah tapi menakutkan. Setiap sudutnya dipenuhi dengan patung naga dan simbol-simbol kuno. Dan makhluk-makhluk yang berjalan di jalanan... beberapa terlihat seperti manusia, tapi yang lain...",
    speaker: "Rifky",
    nextScene: 'ch2_scene3',
    chapter: 2
  },
  ch2_scene3: {
    id: 'ch2_scene3',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Beberapa makhluk memiliki sisik, tanduk, atau bahkan sayap. Dragonkin mereka sebut. Manusia setengah naga yang menjadi tulang punggung kerajaan ini.",
    speaker: "Narrator",
    nextScene: 'ch2_scene4',
    chapter: 2
  },
  ch2_scene4: {
    id: 'ch2_scene4',
    background: '/images/backgrounds/bg_city.jpg',
    character: '/images/characters/seraphyne.png',
    characterPosition: 'right',
    dialogue: "Hentikan! Siapa kamu yang berani memasuki kota tanpa izin? Aku tidak pernah melihat wajahmu sebelumnya.",
    speaker: "Seraphyne",
    nextScene: 'ch2_scene5',
    chapter: 2
  },
  ch2_scene5: {
    id: 'ch2_scene5',
    background: '/images/backgrounds/bg_city.jpg',
    character: '/images/characters/seraphyne.png',
    characterPosition: 'right',
    dialogue: "Seraphyne, Jenderal Naga Api, menatapku dengan curiga. Tangannya berada di pedangnya, siap untuk menyerang kapan saja.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch2_choice1',
        text: "Jujur bahwa aku tidak ingat siapa aku",
        nextScene: 'ch3_scene1',
        affectionChange: 5,
        dragonPowerChange: 0
      },
      {
        id: 'ch2_choice2',
        text: "Berdusta untuk melindungi identitasmu",
        nextScene: 'ch3_scene1_alt',
        affectionChange: -5,
        dragonPowerChange: 5
      }
    ],
    chapter: 2
  },

  // CHAPTER 3: PERTEMUAN TERLARANG
  ch3_scene1: {
    id: 'ch3_scene1',
    background: '/images/backgrounds/bg_garden.jpg',
    dialogue: "Seraphyne membiarkanku pergi dengan peringatan keras. Aku berjalan tanpa tujuan sampai aku menemukan sebuah taman tersembunyi di balik reruntuhan tua.",
    speaker: "Narrator",
    nextScene: 'ch3_scene2',
    chapter: 3
  },
  ch3_scene1_alt: {
    id: 'ch3_scene1_alt',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Seraphyne menatapku dengan curiga, tapi akhirnya membiarkanku pergi. Aku berjalan dengan hati-hati, menyadari bahwa dustaku mungkin akan kembali menghantuiku.",
    speaker: "Narrator",
    nextScene: 'ch3_scene2',
    chapter: 3
  },
  ch3_scene2: {
    id: 'ch3_scene2',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Kau... tidak seharusnya berada di sini. Tempat ini adalah sanctuary suci. Tapi... ada sesuatu yang berbeda dari dirimu. Sesuatu yang... aku rasakan.",
    speaker: "Sinta",
    nextScene: 'ch3_scene3',
    chapter: 3
  },
  ch3_scene3: {
    id: 'ch3_scene3',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Sinta... seorang Dragon Priestess dengan rambut perak dan mata biru yang bersinar seperti bintang. Di dadanya, sebuah segel naga bersinar lemah.",
    speaker: "Narrator",
    nextScene: 'ch3_scene4',
    chapter: 3
  },
  ch3_scene4: {
    id: 'ch3_scene4',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'left',
    dialogue: "Maaf, aku tidak tahu tempat ini dilarang. Aku hanya... mencari jawaban. Aku tidak ingat siapa aku, atau dari mana aku berasal.",
    speaker: "Rifky",
    nextScene: 'ch3_scene5',
    chapter: 3
  },
  ch3_scene5: {
    id: 'ch3_scene5',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Kau... kehilangan ingatan? *mendekat dengan hati-hati* Aku merasakan energi naga yang sangat kuat dari dirimu. Tapi juga ada sesuatu yang lain. Sesuatu yang... manusiawi.",
    speaker: "Sinta",
    nextScene: 'ch3_scene6',
    chapter: 3,
    cg: '/images/cg/cg_meeting.jpg'
  },
  ch3_scene6: {
    id: 'ch3_scene6',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Mungkin... mungkin kita bisa saling membantu. Aku juga memiliki rahasia yang harus kujaga. Kontrak terlarang dengan roh naga cahaya.",
    speaker: "Sinta",
    choices: [
      {
        id: 'ch3_choice1',
        text: "Terima tawarannya dan jalin aliansi",
        nextScene: 'ch4_scene1',
        affectionChange: 15,
        dragonPowerChange: 5
      },
      {
        id: 'ch3_choice2',
        text: "Tolak dengan sopan, bekerja sendiri",
        nextScene: 'ch4_scene1_alt',
        affectionChange: -10,
        dragonPowerChange: 10
      }
    ],
    chapter: 3
  },

  // CHAPTER 4: DARAH DRAGON LORD
  ch4_scene1: {
    id: 'ch4_scene1',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Semalam bersama Sinta mengubah segalanya. Dia mengajarkanku tentang dunia ini, tentang Draconis Realm, dan tentang ras-ras yang menghuninya. Tapi yang paling penting, dia mengajarkanku untuk mengendalikan api di dalam diriku.",
    speaker: "Narrator",
    nextScene: 'ch4_scene2',
    chapter: 4
  },
  ch4_scene1_alt: {
    id: 'ch4_scene1_alt',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Aku memutuskan untuk menolak bantuannya. Tapi saat aku berjalan sendiri, kekuatanku semakin tidak terkendali. Api di dalam diriku melonjak, mengancam untuk melahapku dari dalam.",
    speaker: "Narrator",
    nextScene: 'ch4_scene2_alt',
    chapter: 4
  },
  ch4_scene2: {
    id: 'ch4_scene2',
    background: '/images/backgrounds/bg_volcano.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Konsentrasikan pikiranmu. Api naga bukan sekadar kekuatan, itu adalah ekstensi dari jiwamu. Rasakan... jadikan satu dengan api.",
    speaker: "Sinta",
    nextScene: 'ch4_scene3',
    chapter: 4
  },
  ch4_scene2_alt: {
    id: 'ch4_scene2_alt',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Api keluar dari tubuhku, membakar bangunan di sekitarku. Orang-orang berlarian ketakutan, berteriak 'Naga Liar!'",
    speaker: "Narrator",
    nextScene: 'ch4_scene3_alt',
    chapter: 4
  },
  ch4_scene3: {
    id: 'ch4_scene3',
    background: '/images/backgrounds/bg_volcano.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'left',
    dialogue: "Aku... bisa merasakannya. Api itu bukan musuh, tapi teman. Itu adalah bagian dari diriku. *mata bersinar keemasan*",
    speaker: "Rifky",
    nextScene: 'ch4_scene4',
    chapter: 4
  },
  ch4_scene3_alt: {
    id: 'ch4_scene3_alt',
    background: '/images/backgrounds/bg_city.jpg',
    character: '/images/characters/seraphyne.png',
    characterPosition: 'right',
    dialogue: "Kau! Aku tahu ada sesuatu yang mencurigakan dari dirimu! Serang!",
    speaker: "Seraphyne",
    nextScene: 'ch4_scene4_alt',
    chapter: 4
  },
  ch4_scene4: {
    id: 'ch4_scene4',
    background: '/images/backgrounds/bg_volcano.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Luar biasa... kekuatanmu melebihi ekspektasiku. Rifky, kau bukan sekadar Dragonkin biasa. Kau adalah... Dragon Lord.",
    speaker: "Sinta",
    nextScene: 'ch4_scene5',
    chapter: 4
  },
  ch4_scene4_alt: {
    id: 'ch4_scene4_alt',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Aku bertarung melawan pasukan Seraphyne, kekuatanku yang tidak terkendali melukai banyak orang. Tapi juga menyelamatkan nyawaku.",
    speaker: "Narrator",
    nextScene: 'ch5_scene1',
    chapter: 4
  },
  ch4_scene5: {
    id: 'ch4_scene5',
    background: '/images/backgrounds/bg_volcano.jpg',
    dialogue: "Dragon Lord... gelar yang diberikan kepada naga tertinggi yang memiliki darah purba. Tapi itu juga berarti aku adalah ancaman bagi mereka yang berkuasa.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch4_choice1',
        text: "Sembunyikan kekuatanmu untuk sementara",
        nextScene: 'ch5_scene1',
        affectionChange: 5,
        dragonPowerChange: 0
      },
      {
        id: 'ch4_choice2',
        text: "Tunjukkan kekuatanmu kepada dunia",
        nextScene: 'ch5_scene1_alt',
        affectionChange: -5,
        dragonPowerChange: 15
      }
    ],
    chapter: 4
  },

  // CHAPTER 5: KONSPIRASI TAHTA NAGA
  ch5_scene1: {
    id: 'ch5_scene1',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Berita tentang kemunculan Dragon Lord baru menyebar seperti api. Aku dipanggil menghadap Dragon Emperor Valtherion, penguasa tertinggi Draconis Empire.",
    speaker: "Narrator",
    nextScene: 'ch5_scene2',
    chapter: 5
  },
  ch5_scene1_alt: {
    id: 'ch5_scene1_alt',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Berita tentang Dragon Lord yang mengamuk di kota menyebar dengan cepat. Aku dipanggil menghadap Emperor, tapi bukan sebagai tamu... tapi sebagai tahanan.",
    speaker: "Narrator",
    nextScene: 'ch5_scene2_alt',
    chapter: 5
  },
  ch5_scene2: {
    id: 'ch5_scene2',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/valtherion.png',
    characterPosition: 'center',
    dialogue: "Jadi, kau adalah Dragon Lord yang baru bangun. Aku merasakan kekuatan purba dari dirimu. Kekuatan yang... seharusnya tidak ada lagi.",
    speaker: "Valtherion",
    nextScene: 'ch5_scene3',
    chapter: 5
  },
  ch5_scene2_alt: {
    id: 'ch5_scene2_alt',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/valtherion.png',
    characterPosition: 'center',
    dialogue: "Kau berani mengamuk di kotaKU? Menakuti rakyatKU? *mata bersinar marah* Kau akan dihukum untuk ini!",
    speaker: "Valtherion",
    nextScene: 'ch5_scene3_alt',
    chapter: 5
  },
  ch5_scene3: {
    id: 'ch5_scene3',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/lunaria.png',
    characterPosition: 'right',
    dialogue: "Yang Mulia, jika aku boleh berbicara. Dragon Lord ini bisa menjadi alat yang berharga. Atau ancaman yang harus dihapuskan. Tergantung... bagaimana kita menggunakannya.",
    speaker: "Lunaria",
    nextScene: 'ch5_scene4',
    chapter: 5
  },
  ch5_scene3_alt: {
    id: 'ch5_scene3_alt',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/kaelgor.png',
    characterPosition: 'right',
    dialogue: "Biarkan aku menghabisinya, Yang Mulia. Satu Dragon Lord liar tidak perlu hidup.",
    speaker: "Kaelgor",
    nextScene: 'ch5_scene4_alt',
    chapter: 5
  },
  ch5_scene4: {
    id: 'ch5_scene4',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/valtherion.png',
    characterPosition: 'center',
    dialogue: "Lunaria memiliki poin. Aku akan memberimu kesempatan, Dragon Lord. Buktikan kesetiaanmu kepada takhta. Atau... hadapi konsekuensinya.",
    speaker: "Valtherion",
    nextScene: 'ch5_scene5',
    chapter: 5
  },
  ch5_scene4_alt: {
    id: 'ch5_scene4_alt',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Sebelum Kaelgor bisa menyerang, sebuah suara memecah keheningan. Sinta melangkah maju, membelaku.",
    speaker: "Narrator",
    nextScene: 'ch5_scene5_alt',
    chapter: 5
  },
  ch5_scene5: {
    id: 'ch5_scene5',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Aku menatap Emperor, menyadari bahwa ini adalah ujian. Bukan hanya untuk kesetiaanku, tapi untuk menentukan siapa aku sebenarnya.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch5_choice1',
        text: "Terima tawaran Emperor sementara",
        nextScene: 'ch6_scene1',
        affectionChange: 0,
        dragonPowerChange: 5
      },
      {
        id: 'ch5_choice2',
        text: "Tolak dan tantang otoritasnya",
        nextScene: 'ch6_scene1_alt',
        affectionChange: -10,
        dragonPowerChange: 20
      }
    ],
    chapter: 5
  },
  ch5_scene5_alt: {
    id: 'ch5_scene5_alt',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'left',
    dialogue: "Yang Mulia, Dragon Lord ini berada di bawah perlindungan kuil. Menyerangnya berarti menantang otoritas spiritual kerajaan.",
    speaker: "Sinta",
    nextScene: 'ch5_scene6',
    chapter: 5
  },
  ch5_scene6: {
    id: 'ch5_scene6',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/valtherion.png',
    characterPosition: 'center',
    dialogue: "*tertawa* Berani sekali, Priestess. Tapi kau menyentuh poin yang valid. Baiklah, Dragon Lord. Kau hidup untuk hari ini. Tapi ingat, aku mengawasimu.",
    speaker: "Valtherion",
    nextScene: 'ch6_scene1',
    chapter: 5,
    cg: '/images/cg/cg_coup.jpg'
  },

  // CHAPTER 6: PERBURUAN MANUSIA SUCI
  ch6_scene1: {
    id: 'ch6_scene1',
    background: '/images/backgrounds/bg_garden.jpg',
    dialogue: "Beberapa hari kemudian, berita buruk datang. Council of Dragon Thrones telah memutuskan bahwa kontrak Sinta dengan roh naga adalah terlarang. Dia menjadi buronan.",
    speaker: "Narrator",
    nextScene: 'ch6_scene2',
    chapter: 6
  },
  ch6_scene2: {
    id: 'ch6_scene2',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'center',
    dialogue: "Aku sudah menduga ini akan terjadi. Kontrakku... itu adalah satu-satunya cara untuk menyelamatkan desaku dari kehancuran. Tapi sekarang, aku dianggap pengkhianat.",
    speaker: "Sinta",
    nextScene: 'ch6_scene3',
    chapter: 6
  },
  ch6_scene3: {
    id: 'ch6_scene3',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'left',
    dialogue: "Aku tidak akan membiarkan mereka mengambilmu. Kau telah membantuku, sekarang giliranku untuk membalasnya.",
    speaker: "Rifky",
    nextScene: 'ch6_scene4',
    chapter: 6
  },
  ch6_scene4: {
    id: 'ch6_scene4',
    background: '/images/backgrounds/bg_city.jpg',
    character: '/images/characters/azrion.png',
    characterPosition: 'right',
    dialogue: "Tidak ada yang bisa melarikan diri dari keadilan Council. Serahkan Priestess itu, atau kau akan mati bersamanya, Dragon Lord.",
    speaker: "Azrion",
    nextScene: 'ch6_scene5',
    chapter: 6
  },
  ch6_scene5: {
    id: 'ch6_scene5',
    background: '/images/backgrounds/bg_city.jpg',
    dialogue: "Azrion, Dragon Hunter legendaris, menghalangi jalan kami. Dia adalah pembunuh naga paling berbahaya di seluruh kerajaan.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch6_choice1',
        text: "Lawan Azrion untuk melindungi Sinta",
        nextScene: 'ch7_scene1',
        affectionChange: 20,
        dragonPowerChange: 10
      },
      {
        id: 'ch6_choice2',
        text: "Coba negosiasi untuk keselamatan Sinta",
        nextScene: 'ch7_scene1_alt',
        affectionChange: 10,
        dragonPowerChange: 0
      }
    ],
    chapter: 6
  },

  // CHAPTER 7: SEGEL NAGA KIAMAT
  ch7_scene1: {
    id: 'ch7_scene1',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Pertarungan dengan Azrion melelahkan, tapi kami berhasil melarikan diri. Tapi saat kami beristirahat, tanah mulai bergetar. Sesuatu yang besar... sedang bangun.",
    speaker: "Narrator",
    nextScene: 'ch7_scene2',
    chapter: 7
  },
  ch7_scene2: {
    id: 'ch7_scene2',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/selmira.png',
    characterPosition: 'right',
    dialogue: "Maldrake... Segelnya mulai lemah. Naga Kiamat akan bangkit, dan dunia ini akan berakhir!",
    speaker: "Selmira",
    nextScene: 'ch7_scene3',
    chapter: 7
  },
  ch7_scene3: {
    id: 'ch7_scene3',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Selmira, Oracle Kerajaan, muncul dari bayang-bayang. Matanya yang buta melihat sesuatu yang tidak bisa kita lihat.",
    speaker: "Narrator",
    nextScene: 'ch7_scene4',
    chapter: 7
  },
  ch7_scene4: {
    id: 'ch7_scene4',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/selmira.png',
    characterPosition: 'right',
    dialogue: "Hanya ada satu cara untuk menghentikannya. Dragon Lord harus mengorbankan dirinya untuk memperkuat segel. Atau... melepaskan kekuatan penuhnya dan berharap bisa mengalahkan Maldrake.",
    speaker: "Selmira",
    nextScene: 'ch7_scene5',
    chapter: 7
  },
  ch7_scene5: {
    id: 'ch7_scene5',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'left',
    dialogue: "Rifky... apapun yang kau pilih, aku akan bersamamu. Kontrakku dengan roh naga... mungkin bisa membantu.",
    speaker: "Sinta",
    nextScene: 'ch7_scene6',
    chapter: 7
  },
  ch7_scene6: {
    id: 'ch7_scene6',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Di kejauhan, sebuah gunung mulai retak. Sayap hitam yang sangat besar terbentang, menutupi langit. Maldrake telah bangun.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch7_choice1',
        text: "Bersiap untuk pertarungan hidup dan mati",
        nextScene: 'ch8_scene1',
        affectionChange: 10,
        dragonPowerChange: 15
      },
      {
        id: 'ch7_choice2',
        text: "Cari cara untuk memperkuat segel",
        nextScene: 'ch8_scene1_alt',
        affectionChange: 15,
        dragonPowerChange: 5
      }
    ],
    chapter: 7,
    cg: '/images/cg/cg_maldrake.jpg'
  },

  // CHAPTER 8: TRANSFORMASI DRAGON LORD
  ch8_scene1: {
    id: 'ch8_scene1',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Aku merasakannya. Api purba di dalam diriku melonjak, menuntut untuk dilepaskan. Ini adalah momen kebenaran. Aku bisa merasakan sesuatu yang lebih dalam, sesuatu yang tidur di dalam darahku.",
    speaker: "Narrator",
    nextScene: 'ch8_scene2',
    chapter: 8
  },
  ch8_scene2: {
    id: 'ch8_scene2',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'center',
    dialogue: "Aku adalah Dragon Lord! Pewaris api purba! *tubuhnya dikelilingi api hitam dan merah* Aku tidak akan mundur!",
    speaker: "Rifky",
    nextScene: 'ch8_scene3',
    chapter: 8
  },
  ch8_scene3: {
    id: 'ch8_scene3',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Transformasi dimulai. Sisik menutupi tubuhku, sayap melesat dari punggungku, dan mataku terbakar dengan api keemasan. Aku telah menjadi Dragon Lord sejati.",
    speaker: "Narrator",
    nextScene: 'ch8_scene4',
    chapter: 8,
    cg: '/images/cg/cg_transformation.jpg'
  },
  ch8_scene4: {
    id: 'ch8_scene4',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/maldrake.png',
    characterPosition: 'center',
    dialogue: "*suara seperti guntur* Dragon Lord muda... kau berani menantangku? Aku adalah kehancuran dunia. Aku adalah akhir dari segalanya!",
    speaker: "Maldrake",
    nextScene: 'ch8_scene5',
    chapter: 8
  },
  ch8_scene5: {
    id: 'ch8_scene5',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Pertarungan antara dua Dragon Lord dimulai. Api bertemu kehancuran, cahaya bertemu kegelapan. Dunia berguncang di bawah kekuatan kami.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch8_choice1',
        text: "Gunakan kekuatan penuh meski berisiko kehilangan kendali",
        nextScene: 'ch9_scene1',
        affectionChange: 0,
        dragonPowerChange: 25
      },
      {
        id: 'ch8_choice2',
        text: "Bertarung dengan hati-hati, lindungi yang kamu cintai",
        nextScene: 'ch9_scene1_alt',
        affectionChange: 15,
        dragonPowerChange: 10
      }
    ],
    chapter: 8
  },

  // CHAPTER 9: DRAGON WAR
  ch9_scene1: {
    id: 'ch9_scene1',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Pertarungan dengan Maldrake telah membuka sesuatu yang tidak bisa ditutup lagi. Kerajaan terbelah - beberapa mendukungku sebagai Dragon Lord baru, yang lain melihatku sebagai ancaman.",
    speaker: "Narrator",
    nextScene: 'ch9_scene2',
    chapter: 9
  },
  ch9_scene2: {
    id: 'ch9_scene2',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/valtherion.png',
    characterPosition: 'left',
    dialogue: "Kau terlalu berbahaya untuk dibiarkan hidup, Dragon Lord! Kaelgor, Seraphyne, hancurkan dia!",
    speaker: "Valtherion",
    nextScene: 'ch9_scene3',
    chapter: 9
  },
  ch9_scene3: {
    id: 'ch9_scene3',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/varkon.png',
    characterPosition: 'right',
    dialogue: "Aku akan berdiri di sisi Dragon Lord yang sejati! Yang Mulia Valtherion, kau telah menjadi tiran!",
    speaker: "Varkon",
    nextScene: 'ch9_scene4',
    chapter: 9
  },
  ch9_scene4: {
    id: 'ch9_scene4',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Perang saudara meletus. Dragon melawan dragon, api melawan api. Draconis Empire terbakar dalam perang saudara yang akan menentukan takdir semua ras.",
    speaker: "Narrator",
    nextScene: 'ch9_scene5',
    chapter: 9,
    cg: '/images/cg/cg_war.jpg'
  },
  ch9_scene5: {
    id: 'ch9_scene5',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Rifky, lihatlah! Maldrake menggunakan kekacauan ini untuk semakin lemah! Kita harus menghentikan perang ini!",
    speaker: "Sinta",
    nextScene: 'ch9_scene6',
    chapter: 9
  },
  ch9_scene6: {
    id: 'ch9_scene6',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Sinta benar. Tapi bagaimana? Bagaimana aku bisa menghentikan perang saudara sambil juga melawan Maldrake?",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch9_choice1',
        text: "Tantang Valtherion dalam duel tunggal",
        nextScene: 'ch10_scene1',
        affectionChange: 5,
        dragonPowerChange: 15
      },
      {
        id: 'ch9_choice2',
        text: "Cari cara untuk menyatukan semua pihak melawan Maldrake",
        nextScene: 'ch10_scene1_alt',
        affectionChange: 20,
        dragonPowerChange: 5
      }
    ],
    chapter: 9
  },

  // CHAPTER 10: CINTA TERLARANG
  ch10_scene1: {
    id: 'ch10_scene1',
    background: '/images/backgrounds/bg_garden.jpg',
    dialogue: "Di tengah kekacauan perang, aku dan Sinta menemukan momen kedamaian. Taman rahasia kami masih berdiri, terlindungi dari kehancuran di luar.",
    speaker: "Narrator",
    nextScene: 'ch10_scene2',
    chapter: 10
  },
  ch10_scene2: {
    id: 'ch10_scene2',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Rifky... aku tahu ini bukan waktu yang tepat. Tapi aku tidak tahu berapa lama lagi kita akan memiliki kesempatan ini. Aku... aku mencintaimu.",
    speaker: "Sinta",
    nextScene: 'ch10_scene3',
    chapter: 10
  },
  ch10_scene3: {
    id: 'ch10_scene3',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/rifky.png',
    characterPosition: 'left',
    dialogue: "Sinta... kau tahu ini terlarang. Cinta antara naga dan non-naga adalah kelemahan terbesar. Tapi... aku juga mencintaimu. Sejak pertama kali aku melihatmu.",
    speaker: "Rifky",
    nextScene: 'ch10_scene4',
    chapter: 10
  },
  ch10_scene4: {
    id: 'ch10_scene4',
    background: '/images/backgrounds/bg_garden.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Kontrakku dengan roh naga... aku bisa menggunakannya untuk membantumu. Tapi itu berarti... aku akan kehilangan kemanusiaanku sedikit demi sedikit.",
    speaker: "Sinta",
    nextScene: 'ch10_scene5',
    chapter: 10
  },
  ch10_scene5: {
    id: 'ch10_scene5',
    background: '/images/backgrounds/bg_garden.jpg',
    dialogue: "Cinta kami adalah kekuatan, tapi juga kelemahan. Pilihan ini akan menentukan segalanya.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch10_choice1',
        text: "Terima cinta Sinta dan gunakan kekuatannya",
        nextScene: 'ch11_scene1',
        affectionChange: 30,
        dragonPowerChange: 20
      },
      {
        id: 'ch10_choice2',
        text: "Tolak untuk melindungi Sinta dari konsekuensi",
        nextScene: 'ch11_scene1_alt',
        affectionChange: 10,
        dragonPowerChange: 10
      }
    ],
    chapter: 10
  },

  // CHAPTER 11: PILIHAN TAKDIR
  ch11_scene1: {
    id: 'ch11_scene1',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Maldrake telah sepenuhnya bangkit. Dunia berada di ambang kehancuran. Dan sekarang, aku berdiri di depan pilihan terakhir.",
    speaker: "Narrator",
    nextScene: 'ch11_scene2',
    chapter: 11
  },
  ch11_scene2: {
    id: 'ch11_scene2',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/dravex.png',
    characterPosition: 'right',
    dialogue: "Dragon Lord muda, hanya ada dua jalan. Naik ke takhta sebagai Raja Naga Absolut, gunakan kekuatan tak terbatas untuk mengendalikan dunia. Atau... lepaskan kendali dan menjadi sesuatu yang lebih besar, atau lebih buruk.",
    speaker: "Dravex",
    nextScene: 'ch11_scene3',
    chapter: 11
  },
  ch11_scene3: {
    id: 'ch11_scene3',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'left',
    dialogue: "Rifky, apapun yang kau pilih, aku akan bersamamu. Tapi ingat... cintamu adalah yang membuatmu manusia. Jangan pernah melupakan itu.",
    speaker: "Sinta",
    nextScene: 'ch11_scene4',
    chapter: 11
  },
  ch11_scene4: {
    id: 'ch11_scene4',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Kekuatanku telah mencapai puncaknya. Aku bisa merasakan sesuatu yang lebih besar di dalam diriku. Sesuatu yang purba, sesuatu yang... ilahi.",
    speaker: "Narrator",
    nextScene: 'ch11_scene5',
    chapter: 11
  },
  ch11_scene5: {
    id: 'ch11_scene5',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/maldrake.png',
    characterPosition: 'center',
    dialogue: "Waktunya telah tiba, Dragon Lord. Bergabunglah dengan kehancuran, atau menjadi bagian dari solusi yang sia-sia. Dunia ini akan berakhir, satu cara atau lainnya!",
    speaker: "Maldrake",
    nextScene: 'ch11_scene6',
    chapter: 11
  },
  ch11_scene6: {
    id: 'ch11_scene6',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Ini adalah momen kebenaran. Pilihan yang akan menentukan takdir Draconis Realm untuk selamanya.",
    speaker: "Narrator",
    choices: [
      {
        id: 'ch11_choice1',
        text: "Kendalikan kekuatanmu dan jadi Raja Naga",
        nextScene: 'ending_choice',
        affectionChange: 10,
        dragonPowerChange: 30
      },
      {
        id: 'ch11_choice2',
        text: "Lepaskan kendali dan hadapi konsekuensi",
        nextScene: 'ending_choice_alt',
        affectionChange: 20,
        dragonPowerChange: 50
      }
    ],
    chapter: 11
  },

  // ENDING CHOICES
  ending_choice: {
    id: 'ending_choice',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Kekuatanku melonjak melampaui batas. Aku bisa merasakan seluruh kerajaan di bawah kendaliku. Tapi ada harganya.",
    speaker: "Narrator",
    nextScene: 'ending_1',
    chapter: 12
  },
  ending_choice_alt: {
    id: 'ending_choice_alt',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Api di dalam diriku melonjak tak terkendali. Aku merasakan diriku berubah, menjadi sesuatu yang lebih besar, tapi juga lebih mengerikan.",
    speaker: "Narrator",
    nextScene: 'ending_2',
    chapter: 12
  },

  // ENDING 1: DRAGON KING ASCENSION
  ending_1: {
    id: 'ending_1',
    background: '/images/backgrounds/bg_throne.jpg',
    dialogue: "Aku telah menjadi Raja Naga Absolut. Kekuatanku tak terbatas, takhta ku tak terbantahkan. Maldrake telah dikalahkan, perang telah berakhir.",
    speaker: "Narrator",
    nextScene: 'ending_1_final',
    chapter: 12,
    cg: '/images/cg/cg_ending1.jpg'
  },
  ending_1_final: {
    id: 'ending_1_final',
    background: '/images/backgrounds/bg_throne.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Rifky... aku bersamamu. Meski aku mulai kehilangan diriku, meski sisik mulai menutupi tubuhku, aku akan selalu bersamamu. Cintaku... adalah milikmu.",
    speaker: "Sinta",
    nextScene: 'credits',
    chapter: 12
  },

  // ENDING 2: DRAGON APOCALYPSE
  ending_2: {
    id: 'ending_2',
    background: '/images/backgrounds/bg_battlefield.jpg',
    dialogue: "Aku telah kehilangan kendali. Api purba telah mengonsumsi diriku, mengubahku menjadi Naga Kiamat yang baru. Dunia Draconis hancur di bawah api kehancuranku.",
    speaker: "Narrator",
    nextScene: 'ending_2_final',
    chapter: 12,
    cg: '/images/cg/cg_ending2.jpg'
  },
  ending_2_final: {
    id: 'ending_2_final',
    background: '/images/backgrounds/bg_battlefield.jpg',
    character: '/images/characters/sinta.png',
    characterPosition: 'right',
    dialogue: "Rifky... dengarkan aku. Aku tahu kau masih ada di sana. Cintaku... cintaku akan menyelamatkanmu. Atau aku akan mati bersamamu.",
    speaker: "Sinta",
    nextScene: 'credits',
    chapter: 12
  },

  // CREDITS
  credits: {
    id: 'credits',
    background: '/images/backgrounds/bg_landing.jpg',
    dialogue: "Terima kasih telah memainkan DRACONIS: Cinta Terlarang di Kerajaan Naga. Takdir dunia ini ditentukan oleh pilihanmu. Apakah kau puas dengan ending yang kau dapatkan?",
    speaker: "Narrator",
    chapter: 12
  }
};

// Character data
export const characters = [
  {
    id: 'rifky',
    name: 'Rifky',
    title: 'Half Dragon Lord',
    description: 'Makhluk misterius yang terbangun di Draconis Realm tanpa ingatan masa lalu. Memiliki kekuatan api naga purba dan potensi menjadi Dragon Lord sejati.',
    image: '/images/characters/rifky.png'
  },
  {
    id: 'sinta',
    name: 'Sinta',
    title: 'Dragon Priestess',
    description: 'Manusia suci yang terikat kontrak terlarang dengan roh naga cahaya. Memiliki kekuatan sihir cahaya dan penyembuhan. Lembut tapi berani.',
    image: '/images/characters/sinta.png'
  },
  {
    id: 'valtherion',
    name: 'Valtherion',
    title: 'Dragon Emperor',
    description: 'Kaisar Naga yang memerintah Draconis Empire dengan tangan besi. Kekuatannya tak terbantahkan, tapi kebijaksanaannya dipertanyakan.',
    image: '/images/characters/valtherion.png'
  },
  {
    id: 'seraphyne',
    name: 'Seraphyne',
    title: 'Fire Dragon General',
    description: 'Jenderal Naga Api yang setia kepada takhta. Pejuang tangguh dengan temperamen yang sepanas apinya.',
    image: '/images/characters/seraphyne.png'
  },
  {
    id: 'kaelgor',
    name: 'Kaelgor',
    title: 'War Dragon',
    description: 'Panglima Perang Naga yang haus akan pertempuran. Tidak mengenal belas kasihan di medan perang.',
    image: '/images/characters/kaelgor.png'
  },
  {
    id: 'lunaria',
    name: 'Lunaria',
    title: 'Blood Mage',
    description: 'Penyihir darah yang menggunakan darah naga sebagai sumber sihir. Misterius, berbahaya, dan selalu punya rencana tersendiri.',
    image: '/images/characters/lunaria.png'
  },
  {
    id: 'azrion',
    name: 'Azrion',
    title: 'Dragon Hunter',
    description: 'Pemburu naga legendaris yang telah memburu ratusan naga selama hidupnya. Tidak pernah gagal dalam misinya.',
    image: '/images/characters/azrion.png'
  },
  {
    id: 'maldrake',
    name: 'Maldrake',
    title: 'Apocalypse Dragon',
    description: 'Naga Kiamat Purba yang ditakdirkan untuk mengakhiri dunia. Kekuatannya melampaui pemahaman makhluk biasa.',
    image: '/images/characters/maldrake.png'
  },
  {
    id: 'varkon',
    name: 'Varkon',
    title: 'Dragon Knight',
    description: 'Kesatria naga muda yang berpegang teguh pada kehormatan dan keadilan. Salah satu dari sedikit yang berani melawan tiran.',
    image: '/images/characters/varkon.png'
  },
  {
    id: 'nythera',
    name: 'Nythera',
    title: 'Shadow Dragon',
    description: 'Naga bayangan yang beroperasi dari kegelapan. Mematikan dan tak terlihat sampai terlambat.',
    image: '/images/characters/nythera.png'
  },
  {
    id: 'dravex',
    name: 'Dravex',
    title: 'Ancient Flame Dragon',
    description: 'Naga api kuno yang telah hidup selama ribuan tahun. Penjaga pengetahuan dan kebijaksanaan purba.',
    image: '/images/characters/dravex.png'
  },
  {
    id: 'selmira',
    name: 'Selmira',
    title: 'Dragon Oracle',
    description: 'Oracle kerajaan yang bisa melihat masa depan. Kebutaannya adalah harga untuk penglihatan mistisnya.',
    image: '/images/characters/selmira.png'
  },
  {
    id: 'arcthel',
    name: 'Arcthel',
    title: 'Light Dragon Guardian',
    description: 'Penjaga naga cahaya yang melindungi yang lemah. Kebenaran dan keadilan adalah pedoman hidupnya.',
    image: '/images/characters/arcthel.png'
  },
  {
    id: 'kaedros',
    name: 'Kaedros',
    title: 'Arcane Dragon Mage',
    description: 'Penyihir naga misterius yang menguasai sihir tingkat tinggi. Lebih tertarik pada pengetahuan daripada konflik.',
    image: '/images/characters/kaedros.png'
  },
  {
    id: 'lumira',
    name: 'Lumira',
    title: 'Spirit Dragon',
    description: 'Naga roh yang berada di antara dunia hidup dan mati. Membawa pesan dari alam baka.',
    image: '/images/characters/lumira.png'
  }
];

// CG Gallery data
export const cgGallery = [
  { id: 'cg_awakening', title: 'Kebangkitan Rifky', image: '/images/cg/cg_awakening.jpg' },
  { id: 'cg_meeting', title: 'Pertemuan Terlarang', image: '/images/cg/cg_meeting.jpg' },
  { id: 'cg_city', title: 'Kota Naga', image: '/images/cg/cg_city.jpg' },
  { id: 'cg_battle', title: 'Pertempuran Naga', image: '/images/cg/cg_battle.jpg' },
  { id: 'cg_seal', title: 'Segel Cahaya', image: '/images/cg/cg_seal.jpg' },
  { id: 'cg_coup', title: 'Kudeta Dragon Throne', image: '/images/cg/cg_coup.jpg' },
  { id: 'cg_maldrake', title: 'Kebangkitan Maldrake', image: '/images/cg/cg_maldrake.jpg' },
  { id: 'cg_transformation', title: 'Transformasi Dragon Lord', image: '/images/cg/cg_transformation.jpg' },
  { id: 'cg_war', title: 'Perang Naga', image: '/images/cg/cg_war.jpg' },
  { id: 'cg_ending1', title: 'Ending: Dragon King', image: '/images/cg/cg_ending1.jpg' },
  { id: 'cg_ending2', title: 'Ending: Apocalypse', image: '/images/cg/cg_ending2.jpg' }
];

// Endings data
export const endings = [
  {
    id: 'ending_1',
    title: 'Dragon King Ascension',
    description: 'Rifky menjadi Raja Naga Absolut. Sinta hidup bersamanya, tapi perlahan kehilangan kemanusiaannya. Kekuatan memiliki harganya.',
    image: '/images/cg/cg_ending1.jpg',
    condition: 'Dragon Power >= 100'
  },
  {
    id: 'ending_2',
    title: 'Dragon Apocalypse',
    description: 'Rifky kehilangan kendali dan menjadi Naga Kiamat. Dunia Draconis hancur. Sinta memilih menghentikannya atau mati bersama.',
    image: '/images/cg/cg_ending2.jpg',
    condition: 'Dragon Power >= 150 dan Affection < 80'
  }
];

// World lore data
export const worldLore = [
  {
    id: 'dragon_lords',
    title: 'Dragon Lords',
    content: 'Penguasa tertinggi dunia naga. Mereka memiliki kemampuan manipulasi api primordial, transformasi naga sejati, dan pengendalian cuaca. Mereka membentuk Council of Dragon Thrones untuk memerintah kerajaan.'
  },
  {
    id: 'ancient_dragons',
    title: 'Ancient Dragons',
    content: 'Naga murni kuno dengan tubuh raksasa dan kekuatan destruktif. Sisik mereka berwarna sesuai elemen, sayap mereka raksasa, dan mata mereka bercahaya dengan kekuatan purba.'
  },
  {
    id: 'dragonkin',
    title: 'Dragonkin',
    content: 'Makhluk setengah naga dan humanoid. Mereka memiliki tanduk naga, sisik di tubuh, dan kadang ekor atau sayap kecil. Mereka adalah tulang punggung masyarakat Draconis.'
  },
  {
    id: 'blood_mages',
    title: 'Blood Mages',
    content: 'Penyihir yang menggunakan darah naga sebagai sumber sihir. Kekuatan mereka besar tapi berbahaya, karena darah naga bisa mengonsumsi penggunanya.'
  },
  {
    id: 'fallen_dragons',
    title: 'Fallen Dragons',
    content: 'Naga yang terkutuk dan kehilangan kehormatan, berubah menjadi monster kehancuran. Mereka dikejar dan diburu oleh semua ras.'
  }
];
