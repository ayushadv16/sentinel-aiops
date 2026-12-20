type Chat = {
  id: number;
  title: string;
};

type Props = {
  chats: Chat[];
  activeChat: number;
  onSelect: (id: number) => void;
  onNewChat: () => void;
};

export default function ChatSidebar({
  chats,
  activeChat,
  onSelect,
  onNewChat,
}: Props) {
  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

      {/* Header */}

      <div className="p-5 border-b border-slate-800">

        <button
          onClick={onNewChat}
          className="
            w-full
            bg-emerald-500
            hover:bg-emerald-400
            rounded-xl
            py-3
            font-semibold
            transition
          "
        >
          + New Chat
        </button>

      </div>

      {/* Conversations */}

      <div className="flex-1 overflow-y-auto p-3 space-y-2">

        {chats.map((chat) => (

          <button
            key={chat.id}
            onClick={() => onSelect(chat.id)}
            className={`
              w-full
              text-left
              rounded-xl
              p-4
              transition
              ${
                activeChat === chat.id
                  ? "bg-slate-700 border border-emerald-500"
                  : "bg-slate-800 hover:bg-slate-700"
              }
            `}
          >

            <p className="font-medium truncate">
              {chat.title}
            </p>

          </button>

        ))}

      </div>

      {/* Footer */}

      <div className="border-t border-slate-800 p-4">

        <p className="text-xs text-slate-500 text-center">
          Sentinel AI v1.0
        </p>

      </div>

    </div>
  );
}