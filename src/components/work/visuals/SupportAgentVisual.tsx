const tool = "break-words rounded-[5px] border-[1.5px] border-ink px-1 py-[5px] text-[9px] font-bold @[340px]:px-[7px] @[340px]:text-[10px]";
const source = "rounded-md border-[1.5px] border-ink px-0.5 py-2 text-center text-[10px] font-extrabold @[340px]:px-2 @[340px]:text-[11px]";

export function SupportAgentVisual() {
  return (
    <div className="flex min-h-[262px] items-center gap-2 @[340px]:gap-2.5">
      <div className="flex flex-[0_0_66px] flex-col gap-2.5 @[340px]:flex-[0_0_96px]">
        <span className={`${source} bg-pink`}>GMAIL</span>
        <span className={`${source} bg-mint`}>WHATSAPP</span>
        <span className={`${source} bg-sky`}>WEB FORM</span>
      </div>
      <svg className="hidden shrink-0 @[340px]:block" width="34" height="110" viewBox="0 0 34 110" aria-hidden="true" focusable="false">
        <path d="M2 14 C20 14 18 55 32 55 M2 55 H32 M2 96 C20 96 18 55 32 55" fill="none" stroke="#141414" strokeWidth="2" />
      </svg>
      <div className="flex shrink-0 flex-col items-center gap-1.5 rounded-[10px] border-2 border-ink bg-lilac px-1 py-3 @[340px]:px-2.5">
        <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true" focusable="false">
          <g fill="none" stroke="#141414" strokeWidth="2.5">
            <rect x="3" y="7" width="28" height="20" rx="6" fill="#fff" />
            <circle cx="12" cy="17" r="2.5" fill="#141414" />
            <circle cx="22" cy="17" r="2.5" fill="#141414" />
            <path d="M17 1v6" />
          </g>
        </svg>
        <span className="text-[11px] font-extrabold">AGENT</span>
        <span className="rounded border border-ink bg-white px-[5px] py-px text-[9px] font-bold">via Kafka</span>
      </div>
      <svg className="hidden shrink-0 @[340px]:block" width="24" height="20" viewBox="0 0 24 20" aria-hidden="true" focusable="false">
        <path d="M2 10 H20 M14 4 l6 6 -6 6" fill="none" stroke="#141414" strokeWidth="2" />
      </svg>
      <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
        <span className={`${tool} bg-white`}>search_kb()</span>
        <span className={`${tool} bg-white`}>create_ticket()</span>
        <span className={`${tool} bg-white`}>get_history()</span>
        <span className={`${tool} bg-peach`}>escalate_human()</span>
        <span className={`${tool} bg-mint`}>send_reply()</span>
      </div>
    </div>
  );
}
