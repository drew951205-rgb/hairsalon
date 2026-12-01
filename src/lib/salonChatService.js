import { GoogleGenAI } from "@google/genai";
import { buildSalonSystemInstruction } from "./salonKnowledge.js";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_ITEMS = 8;
const MAX_HISTORY_TEXT_LENGTH = 500;
const MAX_RATE_LIMIT_ENTRIES = 500;

const chatRateLimitStore = new Map();
const systemInstruction = buildSalonSystemInstruction();

let cachedClient = null;
let cachedApiKey = "";

const getClientIp = (req) => {
  const forwardedFor = req?.headers?.["x-forwarded-for"];

  if (typeof forwardedFor === "string" && forwardedFor.trim()) {
    return forwardedFor.split(",")[0].trim();
  }

  if (Array.isArray(forwardedFor) && forwardedFor.length > 0) {
    return forwardedFor[0];
  }

  return (
    req?.headers?.["x-real-ip"] ||
    req?.socket?.remoteAddress ||
    req?.connection?.remoteAddress ||
    "unknown"
  );
};

const getGenAIClient = (env = process.env) => {
  const apiKey = (env.GEMINI_API_KEY || "").trim();

  if (!apiKey) {
    return null;
  }

  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedApiKey = apiKey;
  }

  return cachedClient;
};

export function checkSalonChatRateLimit(req, env = process.env) {
  const windowMs = Number(env.SALON_CHAT_RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000);
  const maxRequests = Number(env.SALON_CHAT_RATE_LIMIT_MAX || 20);
  const now = Date.now();
  const ip = getClientIp(req);

  if (chatRateLimitStore.size > MAX_RATE_LIMIT_ENTRIES) {
    for (const [key, entry] of chatRateLimitStore.entries()) {
      if (now > entry.resetAt) {
        chatRateLimitStore.delete(key);
      }
    }
  }

  const existing = chatRateLimitStore.get(ip);

  if (!existing || now > existing.resetAt) {
    chatRateLimitStore.set(ip, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remaining: Math.max(maxRequests - 1, 0),
    };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(Math.ceil((existing.resetAt - now) / 1000), 1),
      remaining: 0,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(maxRequests - existing.count, 0),
  };
}

const normalizeHistory = (history) => {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter(
      (item) =>
        item &&
        typeof item === "object" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.text === "string" &&
        item.text.trim().length > 0,
    )
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, MAX_HISTORY_TEXT_LENGTH),
    }));
};

const buildStatelessPrompt = (history, message) => {
  if (history.length === 0) {
    return message;
  }

  const transcript = history
    .map((item) => `${item.role === "user" ? "顧客" : "客服"}：${item.text}`)
    .join("\n");

  return `以下為近期對話紀錄：\n${transcript}\n\n顧客最新提問：${message}`;
};

export async function handleSalonChatRequest(req, res, env = process.env) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "僅支援 POST 請求。" });
  }

  const rateLimit = checkSalonChatRateLimit(req, env);
  if (!rateLimit.allowed) {
    res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
    return res.status(429).json({
      error: "目前詢問次數較多，請稍候再試，或直接透過官方 LINE 聯繫我們。",
    });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!message) {
    return res.status(400).json({ error: "請輸入您想詢問的內容。" });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `單次提問請控制在 ${MAX_MESSAGE_LENGTH} 字以內。`,
    });
  }

  const previousInteractionId =
    typeof body.previousInteractionId === "string" &&
    body.previousInteractionId.trim().length > 0 &&
    body.previousInteractionId.trim().length <= 128
      ? body.previousInteractionId.trim()
      : undefined;

  const history = normalizeHistory(body.history);

  const client = getGenAIClient(env);
  if (!client) {
    return res.status(503).json({
      error:
        "AI 客服尚未設定 GEMINI_API_KEY，歡迎先透過線上預約、官方 LINE 或致電 05-2779658 聯繫我們。",
    });
  }

  const model = (env.GEMINI_CHAT_MODEL || DEFAULT_MODEL).trim();
  const baseParams = {
    model,
    system_instruction: systemInstruction,
    generation_config: {
      temperature: 0.4,
      max_output_tokens: 512,
    },
  };

  try {
    let interaction;

    if (previousInteractionId) {
      try {
        interaction = await client.interactions.create({
          ...baseParams,
          input: message,
          previous_interaction_id: previousInteractionId,
        });
      } catch (statefulError) {
        console.warn(
          "Stateful interaction failed, retrying with conversation summary:",
          statefulError?.message || statefulError,
        );
        interaction = await client.interactions.create({
          ...baseParams,
          input: buildStatelessPrompt(history, message),
        });
      }
    } else {
      interaction = await client.interactions.create({
        ...baseParams,
        input: buildStatelessPrompt(history, message),
      });
    }

    const reply = (interaction?.output_text || "").trim();

    if (!reply) {
      return res.status(502).json({
        error: "AI 客服暫時無法產生回覆，請稍後再試或改用官方 LINE 詢問。",
      });
    }

    return res.status(200).json({
      reply,
      interactionId: interaction?.id || null,
    });
  } catch (error) {
    console.error("Salon chat API error:", error);
    return res.status(500).json({
      error:
        "AI 客服連線暫時異常，請稍後再試，或直接透過官方 LINE、致電 05-2779658 聯繫我們。",
    });
  }
}
