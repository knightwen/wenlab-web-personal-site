"use client";
import Image from "next/image";
import { useRef } from "react";
export function Screenshot({ asset, alt, en }: { asset: string; alt: string; en: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const img = <Image src={"/portfolio/" + asset + ".webp"} alt={alt} width={1440} height={920} unoptimized />;
  return (
    <figure>
      <button
        type="button"
        className="shot"
        aria-label={(en ? "Enlarge image: " : "放大图片 · ") + alt}
        onClick={() => ref.current?.showModal()}
      >
        {img}
      </button>
      <dialog ref={ref} aria-label={alt}>
        <button type="button" onClick={() => ref.current?.close()} aria-label={en ? "Close" : "关闭"}>
          ×
        </button>
        {img}
      </dialog>
    </figure>
  );
}
