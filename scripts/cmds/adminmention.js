const axios = require("axios");
let imageIndex = 0;

// ===== 🔒 LOCK SYSTEM - JUI BOT - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 =====
const OWNER_ID = "61595569885369";
const OWNER_NAME = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const LOCK_AUTHOR = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";

module.exports = {
  config: {
    name: "adminmention",
    version: "20.0.0",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    countDown: 0,
    role: 0,
    shortDescription: "Fast caption + image reply - JUI BOT",
    category: "system"
  },
  onStart: async function () {},
  onChat: async function ({ event, message }) {
    // 🔒 Author lock - কেউ author বদলাতে পারবে না
    if (this.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;
    if (LOCK_AUTHOR !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") return;

    // 🔒 শুধু বসের আইডি - ফারহান / মুন্নার আইডি মুছে দিছি
    const admins = [
      { uid: "61595569885369", names: ["𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴", "rayhan", "রায়হান", "jui", "বস রায়হান"] }
    ];

    const senderID = String(event.senderID);
    // বস নিজে মেনশন দিলে রিপ্লাই দিবে না - আগের মতোই
    if (admins.some(a => a.uid === senderID)) return;

    const text = (event.body || "").toLowerCase();
    const mentionedIDs = event.mentions ? Object.keys(event.mentions) : [];
    const isMentioning = admins.some(admin => mentionedIDs.includes(admin.uid) || admin.names.some(name => text.includes(name.toLowerCase())) );
    if (!isMentioning) return;

    // 🖼️ Image list - আগের মতোই
    const images = [
      "https://i.imgur.com/vWIuNpc.jpeg",
      "https://i.imgur.com/mvjVHCD.jpeg",
      "https://i.imgur.com/aeYswQs.jpeg"
    ];
    const imageUrl = images[imageIndex];
    imageIndex = (imageIndex + 1) % images.length;

    // ✍️ captions - ফারহান → রায়হান / JUI করে দিছি, বাকি সব আগের মতো
    const captions = [
      "Mantion_দিস না _রায়হান বস এর মন মন ভালো নেই আস্কে-!💔🥀",
      "- আমার বস রায়হান এর সাথে কেউ সেক্স করে না থুক্কু টেক্স করে নাহ🫂💔",
      "👉আমার বস ♻️ 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 এখন বিজি আছে । তার ইনবক্সে এ মেসেজ দিয়ে রাখো 🔰 ♪√বস ফ্রি হলে আসবে🧡😁😜🐒",
      "বস রায়হান কে এত মেনশন না দিয়ে বক্স আসো হট করে দিবো🤷‍ঝাং 😘🥒",
      "বস রায়হান কে Mantion_দিলে চুম্মাইয়া ঠুটের কালার change কইরা,লামু 💋😾😾🔨",
      "রায়হান বস এখন বিজি জা বলার আমাকে বলতে পারেন_!!😼🥰",
      "রায়হান বস কে এতো মেনশন নাহ দিয়া বস কে একটা জি এফ দে 😒 😏",
      "Mantion_না দিয়ে বস রায়হান এর সাথে সিরিয়াস প্রেম করতে চাইলে ইনবক্স",
      "বস রায়হান কে মেনশন দিসনা পারলে একটা জি এফ দে",
      "বাল পাকনা Mantion_দিস না বস রায়হান প্রচুর বিজি আছে 🥵🥀🤐",
      "চুমু খাওয়ার বয়স টা আমার বস রায়হান চকলেট🍫খেয়ে উড়িয়ে দিল 🤗"
    ];

    const caption = ` ✿•≫───────────────≪•✿ 『 ${captions[Math.floor(Math.random() * captions.length)]} 』 ✿•≫───────────────≪•✿ `;

    try {
      // ⚡ Fast Image Fetch - আগের মতোই
      const imgStream = await axios({
        url: imageUrl,
        method: "GET",
        responseType: "stream",
        timeout: 5000,
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      await message.reply({ body: caption, attachment: imgStream.data });
    } catch (err) {
      console.log("❌ Image error:", err.message);
      await message.reply("😢 পিক দিতে পারলাম না");
    }
  }
};

// 🔒 Credits + Lock Protection - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴
if (module.exports.config.author !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
  throw new Error("⚠️ Author পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
if (OWNER_ID !== "61595569885369") {
  throw new Error("⚠️ Lock ID পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
}
