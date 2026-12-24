"use client";
import { usePathname } from "next/dist/client/components/navigation";
import { createContext, useContext, PropsWithChildren, useState } from "react";
import { generateAssistantImage } from "@/app/action";
import { useChat } from "@ai-sdk/react";
import { chatTransport } from "@/lib/server-chat-transport";
import { getChatTurns } from "@/lib/chat-messages";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspaceContext must be used within a WorkspaceProvider");
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);
  
  const {messages, sendMessage, status, error} = useChat({transport: chatTransport});

  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;
  const turns = getChatTurns(messages);

  const send = async (prompt: string): Promise<boolean> => {
    try {

    if (isImagePage) {
      setImage(null);
      setIsGeneratingImage(true);
      const generatedImage = await generateAssistantImage(prompt);
      setIsGeneratingImage(false);
      setImage(generatedImage);
    } else {
      await sendMessage({text:prompt});
    };
    return true;
  } catch {
    return false;
  }
};
return <WorkspaceContext.Provider value={{ turns, image, pending , send }}>{children}</WorkspaceContext.Provider>;
};
