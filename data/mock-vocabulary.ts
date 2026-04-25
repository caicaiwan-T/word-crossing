import type { VocabItem } from "@/types/word-crossing";

// Three groups of ten words. The group index (0, 1, 2) maps to the river row.
// Row 0 is closest to the Start shore, row 2 is closest to the Goal shore.
export const wordGroups: VocabItem[][] = [
  [
    { id: "apple", word: "apple", chinese: "苹果", partial: "a_ple" },
    { id: "many", word: "many", chinese: "许多", partial: "ma_y" },
    { id: "happy", word: "happy", chinese: "开心", partial: "ha_py" },
    { id: "water", word: "water", chinese: "水", partial: "wa_er" },
    { id: "music", word: "music", chinese: "音乐", partial: "mu_ic" },
    { id: "house", word: "house", chinese: "房子", partial: "ho_se" },
    { id: "river", word: "river", chinese: "河流", partial: "ri_er" },
    { id: "color", word: "color", chinese: "颜色", partial: "co_or" },
    { id: "lemon", word: "lemon", chinese: "柠檬", partial: "le_on" },
    { id: "candy", word: "candy", chinese: "糖果", partial: "ca_dy" },
  ],
  [
    { id: "toy", word: "toy", chinese: "玩具", partial: "t_y" },
    { id: "under", word: "under", chinese: "在下面", partial: "un_er" },
    { id: "sleep", word: "sleep", chinese: "睡觉", partial: "sl_ep" },
    { id: "tiger", word: "tiger", chinese: "老虎", partial: "ti_er" },
    { id: "bread", word: "bread", chinese: "面包", partial: "br_ad" },
    { id: "smile", word: "smile", chinese: "微笑", partial: "sm_le" },
    { id: "green", word: "green", chinese: "绿色", partial: "gr_en" },
    { id: "cloud", word: "cloud", chinese: "云", partial: "cl_ud" },
    { id: "plant", word: "plant", chinese: "植物", partial: "pl_nt" },
    { id: "stone", word: "stone", chinese: "石头", partial: "st_ne" },
  ],
  [
    { id: "thank", word: "thank", chinese: "谢谢", partial: "tha_k" },
    { id: "dream", word: "dream", chinese: "梦想", partial: "dre_m" },
    { id: "light", word: "light", chinese: "光", partial: "lig_t" },
    { id: "brave", word: "brave", chinese: "勇敢", partial: "bra_e" },
    { id: "sweet", word: "sweet", chinese: "甜的", partial: "swe_t" },
    { id: "ocean", word: "ocean", chinese: "海洋", partial: "oce_n" },
    { id: "quiet", word: "quiet", chinese: "安静", partial: "qui_t" },
    { id: "mango", word: "mango", chinese: "芒果", partial: "man_o" },
    { id: "peach", word: "peach", chinese: "桃子", partial: "pea_h" },
    { id: "honey", word: "honey", chinese: "蜂蜜", partial: "hon_y" },
  ],
];

export const goalWord: VocabItem = {
  id: "cross",
  word: "cross",
  chinese: "穿越",
  partial: "cr_ss",
};

export const mockVocabulary: VocabItem[] = [...wordGroups.flat(), goalWord];
