 module.exports = {
  config: {
    name: "autodelete",
    version: "1.1.0",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    countDown: 0,
    role: 0,
    shortDescription: "Bot er message e rager emoji dile auto delete",
    category: "system"
  },

  onStart: async function () {},

  // ✅ এইটাই আসল ফিক্স - সব রিয়েকশন ধরবে
  onChat: async function ({ api, event }) {
    try {
      // রিয়েকশন ইভেন্ট না হলে কিছু করবে না
      // message_reaction = কেউ কোনো মেসেজে রিয়েকশন দিছে
      if (event.type !== "message_reaction") return;

      const angryEmojis = ["😡", "😤", "🤬", "👎", "💢", "👿", "😠", "🖕"];

      // রাগের ইমোজি না হলে ডিলিট হবে না
      if (!angryEmojis.includes(event.reaction)) return;

      // বট নিজে রিয়েকশন দিলে ডিলিট করবে না
      if (event.senderID == api.getCurrentUserID()) return;

      // বটের মেসেজে রিয়েকশন দিছে কিনা?
      // event.messageID = যেই মেসেজে রিয়েকশন দিছে
      await api.unsendMessage(event.messageID);
      console.log(`🗑️ Auto Deleted - Rager Emoji: ${event.reaction}`);

    } catch (e) {
      console.log("Auto Delete Error:", e.message);
    }
  },

  // ব্যাকআপ হিসেবে এইটাও রাখলাম
  handleReaction: async function ({ api, event }) {
    try {
      const angryEmojis = ["😡", "😤", "🤬", "🥹", "🙄", "👿", "😠", "🖕"];
      if (!angryEmojis.includes(event.reaction)) return;
      await api.unsendMessage(event.messageID);
    } catch (e) {}
  },

  // আরেকটা ব্যাকআপ - কিছু বটে handleEvent লাগে
  handleEvent: async function ({ api, event }) {
    try {
      if (event.type !== "message_reaction") return;
      const angryEmojis = ["😡", "😤", "🤬", "😒", "😒", "👿", "😠", "🖕"];
      if (!angryEmojis.includes(event.reaction)) return;
      if (event.senderID == api.getCurrentUserID()) return;
      await api.unsendMessage(event.messageID);
    } catch (e) {}
  }
};
