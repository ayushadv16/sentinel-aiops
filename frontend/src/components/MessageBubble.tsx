type Props = {
  role: "user" | "assistant";
  text: string;
  time?: string;
};

export default function MessageBubble({
  role,
  text,
  time,
}: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-4 shadow-md ${
          isUser
            ? "bg-emerald-500 text-white rounded-br-md"
            : "bg-slate-800 text-white rounded-bl-md border border-slate-700"
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              isUser
                ? "bg-emerald-600"
                : "bg-slate-700"
            }`}
          >
            {isUser ? "Y" : "AI"}
          </div>

          <div>
            <p className="font-semibold text-sm">
              {isUser ? "You" : "Sentinel AI"}
            </p>

            {time && (
              <p className="text-[11px] text-slate-400">
                {time}
              </p>
            )}
          </div>
        </div>

        <div className="whitespace-pre-wrap leading-7 text-[15px]">
          {text}
        </div>
      </div>
    </div>
  );
}