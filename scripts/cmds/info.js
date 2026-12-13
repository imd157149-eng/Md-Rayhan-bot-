const moment = require("moment-timezone");

// ===== 🔒 LOCK SYSTEM - এইটা বদলালে চলবে না, তাই হাত দিই নাই =====
const OWNER_ID = "61595569885369";
const OWNER_NAME = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const LOCK_AUTHOR = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";

module.exports = {
  config: {
    name: "info",
    version: "2.5.3",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    role: 0,
    countDown: 20,
    shortDescription: { en: "Owner & bot information - JUI BOT" },
    longDescription: { en: "Show detailed information about the bot, owner, uptime and socials - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴" },
    category: "owner",
    guide: { en: "{pn}" }
  },
  onStart: async function ({ message }) {
    // 🔒 Author lock - এইটা বদলালে চলবে না
    if (this.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;
    if (LOCK_AUTHOR !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;

    // ===== সব চেঞ্জ করা - ফারহানের কিছুই নাই =====
    const ownerName = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
    const ownerAge = "18+";
    const ownerFB = "https://m.me/61595569885369";
    const ownerNumber = "Hidden";
    const status = "Active";

    // BOT INFO - সব চেঞ্জ
    const botName = global.GoatBot?.config?.nickNameBot || "JUI BOT";
    const prefix = global.GoatBot?.config?.prefix || ".";
    const totalCommands = global.GoatBot?.commands?.size || 0;

    // GIF / VIDEO - নতুন, জুই স্টাইলের
    const images = [
      "https://files.catbox.moe/rtgdvs.mp4"
    ];
    const image = images[Math.floor(Math.random() * images.length)];

    const now = moment().tz("Asia/Dhaka");
    const date = now.format("MMMM Do YYYY");
    const time = now.format("h:mm:ss A");

    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    return message.reply({
      body: `⋆✦⋆⎯⎯⎯⎯⎯⎯⎯⎯⎯⋆✦⋆
 ╭•┄┅══❁🌺❁══┅┄•╮
 -—»✨𝗢𝗪𝗡𝗘𝗥 𝗜𝗡𝗙𝗢✨«—•
 ╰•┄┅══❁🌺❁══┅┄•╯
⋆✦⋆⎯⎯⎯⎯⎯⎯⎯⎯⎯⋆✦⋆
╔══════════════════╗
║👤>𝗢𝗪𝗡𝗘𝗥:-[𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴] ║
║♻️>𝗥𝗲𝗹𝗶𝗴𝗶𝗼𝗻:- [>𝗜𝘀𝗹𝗮𝗺<]
║
║📝>𝗔𝗴𝗲:- [>𝟭𝟴+<]
║
║🚻>𝗚𝗲𝗻𝗱𝗲𝗿:- [>𝗠𝗮𝗹𝗲<]
╠══════════════════╣
║🌐>𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸:-↓
║→fb.com/61595569885369
║
║💬>𝗠𝗲𝘀𝘀𝗲𝗻𝗴𝗲𝗿:-↓
║https://m.me/61595569885369
║
║📞>𝗪𝗵𝗮𝘁𝘀𝗔𝗽𝗽:-↓
║→[>Hidden - Ask Boss<]
║
╠══════════════════╣
║>𝗕𝗢𝗧-𝗡𝗔𝗠𝗘:-𝗝𝗨𝗜-𝗕𝗢𝗧<
║
║⚡>𝗣𝗿𝗲𝗳𝗶𝘅:-『 ${prefix} 』
║
║📦>𝗖𝗼𝗺𝗺𝗮𝗻𝗱𝘀:-『 ${totalCommands} 』
║
║🚀>𝗣𝗶𝗻𝗴:- N/A
╠══════════════════╣
║
║⏳>𝗨𝗽𝘁𝗶𝗺𝗲:- ${uptimeString}
║
║🕒>𝗕𝗱→𝗧𝗶𝗺𝗲:-『 ${time} 』
║ ║🗓>𝗗𝗮𝘁𝗲:-『 ${date} 』 ║
╠══════════════════╣
║🏠>𝐀𝐃𝐃𝐑𝐄𝐒𝐒:-[𝐁𝐀𝐍𝐆𝐋𝐀𝐃𝐄𝐒𝐇]
║
║👩‍❤️‍👨↓ ║ >𝐑𝐄𝐋𝐀𝐓𝐈𝐎𝐍𝐒𝐇𝐈𝐏:-[>𝐒𝐈𝐍𝐆𝐋𝐄<]
║
║🧑‍🔧>𝐖𝐎𝐑𝐊:- [>𝐁𝐎𝐓 𝐃𝐄𝐕𝐄𝐋𝐎𝐏𝐄𝐑<]
╠══════════════════╣
⊱༅༎😽💚༅༎⊱ ]
-আমি রায়হান, সবার সাথে ভালো, খারাপের সাথে খারাপ🥱✌️

-তুমি যেটা ডি'জার্ভ করো, আমি সেটাই দেখাবো! ⊱༅༎😽💚༅༎⊱ ]
╠══════════════════╣
♡𝗧𝗛𝗔𝗡𝗞𝗦 𝗙𝗢𝗥 𝗨𝗦𝗜𝗡𝗚 𝗠𝗬♡ ♡𝗝𝗨𝗜>𝗕𝗢𝗧♡
╚══════════════════╝`,
      attachment: await global.utils.getStreamFromURL(image)
    });
  }
};

// 🔒 এই নিচেরটা বদলালে চলবে না - তাই আগের মতোই রাখছি
if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
  throw new Error("⚠️ Author পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
if (OWNER_ID !== "61595569885369") {
  throw new Error("⚠️ Lock ID পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
