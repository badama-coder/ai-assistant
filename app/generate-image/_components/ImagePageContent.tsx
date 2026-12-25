"use client";

import type { PropsWithChildren } from "react";
import { Download, Image as ImageIcon, LoaderCircle } from "lucide-react";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending } = useWorkspaceContext();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Draft a description of a scene, subject, or style.</p>
          </div>
          {children}
        </section>
        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>

          {image ? (
            <div className="flex flex-col items-center py-5 aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-white/3">
              <img src={image.url} alt={image.prompt} className="size-128 rounded-xl" />
              <div className="flex justify-between w-full items-center px-5 mt-5">
                <div className="text-[#A1A1AA] text-sm">{image.prompt}</div>
                <a href={image.url} download="generated-image.png">
                  <button className="flex gap-2 text-[#042F2E] bg-[#5EEAD4] rounded-xl p-2 px-3 text-sm font-medium">
                    <Download className="size-5" /> Download{" "}
                  </button>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid min-h-80 place-items-center rounded-3xl border border-white/10 bg-white/3 p-4 sm:min-h-112">
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10 text-teal-300">
                  {pending ? <LoaderCircle className="size-4 animate-spin" /> : <ImageIcon size={22} />}
                </div>
                <p className="font-medium text-zinc-200">{pending ? "Creating your image…" : "No image available"}</p>
                <p className="text-sm leading-6 text-zinc-500">{pending ? " " : "Image generation is currently unavailable."}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
