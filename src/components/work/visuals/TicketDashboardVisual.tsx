const stat = "rounded-md border-[1.5px] border-ink p-[7px] text-[9px] font-extrabold";
const num = "m-0 mt-0.5 font-display text-lg font-normal";
const row = "flex items-center gap-2 rounded-md border-[1.5px] border-[#E2DCCF] bg-white px-2 py-1.5";

export function TicketDashboardVisual() {
  return (
    <div className="flex min-h-[262px] flex-col gap-[9px]">
      <div className="grid grid-cols-3 gap-2">
        <div className={`${stat} bg-sky`}>
          OPEN<p className={num}>12</p>
        </div>
        <div className={`${stat} bg-yellow`}>
          IN PROGRESS<p className={num}>5</p>
        </div>
        <div className={`${stat} bg-mint`}>
          RESOLVED<p className={num}>28</p>
        </div>
      </div>
      <div className="rounded-md border-[1.5px] border-ink bg-white p-1.5">
        <svg width="100%" height="54" viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <polyline points="0,44 40,38 80,40 120,26 160,30 200,16 240,20 300,8" fill="none" stroke="#FF6B4A" strokeWidth="3" />
          <polyline points="0,50 40,46 80,44 120,40 160,36 200,34 240,28 300,24" fill="none" stroke="#141414" strokeWidth="2" strokeDasharray="5 4" />
        </svg>
      </div>
      <div className="flex gap-1.5">
        <div className="h-[22px] flex-1 rounded-[5px] border-[1.5px] border-ink bg-white" />
        <div className="h-[22px] w-14 rounded-[5px] border-[1.5px] border-ink bg-lilac" />
      </div>
      <div className={row}>
        <div className="h-1.5 flex-1 rounded-[3px] bg-skeleton" />
        <span className="rounded bg-sky px-1.5 py-px text-[9px] font-bold">OPEN</span>
      </div>
      <div className={row}>
        <div className="h-1.5 flex-1 rounded-[3px] bg-skeleton" />
        <span className="rounded bg-yellow px-1.5 py-px text-[9px] font-bold">WORKING</span>
      </div>
    </div>
  );
}
