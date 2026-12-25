"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { ArrowUp, Image as ImageIcon, MessageSquare, LoaderCircle } from "lucide-react";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
};

export const PromptInput = ({ mode }: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const { send, pending } = useWorkspaceContext();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await send(prompt);
    setPrompt("");
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-6 w-full max-w-3xl">
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
          <label className="sr-only" htmlFor={`${mode}-draft`}>
            {mode === "image" ? "Image description" : "Message draft"}
          </label>
          <Textarea
            id={`${mode}-draft`}
            className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
            placeholder={mode === "image" ? "Describe an image…" : "Ask anything..."}
            value={prompt}
            maxLength={8000}
            disabled={pending}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyUp={(event)=> {
              if(event.key !== "Enter") return;
              event.preventDefault();
              if (!pending && prompt.trim()) event.currentTarget.form?.requestSubmit()
            }}
          />
          <div className="flex items-center gap-2 px-1 pt-2 text-xs text-zinc-400">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            <span>{mode === "image" ? "Image generation" : "AI Assistant · Enter to send, Shift + Enter for a new line"}</span>
            <button
              type="submit"
              className=" shrink-0 flex gap-1 items-center ml-auto rounded-xl bg-teal-600 px-4 py-2 text-sm font-medium text-black hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              {pending ? <LoaderCircle className="size-4 animate-spin" /> : mode === "image" ? "+" : <ArrowUp className="size-4" />} {mode==="image"? " Generate" : " Send"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
