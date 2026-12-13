const axios = require("axios");

// ==========================================
// API CONFIGURATION
// ==========================================

const API_CONFIG_URL =
    "https://raw.githubusercontent.com/mahmudx7/HINATA/main/baseApiUrl.json";

const FALLBACK_API_URL = "https://noobs-api.top";

const API_TIMEOUT = 20000;

let cachedBaseUrl = null;
let apiUrlPromise = null;

// ==========================================
// GET API URL WITH CACHE
// ==========================================

const getBaseApiUrl = async () => {
    if (cachedBaseUrl) return cachedBaseUrl;

    if (apiUrlPromise) return apiUrlPromise;

    apiUrlPromise = (async () => {
        try {
            const { data } = await axios.get(API_CONFIG_URL, {
                timeout: 10000
            });

            const url = data?.mahmud;

            if (
                typeof url === "string" &&
                /^https:\/\/[a-zA-Z0-9.-]+(?::\d+)?(?:\/.*)?$/.test(url)
            ) {
                cachedBaseUrl = url.replace(/\/+$/, "");
                return cachedBaseUrl;
            }

            throw new Error("Invalid API URL");
        } catch (error) {
            cachedBaseUrl = FALLBACK_API_URL;
            return cachedBaseUrl;
        } finally {
            apiUrlPromise = null;
        }
    })();

    return apiUrlPromise;
};

// ==========================================
// API REQUEST
// ==========================================

const apiRequest = async (endpoint, payload) => {
    const baseUrl = await getBaseApiUrl();

    const { data } = await axios.post(
        `${baseUrl}${endpoint}`,
        payload,
        {
            timeout: API_TIMEOUT,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (!data || typeof data.message !== "string" && endpoint === "/api/hinata") {
        throw new Error("Invalid API response");
    }

    return data;
};

// ==========================================
// TRIGGER WORDS
// ==========================================

const triggerWords = ["bot", "বট"];

const getTriggerText = (body) => {
    if (!body) return null;

    const match = body.match(/^(bot|বট)(?:\s+|$)/i);

    if (!match) return null;

    return body.slice(match[0].length).trim();
};

// ==========================================
// RANDOM REPLIES
// ==========================================

const randomReplies = [
    "উফফ! এত ডাকছো কেন? 😒😂",
    "হ্যাঁ বলো, শুনছি! 😇",
    "আমি কিন্তু এখন একটু ব্যস্ত আছি! 🤧",
    "কী ব্যাপার, আমাকে মিস করছো নাকি? 😂",
    "বলো, তোমার কী সাহায্য লাগবে? 🌸",
    "বারবার ডাকলে কিন্তু অভ্যাস হয়ে যাবে! 😹",
    "আমি এখানেই আছি, বলো কী হয়েছে! 💚",
    "আজকে আমার মুড অনেক ভালো! 🥰",
    "একটু আস্তে ডাকো, শুনতে পাচ্ছি! 😂",
    "বলো বন্ধু, কী খবর? 🌺",
    "আমাকে ডাকলে কিছু একটা বলতে হয় কিন্তু! 😁",
    "এই যে! তোমার ডাক শুনতে পেয়েছি! 🤗",
    "আমি কি তোমার কথা শুনতে প্রস্তুত? অবশ্যই! 😎",
    "হুম, বলো দেখি কী করতে পারি! 💫",
    "এত ডাকাডাকি না করে কাজের কথা বলো! 😂",
    "হ্যালো! আমি হাজির! 🌻",
    "কী হয়েছে? কোনো সমস্যা? 😊",
    "এক কাপ চা হলে মন্দ হতো না! ☕😂",
    "তোমার মেসেজের অপেক্ষায় ছিলাম! 😁",
    "বলো, আজকে কী নিয়ে গল্প হবে? 🌸",
    "আমি তো AI, তবুও তোমার ডাক শুনি! 🤖",
    "হ্যাঁ, উপস্থিত আছি! 🫡",
    "আজকে সবাই এত ডাকছে কেন? 😂",
    "আসসালামু আলাইকুম! কেমন আছো? 💚",
    "কথা বলো, আমি শুনছি! 🥰"
];

// ==========================================
// SEND MESSAGE HELPER
// ==========================================

const sendReply = (api, threadID, messageID, body, senderID, name) => {
    const message = {
        body
    };

    if (senderID && name) {
        message.mentions = [
            {
                tag: name,
                id: senderID
            }
        ];
    }

    return api.sendMessage(
        message,
        threadID,
        (err, info) => {
            if (!err && info?.messageID) {
                // Reply data is registered by the caller.
            }
        },
        messageID
    );
};

// ==========================================
// MODULE
// ==========================================

module.exports = {

    config: {
        name: "bot",
        aliases: ["Bot", "বট"],
        version: "12.0.0",
        author: "Farhan",
        countDown: 0,
        role: 0,
        description: "AI chatbot with bot and বাংলা বট triggers.",
        category: "fun",

        guide: {
            en:
                "{pn} [text]\n" +
                "{pn} teach [question] - [answer]"
        }
    },

    // ======================================
    // COMMAND START
    // ======================================

    onStart: async function ({
        api,
        event,
        args,
        usersData,
        commandName
    }) {

        const {
            threadID,
            messageID,
            senderID,
            attachments
        } = event;

        try {

            const name = await usersData.getName(senderID);

            // No argument
            if (!args.length) {

                return api.sendMessage(
                    {
                        body:
                            `𓆩» ${name} «𓆪\n\n` +
                            `বলুন, আমি "বট" আপনাকে কীভাবে সাহায্য করতে পারি? 😊`,
                        mentions: [
                            {
                                tag: name,
                                id: senderID
                            }
                        ]
                    },
                    threadID,
                    (err, info) => {

                        if (!err && info?.messageID) {
                            global.GoatBot?.onReply?.set(
                                info.messageID,
                                {
                                    commandName,
                                    author: senderID
                                }
                            );
                        }

                    },
                    messageID
                );
            }

            const action = args[0].toLowerCase();

            // ==================================
            // TEACH SYSTEM
            // ==================================

            if (action === "teach") {

                const input = args.slice(1).join(" ");

                const [trigger, ...responseParts] =
                    input.split(" - ");

                const responses = responseParts.join(" - ").trim();

                if (!trigger?.trim() || !responses) {

                    return api.sendMessage(
                        "⚠️ সঠিক Format:\nteach প্রশ্ন - উত্তর",
                        threadID,
                        messageID
                    );
                }

                await apiRequest(
                    "/api/jan/teach",
                    {
                        trigger: trigger.trim(),
                        responses,
                        userID: senderID
                    }
                );

                return api.sendMessage(
                    `✅ Successfully Taught!\n\nপ্রশ্ন: ${trigger.trim()}\nউত্তর: ${responses}`,
                    threadID,
                    messageID
                );
            }

            // ==================================
            // AI RESPONSE
            // ==================================

            const text = args.join(" ");

            const data = await apiRequest(
                "/api/hinata",
                {
                    text,
                    style: 3,
                    attachments: attachments || []
                }
            );

            return api.sendMessage(
                data.message,
                threadID,
                (err, info) => {

                    if (!err && info?.messageID) {
                        global.GoatBot?.onReply?.set(
                            info.messageID,
                            {
                                commandName,
                                author: senderID
                            }
                        );
                    }

                },
                messageID
            );

        } catch (error) {

            console.error("[BOT COMMAND ERROR]", error.message);

            return api.sendMessage(
                "⚠️ AI সার্ভার এখন ব্যস্ত আছে। একটু পরে আবার চেষ্টা করুন।",
                threadID,
                messageID
            );
        }
    },

    // ======================================
    // REPLY SYSTEM
    // ======================================

    onReply: async function ({
        api,
        event,
        commandName,
        Reply
    }) {

        const {
            senderID,
            threadID,
            messageID,
            body,
            attachments
        } = event;

        try {

            // Ignore bot's own message
            if (String(api.getCurrentUserID()) === String(senderID)) {
                return;
            }

            // Only original user can continue this conversation
            if (
                Reply?.author &&
                String(Reply.author) !== String(senderID)
            ) {
                return;
            }

            const text = body?.trim() || "hi";

            const data = await apiRequest(
                "/api/hinata",
                {
                    text,
                    style: 3,
                    attachments: attachments || []
                }
            );

            return api.sendMessage(
                data.message,
                threadID,
                (err, info) => {

                    if (!err && info?.messageID) {
                        global.GoatBot?.onReply?.set(
                            info.messageID,
                            {
                                commandName,
                                author: senderID
                            }
                        );
                    }

                },
                messageID
            );

        } catch (error) {

            console.error("[BOT REPLY ERROR]", error.message);

            return api.sendMessage(
                "⚠️ উত্তর দিতে সমস্যা হচ্ছে। আবার চেষ্টা করুন।",
                threadID,
                messageID
            );
        }
    },

    // ======================================
    // AUTO CHAT SYSTEM
    // ======================================

    onChat: async function ({
        api,
        event,
        usersData,
        commandName
    }) {

        const {
            body,
            senderID,
            threadID,
            messageID,
            attachments
        } = event;

        if (!body) return;

        // Check trigger
        const text = getTriggerText(body);

        if (text === null) return;

        try {

            // ==================================
            // RANDOM REPLY
            // ==================================

            if (!text) {

                const name = await usersData.getName(senderID);

                const random =
                    randomReplies[
                        Math.floor(Math.random() * randomReplies.length)
                    ];

                return api.sendMessage(
                    {
                        body: `𓆩» ${name} «𓆪\n\n${random}`,
                        mentions: [
                            {
                                tag: name,
                                id: senderID
                            }
                        ]
                    },
                    threadID,
                    (err, info) => {

                        if (!err && info?.messageID) {
                            global.GoatBot?.onReply?.set(
                                info.messageID,
                                {
                                    commandName,
                                    author: senderID
                                }
                            );
                        }

                    },
                    messageID
                );
            }

            // ==================================
            // AI RESPONSE
            // ==================================

            const data = await apiRequest(
                "/api/hinata",
                {
                    text,
                    style: 3,
                    attachments: attachments || []
                }
            );

            return api.sendMessage(
                data.message,
                threadID,
                (err, info) => {

                    if (!err && info?.messageID) {
                        global.GoatBot?.onReply?.set(
                            info.messageID,
                            {
                                commandName,
                                author: senderID
                            }
                        );
                    }

                },
                messageID
            );

        } catch (error) {

            console.error("[BOT CHAT ERROR]", error.message);

            return api.sendMessage(
                "⚠️ AI সার্ভার এখন ব্যস্ত। একটু পরে আবার চেষ্টা করো।",
                threadID,
                messageID
            );
        }
    }
};
