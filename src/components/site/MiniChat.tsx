import { WhatsAppIcon } from "./icons";

export type MiniChatMessage = { from: "client" | "agent"; text: string };

export function MiniChat({ messages }: { messages: MiniChatMessage[] }) {
  return (
    <div className="border border-[#0E0E0E]/10 bg-[#F4F3EF]">
      <div className="flex items-center gap-2 border-b border-[#0E0E0E]/10 px-4 py-2.5">
        <WhatsAppIcon className="h-5 w-5" />
        <span className="text-xs font-medium uppercase tracking-wide text-[#53524C]">
          Agente de WhatsApp
        </span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] px-3 py-2 text-[0.8rem] leading-snug ${
              m.from === "agent"
                ? "ml-auto bg-[#0E0E0E] text-[#F4F3EF]"
                : "bg-white text-[#0E0E0E] shadow-sm"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
    </div>
  );
}
