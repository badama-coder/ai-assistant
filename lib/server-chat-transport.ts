import { streamChat } from "@/app/action";
import { ChatTransport, UIMessage } from "ai";

export const chatTransport: ChatTransport<UIMessage> = {
    sendMessages: streamChat,
    reconnectToStream: async ()=> null,
}