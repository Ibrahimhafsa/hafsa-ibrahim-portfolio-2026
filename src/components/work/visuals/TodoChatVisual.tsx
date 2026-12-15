const box = "size-[11px] shrink-0 rounded-[3px] border-[1.5px] border-ink";

export function TodoChatVisual() {
  return (
    <div className="flex min-h-[262px] gap-2.5">
      <div className="flex min-w-0 flex-[0_0_38%] flex-col gap-[7px] rounded-md border-[1.5px] border-ink bg-white p-2">
        <span className="text-[9px] font-extrabold">MY TASKS</span>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className={`${box} bg-green`} />
          <span className="line-through">Buy groceries</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className={box} />
          Submit report
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className={box} />
          Call the bank
        </div>
        <span className="mt-auto self-start rounded border border-ink bg-note-green px-[5px] py-0.5 text-[9px] font-bold">
          JWT · Better Auth
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-end gap-2">
        <div className="max-w-[85%] self-end rounded-[10px_10px_2px_10px] border-[1.5px] border-ink bg-sky px-[9px] py-[7px] text-[10px] font-semibold">
          add “submit report” for Friday
        </div>
        <div className="self-start rounded border border-ink bg-lilac px-1.5 py-0.5 text-[9px] font-extrabold">
          MCP · add_task()
        </div>
        <div className="max-w-[85%] self-start rounded-[10px_10px_10px_2px] border-[1.5px] border-ink bg-white px-[9px] py-[7px] text-[10px]">
          Done! “Submit report” is on your list for Friday.
        </div>
        <div className="flex h-[26px] items-center rounded-full border-[1.5px] border-ink bg-white px-2.5 text-[9px] text-[#6B6457]">
          Ask your tasks anything…
        </div>
      </div>
    </div>
  );
}
