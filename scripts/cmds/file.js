const fs = require('fs');

// ===== 🔒 LOCK SYSTEM - এইটা বদলালে চলবে না =====
const OWNER_ID = "61595569885369";
const OWNER_NAME = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const LOCK_AUTHOR = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";

module.exports = {
  config: {
    name: "file",
    aliases: ["files"],
    version: "1.0",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    countDown: 5,
    role: 0,
    shortDescription: "Send bot script - JUI BOT",
    longDescription: "Send bot specified file",
    category: "𝗢𝗪𝗡𝗘𝗥",
    guide: "{pn} file name. Ex: .{pn} filename"
  },
  onStart: async function ({ message, args, api, event }) {
    // 🔒 Author lock
    if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;
    if (LOCK_AUTHOR !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;

    // 🔒 শুধু বস পারবে - আগের ID চেঞ্জ করে তোমার ID বসাইছি
    const permission = [OWNER_ID];
    if (!permission.includes(String(event.senderID))) {
      return api.sendMessage(
        "❌ সরি! এই কমান্ড শুধু বস ব্যবহার করতে পারবে!\n\n" +
        "👑 বস: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴\n" +
        "🤖 বট: JUI BOT",
        event.threadID,
        event.messageID
      );
    }

    const fileName = args[0];
    if (!fileName) {
      return api.sendMessage(
        "❌ ফাইলের নাম দাও বস!\n\n" +
        "যেমন: .file baby\n" +
        "যেমন: .file car\n" +
        "যেমন: .file info1",
        event.threadID,
        event.messageID
      );
    }

    const filePath = __dirname + `/${fileName}.js`;
    if (!fs.existsSync(filePath)) {
      return api.sendMessage(`❌ File not found: ${fileName}.js`, event.threadID, event.messageID);
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');

    return api.sendMessage({
      body: `📁 ফাইল: ${fileName}.js\n` +
            `👑 বস: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴\n` +
            `🤖 বট: JUI BOT\n` +
            `━━━━━━━━━━━━━━━━━━\n\n` +
            fileContent
    }, event.threadID);
  }
};

// 🔒 Credits + Lock Protection - এইটা বদলালে চলবে না
if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
  throw new Error("⚠️ Author পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
if (OWNER_ID !== "61595569885369") {
  throw new Error("⚠️ Lock ID পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
