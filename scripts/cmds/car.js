const axios = require("axios");
const fs = require("fs");
const path = require("path");

// ===== 🔒 LOCK SYSTEM - এইটা বদলালে চলবে না =====
const OWNER_ID = "61595569885369";
const OWNER_NAME = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const LOCK_AUTHOR = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";

const getApiUrl = async () => {
  const response = await axios.get("https://raw.githubusercontent.com/mahmudx7/HINATA/main/baseApiUrl.json");
  return response.data.mahmud;
};

module.exports = {
  config: {
    name: "car",
    aliases: ["carvideo", "carvid"],
    version: "1.7",
    role: 0,
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    category: "media",
    guide: { en: "Use {pn} to get a random car video. - JUI BOT" }
  },
  onStart: async function ({ api, event }) {
    // 🔒 Author lock - আগে MahMUD এর কোড দিয়ে লক ছিলো, এখন তোমারটা
    if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
      return api.sendMessage("❌ You are not authorized to change the author name. - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴", event.threadID, event.messageID);
    }
    if (LOCK_AUTHOR !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;

    try {
      const apiUrl = await getApiUrl();
      const res = await axios.get(`${apiUrl}/api/album/videos/car?userID=${event.senderID}`);
      if (!res.data.success || !res.data.videos.length) return api.sendMessage("❌ | No videos found.", event.threadID, event.messageID);

      const url = res.data.videos[Math.floor(Math.random() * res.data.videos.length)];
      const filePath = path.join(__dirname, "temp_car_video.mp4");

      const video = await axios({
        url,
        method: "GET",
        responseType: "stream",
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });

      const writer = fs.createWriteStream(filePath);
      video.data.pipe(writer);

      writer.on("finish", () => {
        api.sendMessage({
          body: "𝐇𝐞𝐫𝐞'𝐬 𝐲𝐨𝐮𝐫 𝐂𝐚𝐫 𝐯𝐢𝐝𝐞𝐨 😘\n\n👑 বস: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴\n🤖 বট: JUI BOT",
          attachment: fs.createReadStream(filePath)
        }, event.threadID, () => fs.unlinkSync(filePath), event.messageID);
      });

      writer.on("error", () => {
        api.sendMessage("❌ | Download error.", event.threadID, event.messageID);
      });

    } catch (e) {
      console.error("ERROR:", e);
      // Farhan → Rayhan চেঞ্জ
      api.sendMessage("🥹 error, contact 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴.", event.threadID, event.messageID);
    }
  }
};

// 🔒 Credits + Lock Protection - এইটা বদলালে চলবে না
if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
  throw new Error("⚠️ Author পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
if (OWNER_ID !== "61595569885369") {
  throw new Error("⚠️ Lock ID পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
  }
