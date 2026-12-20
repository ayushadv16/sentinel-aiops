import { useEffect, useRef, useState } from "react";
import { askAI } from "../api/ai";

import ChatSidebar from "./ChatSidebar";
import MessageBubble from "./MessageBubble";

type Message = {
  role: "user" | "assistant";
  text: string;
  time: string;
};

type Conversation = {
  id: number;
  title: string;
  messages: Message[];
};

export default function AIAssistant() {
  const bottomRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);

  const [question, setQuestion] = useState("");

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem("sentinel-ai-chats");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: Date.now(),
        title: "New Chat",
        messages: [
          {
            role: "assistant",
            text:
              "👋 Hello! I'm Sentinel AI.\n\nI can help you monitor your infrastructure.\n\nAsk me about:\n\n• CPU\n• Memory\n• Disk\n• Server Health\n• AWS EC2\n• Infrastructure Status",
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ],
      },
    ];
  });

  const [activeChat, setActiveChat] = useState<number>(() => {
    const saved = localStorage.getItem("sentinel-active-chat");

    if (saved) {
      return Number(saved);
    }

    return conversations[0].id;
  });

  const activeConversation =
    conversations.find((c) => c.id === activeChat) ||
    conversations[0];

  useEffect(() => {
    localStorage.setItem(
      "sentinel-ai-chats",
      JSON.stringify(conversations)
    );
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(
      "sentinel-active-chat",
      String(activeChat)
    );
  }, [activeChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [activeConversation?.messages]);

  function newChat() {
    const chat: Conversation = {
      id: Date.now(),
      title: "New Chat",
      messages: [
        {
          role: "assistant",
          text:
            "👋 Hello! I'm Sentinel AI.\n\nHow can I help you today?",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    };

    setConversations((prev) => [chat, ...prev]);

    setActiveChat(chat.id);

    setQuestion("");
  }
  function updateConversation(messages: Message[]) {
  setConversations((prev) =>
    prev.map((chat) => {
      if (chat.id !== activeChat) return chat;

      let title = chat.title;

      if (
        title === "New Chat" &&
        messages.length >= 2 &&
        messages[1].role === "user"
      ) {
        title =
          messages[1].text.length > 30
            ? messages[1].text.substring(0, 30) + "..."
            : messages[1].text;
      }

      return {
        ...chat,
        title,
        messages,
      };
    })
  );
}

async function sendMessage() {
  if (!question.trim() || loading) return;

  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const userMessage: Message = {
    role: "user",
    text: question,
    time: currentTime,
  };

  const updatedMessages = [
    ...activeConversation.messages,
    userMessage,
  ];

  updateConversation(updatedMessages);

  const prompt = question;

  setQuestion("");

  setLoading(true);

  try {
    const res = await askAI(prompt);

    const aiMessage: Message = {
      role: "assistant",
      text:
        res.data.reply ||
        "I couldn't generate a response.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    updateConversation([
      ...updatedMessages,
      aiMessage,
    ]);
  } catch (err) {
    console.error(err);

    const errorMessage: Message = {
      role: "assistant",
      text:
        "❌ Unable to connect to Sentinel Backend.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    updateConversation([
      ...updatedMessages,
      errorMessage,
    ]);
  } finally {
    setLoading(false);
  }
}
return (
  <div className="flex h-full">

    {/* Sidebar */}

    <ChatSidebar
      chats={conversations.map((c) => ({
        id: c.id,
        title: c.title,
      }))}
      activeChat={activeChat}
      onSelect={setActiveChat}
      onNewChat={newChat}
    />

    {/* Chat Area */}

    <div className="flex flex-col flex-1 bg-slate-950">

      {/* Header */}

      <div className="border-b border-slate-800 px-8 py-5 bg-slate-900">

        <h1 className="text-2xl font-bold text-white">
          Sentinel AI Assistant
        </h1>

        <p className="text-slate-400 mt-1">
          Infrastructure-aware AI Assistant
        </p>

      </div>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">

        {activeConversation.messages.map((msg, index) => (
          <MessageBubble
            key={index}
            role={msg.role}
            text={msg.text}
            time={msg.time}
          />
        ))}

        {loading && (
          <div className="flex justify-start">

            <div className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4">

              <p className="text-slate-300 animate-pulse">
                🤖 Sentinel AI is thinking...
              </p>

            </div>

          </div>
        )}

        <div ref={bottomRef} />

      </div>

      {/* Input */}

      <div className="border-t border-slate-800 bg-slate-900 p-6">

        <textarea
          rows={2}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Ask Sentinel AI about your infrastructure..."
          className="
            w-full
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-4
            text-white
            resize-none
            outline-none
            focus:border-emerald-500
          "
        />

        <div className="flex justify-end mt-4">

          <button
            onClick={sendMessage}
            disabled={loading}
            className="
              bg-emerald-500
              hover:bg-emerald-400
              disabled:opacity-50
              px-8
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            {loading ? "Thinking..." : "Send"}
          </button>

        </div>

      </div>

    </div>

  </div>
);
}