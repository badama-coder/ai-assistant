import { UIMessage } from "ai";

const getText = (message: UIMessage) => {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
};

export const getChatTurns = (messages: UIMessage[]): ChatTurn[] => {
  const chatTurns = messages
    .map((message, index): ChatTurn | null => {
      if (message.role !== "user") return null;
      const nextMessage = messages[index + 1];
      return {
        id: message.id,
        prompt: getText(message),
        answer: nextMessage ? getText(nextMessage) : "",
      };
    })
    .filter((chat) => chat !== null);

  return chatTurns;
};
