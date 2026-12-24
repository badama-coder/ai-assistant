import { Orbit } from "lucide-react";
import React from "react";

type ThreadProps = {
  pending: boolean;
  turns: ChatTurn[];
};

export const Thread = ({ pending, turns }: ThreadProps) => {
  return (
    <div className="w-3xl py-10">
      {turns.map((turn, index) => (
        <div key={turn.id} className="w-full space-y-6">
          <div className="flex justify-end">
            <div className="rounded-3xl rounded-br-md max-w-[90%] px-5 py-3.5 wrap-break-word bg-[#134E4A80] ">{turn.prompt}</div>
          </div>
          <div>
            <div className="flex gap-2  ">
              <div className="border border-[#5EEAD433] size-9 flex justify-center items-center rounded-3xl bg-[#5EEAD41A]">
                <Orbit className="text-[#5EEAD4] size-5" />
              </div>
              <div className="space-y-2 flex flex-col max-w-[90%] break-words leading-7">
                <span>AI Assistant</span>
                <div className="flex items-center ">{turn.answer}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
