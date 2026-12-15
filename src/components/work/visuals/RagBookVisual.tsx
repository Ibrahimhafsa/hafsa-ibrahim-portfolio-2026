const line = "h-1.5 rounded-[3px] bg-skeleton";

export function RagBookVisual() {
  return (
    <div className="relative flex min-h-[262px] gap-2.5">
      <div className="flex min-w-0 flex-[0_0_34%] flex-col gap-1.5 rounded-md border-[1.5px] border-ink bg-panel p-2 text-[9px] font-bold">
        <span className="font-extrabold">MODULES</span>
        <span className="rounded-[3px] border border-ink bg-yellow px-[5px] py-[3px]">1 · Physical AI</span>
        <span className="px-[5px] py-[3px]">2 · ROS 2</span>
        <span className="px-[5px] py-[3px]">3 · Digital twins</span>
        <span className="px-[5px] py-[3px]">4 · NVIDIA Isaac</span>
        <span className="px-[5px] py-[3px]">5 · VLA models</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
        <div className="font-display text-base">WHAT IS PHYSICAL AI?</div>
        <div className={line} />
        <div className={`${line} w-[88%]`} />
        <div className={`${line} w-[94%]`} />
        <div className="h-[54px] rounded-md border-[1.5px] border-ink bg-lilac" />
        <div className={`${line} w-[70%]`} />
      </div>
      <div className="absolute bottom-1 right-1 flex w-[150px] max-w-[60%] flex-col gap-[5px] rounded-[10px] border-2 border-ink bg-white p-2 shadow-hard-sm">
        <span className="self-start rounded border border-ink bg-pink px-1.5 py-px text-[9px] font-extrabold">ASK AI</span>
        <span className="text-[9px] leading-snug">Answers from the book, retrieved from Qdrant.</span>
      </div>
    </div>
  );
}
