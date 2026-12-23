type GenerateImage = {
    url: string;
    prompt: string;
};

type Workspace ={
error: string | null;
image: GenerateImage | null;
pending: boolean;
send: (prompt: string) => Promise<void>;
};