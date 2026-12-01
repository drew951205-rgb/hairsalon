import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SALON_PROFILE } from "../lib/salonKnowledge";

const QUICK_QUESTIONS = [
  {
    label: "服務與價目參考",
    prompt: "請問店內有哪些服務項目和參考價目？",
  },
  {
    label: "設計師怎麼選",
    prompt: "請問店內有哪些設計師？各自擅長什麼風格？",
  },
  {
    label: "營業、公休與停車",
    prompt: "請問營業時間、公休日、付款方式與附近停車資訊？",
  },
  {
    label: "染燙與頭皮 SPA",
    prompt: "請問染髮和燙髮可以同一天做嗎？另外兩種頭皮 SPA 有什麼差別？",
  },
];

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: "您好，歡迎來到 VOV Hair Salon！我是 24 小時線上客服助理，可協助解答價目參考、設計師專長、營業公休、停車與預約問題（支援中文、English、日本語、한국어）。請問今天想了解什麼呢？",
};

const MAX_INPUT_LENGTH = 500;

const renderMessageText = (text) => {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

const ChatSparkIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="salon-chat-svg">
    <path
      d="M12 3.5c-4.97 0-9 3.58-9 8 0 2.02.84 3.86 2.23 5.27-.14 1.24-.65 2.47-1.45 3.41-.17.2-.02.5.24.49 1.77-.08 3.43-.63 4.7-1.46 1.02.2 2.13.29 3.28.29 4.97 0 9-3.58 9-8s-4.03-8-9-8Zm-3.25 9.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3.25 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3.25 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"
      fill="currentColor"
    />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="salon-chat-svg">
    <path
      d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 1 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4Z"
      fill="currentColor"
    />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="salon-chat-svg">
    <path
      d="M3.4 20.4 21 12 3.4 3.6a.75.75 0 0 0-1.05.84l1.73 5.91a.75.75 0 0 0 .58.53L13.5 12l-8.84 1.12a.75.75 0 0 0-.58.53l-1.73 5.91a.75.75 0 0 0 1.05.84Z"
      fill="currentColor"
    />
  </svg>
);

const SalonChatWidget = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [interactionId, setInteractionId] = useState(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const listEndRef = useRef(null);
  const inputRef = useRef(null);

  const userMessages = useMemo(
    () => messages.filter((item) => item.role === "user"),
    [messages],
  );

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !window.matchMedia("(max-width: 768px)").matches) {
      return undefined;
    }

    const scrollY = window.scrollY;
    const prevBodyStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      overflow: document.body.style.overflow,
      width: document.body.style.width,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      document.body.style.overflow = prevBodyStyle.overflow;
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    };
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const historyForApi = messages
      .filter((item) => item.id !== "welcome" && !item.isError)
      .slice(-8)
      .map(({ role, text }) => ({ role, text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/salon-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
          previousInteractionId: interactionId,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const rawBody = await response.text();
      const data = contentType.includes("application/json")
        ? JSON.parse(rawBody)
        : null;

      if (!response.ok || !data?.reply) {
        throw new Error(
          data?.error ||
            "目前連線忙碌中，請稍後再試，或點擊下方按鈕透過官方 LINE 聯繫我們。",
        );
      }

      if (data.interactionId) {
        setInteractionId(data.interactionId);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          text:
            error?.message ||
            "AI 客服暫時無法連線，歡迎直接點擊下方「線上預約」或「官方 LINE」聯繫我們。",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      if (!window.matchMedia("(max-width: 768px)").matches) {
        inputRef.current?.focus();
      }
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleTextareaKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      sendMessage(inputValue);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInteractionId(null);
    setCopiedNotice(false);
  };

  const handleGoToBooking = async () => {
    const latestUserNote = userMessages
      .slice(-2)
      .map((item) => item.text)
      .join(" / ");

    if (latestUserNote && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`預約需求備註：${latestUserNote}`);
        setCopiedNotice(true);
        setTimeout(() => setCopiedNotice(false), 2600);
      } catch {
        // Ignore clipboard denial and still navigate smoothly
      }
    }

    setIsOpen(false);
    navigate(SALON_PROFILE.bookingPath);
  };

  return (
    <>
      {isOpen ? (
        <div
          className="salon-chat-backdrop"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      ) : null}
      <div className={`salon-chat-root ${isOpen ? "is-open" : ""}`.trim()}>
      <section
        className={`salon-chat-panel ${isOpen ? "is-open" : ""}`.trim()}
        role="dialog"
        aria-modal="false"
        aria-hidden={!isOpen}
        aria-label="VOV Hair Salon 線上 AI 客服"
      >
        <header className="salon-chat-header">
          <div className="salon-chat-header-brand">
            <img
              src="/assets/logo.jpg"
              alt="VOV Hair Salon"
              className="salon-chat-avatar"
              width="40"
              height="40"
            />
            <div>
              <p className="salon-chat-kicker">VOV Concierge</p>
              <h2 className="salon-chat-title">24H 線上美髮客服</h2>
            </div>
          </div>
          <div className="salon-chat-header-actions">
            {messages.length > 1 ? (
              <button
                type="button"
                className="salon-chat-reset-btn"
                onClick={handleResetChat}
                tabIndex={isOpen ? 0 : -1}
              >
                重設
              </button>
            ) : null}
            <button
              type="button"
              className="salon-chat-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="關閉線上客服視窗"
              tabIndex={isOpen ? 0 : -1}
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        <div className="salon-chat-messages" aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`salon-chat-bubble-row ${msg.role} ${
                msg.isError ? "is-error" : ""
              }`.trim()}
            >
              <div className="salon-chat-bubble">
                {renderMessageText(msg.text)}
              </div>
            </div>
          ))}

          {messages.length === 1 && !isLoading ? (
            <div className="salon-chat-quick-list" aria-label="常見問題快捷按鈕">
              {QUICK_QUESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="salon-chat-quick-chip"
                  onClick={() => sendMessage(item.prompt)}
                  tabIndex={isOpen ? 0 : -1}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}

          {isLoading ? (
            <div className="salon-chat-bubble-row assistant">
              <div
                className="salon-chat-bubble salon-chat-typing"
                aria-label="客服回覆中"
              >
                <span />
                <span />
                <span />
              </div>
            </div>
          ) : null}

          <div ref={listEndRef} />
        </div>

        <div className="salon-chat-action-bar">
          <button
            type="button"
            className="salon-chat-cta-primary"
            onClick={handleGoToBooking}
            tabIndex={isOpen ? 0 : -1}
          >
            {userMessages.length > 0 ? "複製需求並前往預約" : "立即線上預約"}
          </button>
          <a
            href={SALON_PROFILE.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="salon-chat-cta-secondary"
            tabIndex={isOpen ? 0 : -1}
          >
            官方 LINE
          </a>
          <a
            href={SALON_PROFILE.phoneHref}
            className="salon-chat-cta-secondary"
            tabIndex={isOpen ? 0 : -1}
          >
            致電店內
          </a>
        </div>

        {copiedNotice ? (
          <p className="salon-chat-copy-toast" role="status">
            已複製您的諮詢需求，可在預約備註直接貼上。
          </p>
        ) : null}

        <form className="salon-chat-form" onSubmit={handleFormSubmit}>
          <textarea
            ref={inputRef}
            className="salon-chat-input"
            rows="1"
            maxLength={MAX_INPUT_LENGTH}
            placeholder="輸入想詢問的髮型、價目或預約問題..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleTextareaKeyDown}
            disabled={isLoading || !isOpen}
            tabIndex={isOpen ? 0 : -1}
            aria-label="輸入客服訊息"
          />
          <button
            type="submit"
            className="salon-chat-send-btn"
            disabled={isLoading || !isOpen || !inputValue.trim()}
            tabIndex={isOpen ? 0 : -1}
            aria-label="送出訊息"
          >
            <SendIcon />
          </button>
        </form>
      </section>

      <button
        type="button"
        className={`salon-chat-launcher ${isOpen ? "is-open" : ""}`.trim()}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "收合 VOV 線上客服" : "開啟 VOV 24 小時線上客服"}
      >
        <span className="salon-chat-launcher-icon" aria-hidden="true">
          {isOpen ? <CloseIcon /> : <ChatSparkIcon />}
        </span>
        <span className="salon-chat-launcher-label">
          {isOpen ? "收合" : "線上客服"}
        </span>
      </button>
      </div>
    </>
  );
};

export default SalonChatWidget;
