"use client";
import { usePathname } from "next/dist/client/components/navigation";
import { createContext, useContext, PropsWithChildren, useState } from "react";
import { generateAssistantImage } from "@/app/action";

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
  
  const send = async (prompt: string) => {
    if (isImagePage) {
      setIsGeneratingImage(true);
      const generatedImage = await generateAssistantImage(prompt);
      setIsGeneratingImage(false);
      setImage(generatedImage);
    } else {
      console.log("chat");
    }
};
return <WorkspaceContext.Provider value={{ error: "", image, pending: isGeneratingImage, send }}>{children}</WorkspaceContext.Provider>;
};
