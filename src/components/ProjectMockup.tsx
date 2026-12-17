interface ProjectMockupProps {
  variant: 'printq' | 'social' | 'ecommerce';
}

export function ProjectMockup({ variant }: ProjectMockupProps) {
  if (variant === 'printq') {
    return (
      <div className="w-full h-full bg-[#ededeb] p-4 sm:p-6 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-black" />
            <span className="font-heading text-[13px] tracking-tight text-black">
              PrintQ / Queue Console
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-black/50">
            Live Queue
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          {[
            { id: '#PQ-1042', doc: 'CSE_Lab_Report.pdf', status: 'Printing', active: true },
            { id: '#PQ-1043', doc: 'Project_Synopsis_v2.pdf', status: 'Queued', active: false },
            { id: '#PQ-1044', doc: 'Resume_2026.pdf', status: 'Completed', active: false },
          ].map((job) => (
            <div
              key={job.id}
              className="flex items-center justify-between bg-white/90 border border-black/10 rounded-xl px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-mono text-black/45 shrink-0">
                  {job.id}
                </span>
                <span className="text-[13px] text-black truncate">{job.doc}</span>
              </div>
              <span
                className={`text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 ${
                  job.active
                    ? 'bg-black text-white border-black'
                    : 'bg-transparent text-black/70 border-black/15'
                }`}
              >
                {job.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-black/50 pt-2 border-t border-black/10">
          <span>3 active jobs</span>
          <span>MERN Stack</span>
        </div>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div className="w-full h-full bg-[#ededeb] p-4 sm:p-6 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <span className="font-heading text-[13px] tracking-tight text-black">
            Social Feed
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-black/25" />
            <span className="w-2 h-2 rounded-full bg-black/25" />
            <span className="w-2 h-2 rounded-full bg-black" />
          </div>
        </div>

        <div className="my-4 space-y-3">
          <div className="bg-white/90 border border-black/10 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-[11px] font-heading">
                NS
              </div>
              <div>
                <div className="text-[12px] font-medium text-black leading-none">
                  Nithin Sai
                </div>
                <div className="text-[10px] text-black/45 mt-0.5">Just now</div>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-2.5 w-4/5 rounded-full bg-black/10" />
              <div className="h-2.5 w-3/5 rounded-full bg-black/10" />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-black/15 text-black/70">
                Like
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-black/15 text-black/70">
                Comment
              </span>
            </div>
          </div>

          <div className="bg-white/60 border border-black/8 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-black/15" />
              <div className="h-2.5 w-28 rounded-full bg-black/10" />
            </div>
            <span className="text-[11px] text-black/45">Following</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-black/50 pt-2 border-t border-black/10">
          <span>Profiles · Posts · Feed</span>
          <span>REST API</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#ededeb] p-4 sm:p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between border-b border-black/10 pb-3">
        <span className="font-heading text-[13px] tracking-tight text-black">
          Storefront / Catalog
        </span>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-black text-white">
          Cart (2)
        </span>
      </div>

      <div className="my-4 grid grid-cols-2 gap-3">
        {[
          { name: 'Minimalist Tee', tag: 'Apparel' },
          { name: 'Canvas Tote', tag: 'Accessories' },
        ].map((item) => (
          <div
            key={item.name}
            className="bg-white/90 border border-black/10 rounded-xl p-3 flex flex-col justify-between gap-3"
          >
            <div className="h-16 rounded-lg bg-black/[0.04] border border-black/5 flex items-center justify-center">
              <span className="text-[10px] uppercase tracking-widest text-black/35">
                Preview
              </span>
            </div>
            <div>
              <div className="text-[12px] font-medium text-black leading-tight">
                {item.name}
              </div>
              <div className="text-[10px] text-black/50 mt-0.5">{item.tag}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-black/50 pt-2 border-t border-black/10">
        <span>Catalog · Cart · Orders</span>
        <span>Full-Stack</span>
      </div>
    </div>
  );
}
