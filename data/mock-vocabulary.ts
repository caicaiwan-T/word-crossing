import type { VocabItem } from "@/types/word-crossing";

// Three groups of ten words. The group index (0, 1, 2) maps to the river row.
// Row 0 is closest to the Start shore, row 2 is closest to the Goal shore.
export const wordGroups: VocabItem[][] = [
  [
    {
      id: "apple",
      word: "apple",
      partial: "a_ple",
      translations: { chinese: "苹果", german: "Apfel", french: "pomme" },
    },
    {
      id: "many",
      word: "many",
      partial: "ma_y",
      translations: { chinese: "许多", german: "viele", french: "beaucoup" },
    },
    {
      id: "happy",
      word: "happy",
      partial: "ha_py",
      translations: { chinese: "开心", german: "glücklich", french: "heureux" },
    },
    {
      id: "water",
      word: "water",
      partial: "wa_er",
      translations: { chinese: "水", german: "Wasser", french: "eau" },
    },
    {
      id: "music",
      word: "music",
      partial: "mu_ic",
      translations: { chinese: "音乐", german: "Musik", french: "musique" },
    },
    {
      id: "house",
      word: "house",
      partial: "ho_se",
      translations: { chinese: "房子", german: "Haus", french: "maison" },
    },
    {
      id: "river",
      word: "river",
      partial: "ri_er",
      translations: { chinese: "河流", german: "Fluss", french: "rivière" },
    },
    {
      id: "color",
      word: "color",
      partial: "co_or",
      translations: { chinese: "颜色", german: "Farbe", french: "couleur" },
    },
    {
      id: "lemon",
      word: "lemon",
      partial: "le_on",
      translations: { chinese: "柠檬", german: "Zitrone", french: "citron" },
    },
    {
      id: "candy",
      word: "candy",
      partial: "ca_dy",
      translations: { chinese: "糖果", german: "Bonbon", french: "bonbon" },
    },
  ],
  [
    {
      id: "toy",
      word: "toy",
      partial: "t_y",
      translations: { chinese: "玩具", german: "Spielzeug", french: "jouet" },
    },
    {
      id: "under",
      word: "under",
      partial: "un_er",
      translations: { chinese: "在下面", german: "unter", french: "sous" },
    },
    {
      id: "sleep",
      word: "sleep",
      partial: "sl_ep",
      translations: { chinese: "睡觉", german: "schlafen", french: "dormir" },
    },
    {
      id: "tiger",
      word: "tiger",
      partial: "ti_er",
      translations: { chinese: "老虎", german: "Tiger", french: "tigre" },
    },
    {
      id: "bread",
      word: "bread",
      partial: "br_ad",
      translations: { chinese: "面包", german: "Brot", french: "pain" },
    },
    {
      id: "smile",
      word: "smile",
      partial: "sm_le",
      translations: { chinese: "微笑", german: "Lächeln", french: "sourire" },
    },
    {
      id: "green",
      word: "green",
      partial: "gr_en",
      translations: { chinese: "绿色", german: "grün", french: "vert" },
    },
    {
      id: "cloud",
      word: "cloud",
      partial: "cl_ud",
      translations: { chinese: "云", german: "Wolke", french: "nuage" },
    },
    {
      id: "plant",
      word: "plant",
      partial: "pl_nt",
      translations: { chinese: "植物", german: "Pflanze", french: "plante" },
    },
    {
      id: "stone",
      word: "stone",
      partial: "st_ne",
      translations: { chinese: "石头", german: "Stein", french: "pierre" },
    },
  ],
  [
    {
      id: "thank",
      word: "thank",
      partial: "tha_k",
      translations: { chinese: "谢谢", german: "danken", french: "remercier" },
    },
    {
      id: "dream",
      word: "dream",
      partial: "dre_m",
      translations: { chinese: "梦想", german: "Traum", french: "rêve" },
    },
    {
      id: "light",
      word: "light",
      partial: "lig_t",
      translations: { chinese: "光", german: "Licht", french: "lumière" },
    },
    {
      id: "brave",
      word: "brave",
      partial: "bra_e",
      translations: { chinese: "勇敢", german: "mutig", french: "courageux" },
    },
    {
      id: "sweet",
      word: "sweet",
      partial: "swe_t",
      translations: { chinese: "甜的", german: "süß", french: "sucré" },
    },
    {
      id: "ocean",
      word: "ocean",
      partial: "oce_n",
      translations: { chinese: "海洋", german: "Ozean", french: "océan" },
    },
    {
      id: "quiet",
      word: "quiet",
      partial: "qui_t",
      translations: { chinese: "安静", german: "ruhig", french: "calme" },
    },
    {
      id: "mango",
      word: "mango",
      partial: "man_o",
      translations: { chinese: "芒果", german: "Mango", french: "mangue" },
    },
    {
      id: "peach",
      word: "peach",
      partial: "pea_h",
      translations: { chinese: "桃子", german: "Pfirsich", french: "pêche" },
    },
    {
      id: "honey",
      word: "honey",
      partial: "hon_y",
      translations: { chinese: "蜂蜜", german: "Honig", french: "miel" },
    },
  ],
];

export const goalWord: VocabItem = {
  id: "cross",
  word: "cross",
  partial: "cr_ss",
  translations: { chinese: "穿越", german: "überqueren", french: "traverser" },
};

export const mockVocabulary: VocabItem[] = [...wordGroups.flat(), goalWord];
