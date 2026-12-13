module.exports = {
config: {
name: "time1",
version: "9.0",
author: "𝐑𝐉.𝐑𝐀𝐘𝐇𝐀𝐍-𝐈𝐒𝐋𝐀𝐌-𝐑𝐔𝐁𝐋𝐄",
countDown: 5,
role: 0,
shortDescription: "Fully Automatic Dhaka Time",
longDescription: "Automatic Bangladesh time based greeting system",
category: "auto",
guide: "{pn}"
},

onLoad: async function ({ api }) {

if (global.time1Interval) {
  clearInterval(global.time1Interval);
}

console.log("✅ JANNATUL BOT — AUTO DHAKA TIME SYSTEM STARTED");

const sent = new Set();

// ==================================================
// 🇧🇩 DHAKA TIME
// ==================================================

function getDhakaTime() {

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const data = {};

  for (const item of parts) {
    data[item.type] = item.value;
  }

  return {
    year: Number(data.year),
    month: Number(data.month),
    day: Number(data.day),
    hour: Number(data.hour),
    minute: Number(data.minute),
    weekday: data.weekday
  };
}

// ==================================================
// 💬 AUTO MESSAGE DATABASE
// ==================================================

const morning = [
  `🌅 শুভ সকাল জানু 🥹🌺

নতুন সকাল, নতুন আশা।
তোমার দিনটা সুন্দর হোক।
সবসময় হাসিখুশি থেকো। ❤️

🤲 আল্লাহ তোমার দিনটি বরকতময় করুন।`,

  `🌸 সুপ্রভাত ❤️

সকালের সুন্দর আলোয়
তোমার মনটাও সুন্দর হয়ে উঠুক।

নিজের যত্ন নিও। 🥰`,

  `☀️ শুভ সকাল

আজকের দিনটা হোক
গতকালের চেয়েও সুন্দর।

সবাই ভালো থেকো। ❤️`
];

const noon = [
  `☀️ শুভ দুপুর ❤️

দুপুরের খাবার খেতে ভুলবে না।
নিজের যত্ন নিও।

সুন্দর কাটুক তোমার দুপুর। 🥰`,

  `🌸 দুপুরের শুভেচ্ছা

ব্যস্ততার মাঝেও একটু বিশ্রাম নাও।
মন ভালো রাখো। ❤️`,

  `💌 শুভ দুপুর

আজকের বাকি সময়টুকুও
আনন্দে কাটুক সবার। 🌺`
];

const afternoon = [
  `🌤️ শুভ বিকেল ❤️

বিকেলের মিষ্টি বাতাসে
সব ক্লান্তি দূর হয়ে যাক।

ভালো থেকো। 🥰`,

  `☕ বিকেলের শুভেচ্ছা

এক কাপ চা আর
একটু সুন্দর সময়।

বিকেলটা আনন্দে কাটুক। 💕`,

  `🌺 শুভ বিকেল

দিনের ক্লান্তি ভুলে
একটু হাসো।

সুন্দর থাকো। ❤️`
];

const evening = [
  `🌆 শুভ সন্ধ্যা ❤️

সন্ধ্যার আকাশের মতো
তোমার জীবনও রঙিন হোক। 🌺`,

  `🌙 সন্ধ্যার শুভেচ্ছা

দিনের শেষে সবাই
পরিবারের সঙ্গে ভালো সময় কাটাও। 🥰`,

  `💖 শুভ সন্ধ্যা

মনটা ভালো রাখো,
হাসিখুশি থাকো। ❤️`
];

const night = [
  `🌙 শুভ রাত্রি ❤️

সারাদিনের ক্লান্তি ভুলে
শান্তিতে বিশ্রাম নাও।

আগামীকাল হোক আরও সুন্দর। 🥰`,

  `🌌 মিষ্টি রাতের শুভেচ্ছা

সব দুশ্চিন্তা দূরে রেখে
শান্তিতে ঘুমাও। ❤️`,

  `🌙 রাতের ভালোবাসা

আজকের সব কষ্ট ভুলে
আগামী দিনের জন্য নতুন আশা রাখো। 🥹❤️`
];

// ==================================================
// 🎲 RANDOM MESSAGE
// ==================================================

function randomMessage(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// ==================================================
// 🧠 AUTOMATIC PERIOD DETECTION
// ==================================================

function getPeriod(hour) {

  if (hour >= 5 && hour < 12) {
    return "morning";
  }

  if (hour >= 12 && hour < 16) {
    return "noon";
  }

  if (hour >= 16 && hour < 18) {
    return "afternoon";
  }

  if (hour >= 18 && hour < 22) {
    return "evening";
  }

  return "night";
}

// ==================================================
// 💬 CREATE AUTOMATIC MESSAGE
// ==================================================

function createMessage(period) {

  switch (period) {

    case "morning":
      return randomMessage(morning);

    case "noon":
      return randomMessage(noon);

    case "afternoon":
      return randomMessage(afternoon);

    case "evening":
      return randomMessage(evening);

    default:
      return randomMessage(night);
  }
}

// ==================================================
// 📩 SEND TO GROUPS
// ==================================================

async function sendToGroups(message) {

  try {

    const threads = await api.getThreadList(
      100,
      null,
      ["INBOX"]
    );

    for (const thread of threads) {

      if (!thread.isGroup) {
        continue;
      }

      try {

        await api.sendMessage(
          message,
          thread.threadID
        );

        await new Promise(resolve =>
          setTimeout(resolve, 1000)
        );

      } catch (error) {

        console.log(
          "❌ GROUP SEND ERROR:",
          error.message
        );

      }
    }

  } catch (error) {

    console.log(
      "❌ THREAD LIST ERROR:",
      error.message
    );

  }
}

// ==================================================
// ⚙️ AUTOMATIC SYSTEM
// ==================================================

async function autoSystem() {

  try {

    const now = getDhakaTime();

    const period = getPeriod(now.hour);

    /*
     * প্রতি ঘণ্টায় একবার নতুন মেসেজ।
     * এখানে কোনো নির্দিষ্ট ঘড়ির সময় লেখা নেই।
     */

    const hourKey =
      `${now.year}-${now.month}-${now.day}-${now.hour}`;

    if (sent.has(hourKey)) {
      return;
    }

    const message = createMessage(period);

    sent.add(hourKey);

    console.log(
      `✅ AUTO ${period.toUpperCase()} MESSAGE`
    );

    await sendToGroups(message);

    // পুরোনো রেকর্ড পরিষ্কার
    if (sent.size > 100) {

      const first =
        sent.values().next().value;

      sent.delete(first);

    }

  } catch (error) {

    console.log(
      "❌ AUTO TIME ERROR:",
      error.message
    );

  }
}

// ==================================================
// 🚀 START
// ==================================================

global.time1Interval = setInterval(
  autoSystem,
  60 * 1000
);

await autoSystem();

}
};
