type GenerateImage = {
    url: string;
    prompt: string;
};

type ChatTurn ={
    id: string;
    prompt: string;
    answer: string;
}

type Workspace ={
turns: ChatTurn[];
image: GenerateImage | null;
pending: boolean;
send: (prompt: string) => Promise<boolean>;
};