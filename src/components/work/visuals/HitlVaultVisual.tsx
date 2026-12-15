const col = "flex min-w-0 flex-col gap-1.5 rounded-md border-[1.5px] border-ink p-2";
const item = "break-words rounded border-[1.5px] border-ink bg-white p-1.5 text-[9px]";
const head = "text-[9px] font-extrabold";

export function HitlVaultVisual() {
  return (
    <div className="grid min-h-[262px] grid-cols-3 gap-2">
      <div className={`${col} bg-panel`}>
        <span className={head}>NEEDS ACTION</span>
        <div className={item}>email_client.md</div>
        <div className={item}>linkedin_post.md</div>
      </div>
      <div className={`${col} bg-note-yellow`}>
        <span className={head}>PENDING APPROVAL</span>
        <div className={item}>
          Plan: reply to invoice email
          <div className="mt-1.5 flex flex-wrap gap-1">
            <span className="rounded-[3px] border border-ink bg-green px-[5px] py-px text-[8px] font-extrabold">APPROVE</span>
            <span className="rounded-[3px] border border-ink bg-white px-[5px] py-px text-[8px] font-extrabold">REJECT</span>
          </div>
        </div>
        <div className={item}>Plan: X post (dry run)</div>
      </div>
      <div className={`${col} bg-note-green`}>
        <span className={head}>DONE</span>
        <div className={item}>audit_log.json ✓</div>
        <div className={`${item} !bg-pink font-bold`}>Weekly CEO briefing</div>
      </div>
    </div>
  );
}
