import { Orbit } from "lucide-react";
import { useEffect, useRef } from "react";

type ThreadProps = {
  pending: boolean;
  turns: ChatTurn[];
};

export const Thread = ({ pending, turns }: ThreadProps) => {
  const tail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    tail.current?.scrollIntoView({ block: "end" });
  }, [turns.length, turns.at(-1)?.answer.length, pending]);

  return (
    <div className="w-3xl py-10 space-y-6">
      {turns.map((turn) => (
        <div key={turn.id} className="w-full space-y-6">
          <div className="flex justify-end">
            <div className="rounded-3xl rounded-br-md max-w-[90%] px-5 py-3.5 wrap-break-word bg-[#134E4A80] ">{turn.prompt}</div>
          </div>
          <div>
            <div className="flex gap-2  ">
              <div className="border border-[#5EEAD433] size-9 flex justify-center items-center rounded-3xl bg-[#5EEAD41A]">
                <Orbit className="text-[#5EEAD4] size-5" />
              </div>
              <div className="space-y-2 flex flex-col max-w-[90%] break-words leading-7 whitespace-pre-line">
                <span className="text-sm">AI Assistant</span>
                {pending && !turn.answer ? <div className="w-5 h-5 rounded-full border-4 border-gray-300 border-t-black animate-spin" /> : <div className="flex items-center ">{turn.answer}</div>}
              </div>
            </div>
          </div>
        </div>
      ))}
      <div ref={tail} />
    </div>
  );
};
