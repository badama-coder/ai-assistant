"use client";
import { PromptInput, Welcome } from "./_components";
import { Thread } from "./_components/chat/Thread";
import { useWorkspaceContext } from "./_components/workspace/WorkspaceProvider";

const Page = () => {
  const { turns, pending } = useWorkspaceContext();

  if (turns.length || pending) {
    return (
      <main className="flex h-screen min-w-0 flex-1 flex-col items-center overflow-y-auto bg-[#091414]">
        <div className="flex-1 flex justify-center ">
          <Thread pending={pending} turns={turns} />
        </div>
        <div className="w-3xl h-fit absolute bottom-3">
          <PromptInput mode="chat" />
        </div>
      </main>
    );
  }

  return (
    <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
      <Welcome>
        <PromptInput mode="chat" />
      </Welcome>
    </main>
  );
};

export default Page;
