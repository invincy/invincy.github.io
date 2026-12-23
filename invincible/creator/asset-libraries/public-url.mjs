// Old saved projects keep their original metadata. Resolve only the 19 verified
// URLs in the Panipat illustration manifest at display and preflight time.
const prefix = new URL('/invincy/invincible/eb7476ee7a49d2a3cf8b8b32f3222364b3a4d536/', 'https://raw.githubusercontent.com').href;
const base = 'https://invincy.github.io/invincible/';
const reviewed = new Set([
  "creator/history-data/panipat/Panipat_Commanders/1526_Babur.png",
  "creator/history-data/panipat/Panipat_Commanders/1526_Ibrahim_Lodi.png",
  "creator/history-data/panipat/Panipat_Commanders/1556_Bairam_Khan.png",
  "creator/history-data/panipat/Panipat_Commanders/1556_Hemu.png",
  "creator/history-data/panipat/Panipat_Commanders/1761_Ahmad_Shah_Abdali_v2.png",
  "creator/history-data/panipat/Panipat_Commanders/1761_Sadashivrao_Bhau.png",
  "creator/history-data/panipat/Historical_Army_Assets/Infantry/infantry_sword.png",
  "creator/history-data/panipat/Historical_Army_Assets/Infantry/infantry_shield.png",
  "creator/history-data/panipat/Historical_Army_Assets/Infantry/infantry_spear.png",
  "creator/history-data/panipat/Historical_Army_Assets/Infantry/archer.png",
  "creator/history-data/panipat/Historical_Army_Assets/Infantry/matchlock.png",
  "creator/history-data/panipat/Historical_Army_Assets/Cavalry/cavalry_sword.png",
  "creator/history-data/panipat/Historical_Army_Assets/Cavalry/cavalry_lancer.png",
  "creator/history-data/panipat/Historical_Army_Assets/Cavalry/cavalry_archer.png",
  "creator/history-data/panipat/Historical_Army_Assets/Elephants/war_elephant.png",
  "creator/history-data/panipat/Historical_Army_Assets/Elephants/command_elephant.png",
  "creator/history-data/panipat/Historical_Army_Assets/Artillery/field_cannon.png",
  "creator/history-data/panipat/Historical_Army_Assets/Artillery/heavy_cannon.png",
  "creator/history-data/panipat/Historical_Army_Assets/Artillery/camel_zamburak.png"
]);
export function publicAssetUrl(url) {
 if (typeof url !== 'string' || !url.startsWith(prefix)) return url;
 const file=url.slice(prefix.length);
 return reviewed.has(file) ? base + file : url;
}
