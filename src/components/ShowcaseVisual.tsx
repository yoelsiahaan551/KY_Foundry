import type { PortfolioItem } from "@/data/services";

export function ShowcaseVisual({
  variant,
}: {
  variant: PortfolioItem["visualVariant"];
}) {
  switch (variant) {
    case "roblox-cyberpunk":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#121318]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(229,169,60,0.2),transparent_55%)]" />
          <svg
            viewBox="0 0 480 240"
            className="relative h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Isometric architectural city ground */}
            <path
              d="M0 182H480M0 202H480M0 224H480M80 172L20 240M160 172L120 240M240 172V240M320 172L360 240M400 172L460 240"
              stroke="rgba(244,242,238,0.09)"
              strokeWidth="1"
            />
            {/* Urban twilight buildings */}
            <g>
              <rect x="44" y="88" width="56" height="94" rx="3" fill="#1C1E25" stroke="#393D49" strokeWidth="1.5" />
              <rect x="54" y="102" width="14" height="6" rx="1" fill="#E5A93C" />
              <rect x="74" y="102" width="16" height="6" rx="1" fill="#E5A93C" fillOpacity="0.45" />
              <rect x="54" y="118" width="36" height="5" rx="1" fill="#F4F2EE" fillOpacity="0.35" />
              <rect x="54" y="132" width="24" height="5" rx="1" fill="#E5A93C" fillOpacity="0.7" />
            </g>
            <g>
              <rect x="128" y="42" width="76" height="140" rx="4" fill="#21242C" stroke="#E5A93C" strokeOpacity="0.7" strokeWidth="1.6" />
              <rect x="142" y="56" width="48" height="10" rx="2" fill="#E5A93C" />
              <rect x="142" y="76" width="20" height="8" rx="1.5" fill="#F4F2EE" fillOpacity="0.75" />
              <rect x="170" y="76" width="20" height="8" rx="1.5" fill="#F4F2EE" fillOpacity="0.3" />
              <rect x="142" y="94" width="48" height="6" rx="1.5" fill="#D97757" fillOpacity="0.7" />
              <rect x="142" y="110" width="32" height="6" rx="1.5" fill="#F4F2EE" fillOpacity="0.35" />
              <path d="M166 20V42" stroke="#E5A93C" strokeWidth="2" />
              <circle cx="166" cy="18" r="3.5" fill="#E5A93C" />
            </g>
            <g>
              <rect x="234" y="66" width="84" height="116" rx="4" fill="#1A1C23" stroke="#454957" strokeWidth="1.5" />
              <rect x="248" y="82" width="56" height="14" rx="2" fill="#262933" stroke="#E5A93C" strokeOpacity="0.5" strokeWidth="1" />
              <rect x="256" y="87" width="40" height="4" rx="1" fill="#F4F2EE" />
              <rect x="248" y="108" width="22" height="22" rx="2" fill="#242731" stroke="#525766" />
              <rect x="282" y="108" width="22" height="22" rx="2" fill="#242731" stroke="#E5A93C" strokeOpacity="0.45" />
            </g>
            <g>
              <rect x="346" y="96" width="86" height="86" rx="4" fill="#191B21" stroke="#393D49" strokeWidth="1.4" />
              <rect x="360" y="112" width="58" height="8" rx="1.5" fill="#E5A93C" fillOpacity="0.65" />
              <rect x="360" y="128" width="42" height="6" rx="1.5" fill="#F4F2EE" fillOpacity="0.35" />
              <rect x="360" y="142" width="50" height="6" rx="1.5" fill="#F4F2EE" fillOpacity="0.2" />
            </g>
            {/* Elevated skybridge */}
            <path d="M98 134H236" stroke="#E5A93C" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M98 139H236" stroke="#F4F2EE" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="6 6" />
            <path d="M318 148H352" stroke="#F4F2EE" strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0e0f13]/85 px-2.5 py-1 font-mono text-[10px] text-[#F4F2EE] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5A93C]" />
            ROBLOX STUDIO • RP CITY
          </div>
        </div>
      );

    case "roblox-fantasy":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#111417]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(52,211,153,0.16),transparent_58%)]" />
          <svg
            viewBox="0 0 480 240"
            className="relative h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Floating island stylized voxel rock */}
            <path
              d="M112 138L240 104L368 138L318 194L240 218L162 194L112 138Z"
              fill="#1C1F26"
              stroke="#464C59"
              strokeWidth="1.5"
            />
            <path
              d="M112 138L240 164L368 138L240 104L112 138Z"
              fill="#1F322B"
              stroke="#3B7A62"
              strokeWidth="1.4"
            />
            {/* Stone Citadel */}
            <rect x="206" y="54" width="68" height="72" rx="3" fill="#252831" stroke="#6B7080" strokeWidth="1.5" />
            <path d="M202 54L240 22L278 54H202Z" fill="#322C24" stroke="#E5A93C" strokeWidth="1.5" />
            <rect x="228" y="88" width="24" height="38" rx="12" fill="#111318" stroke="#E5A93C" strokeOpacity="0.8" strokeWidth="1.5" />
            {/* Warm & Emerald crystals */}
            <polygon points="154,126 168,88 182,126 168,140" fill="#34D399" fillOpacity="0.78" />
            <polygon points="304,124 316,92 328,124 316,136" fill="#E5A93C" fillOpacity="0.88" />
            <polygon points="336,134 344,114 352,134 344,142" fill="#F4F2EE" fillOpacity="0.7" />
            {/* Waterfall */}
            <path d="M266 158V226" stroke="#6EE7B7" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.45" />
            <path d="M266 158V226" stroke="#D1FAE5" strokeWidth="2" strokeDasharray="8 6" />
            {/* Mini floating islands */}
            <path d="M46 92L80 80L106 92L82 114L46 92Z" fill="#1D2027" stroke="#4D5361" />
            <path d="M380 86L416 74L444 86L418 108L380 86Z" fill="#1D2027" stroke="#4D5361" />
          </svg>
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0e0f13]/85 px-2.5 py-1 font-mono text-[10px] text-[#F4F2EE] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            CUSTOM TERRAIN • RPG WORLD
          </div>
        </div>
      );

    case "roblox-obby":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#131419]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(229,169,60,0.18),transparent_55%)]" />
          <svg
            viewBox="0 0 480 240"
            className="relative h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Stepping stylized obby platforms */}
            <g>
              <rect x="44" y="168" width="66" height="20" rx="5" fill="#23262F" stroke="#F4F2EE" strokeOpacity="0.6" strokeWidth="1.6" />
              <rect x="128" y="142" width="62" height="20" rx="5" fill="#2A2620" stroke="#E5A93C" strokeWidth="1.6" />
              <rect x="208" y="114" width="62" height="20" rx="5" fill="#29211E" stroke="#D97757" strokeWidth="1.6" />
              <rect x="288" y="86" width="62" height="20" rx="5" fill="#1D2A24" stroke="#34D399" strokeWidth="1.6" />
              <rect x="366" y="54" width="74" height="26" rx="6" fill="#E5A93C" fillOpacity="0.22" stroke="#E5A93C" strokeWidth="2" />
            </g>
            {/* Jump arc trail */}
            <path
              d="M78 166C95 128 135 128 158 140C178 102 215 100 238 112C258 76 296 74 318 84C340 44 374 42 402 52"
              stroke="#F4F2EE"
              strokeOpacity="0.5"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {/* Checkpoint flag */}
            <path d="M404 54V22" stroke="#E5A93C" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M405 24L430 32L405 40V24Z" fill="#E5A93C" />
          </svg>
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0e0f13]/85 px-2.5 py-1 font-mono text-[10px] text-[#F4F2EE] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97757]" />
            120 STAGES • TOWER OBBY
          </div>
        </div>
      );

    case "web-gaming":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#111216] p-4">
          <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#2b2e38] bg-[#16181e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/8 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
              </div>
              <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[9px] text-zinc-300">
                vortex-esports.vercel.app
              </span>
              <span className="font-mono text-[9px] text-[#25D366]">99/100</span>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
              <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#1d2028] p-3">
                <div className="space-y-1.5">
                  <div className="h-2 w-16 rounded bg-[#E5A93C]" />
                  <div className="h-3 w-4/5 rounded bg-[#F4F2EE]/85" />
                  <div className="h-2 w-3/5 rounded bg-white/25" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#F4F2EE] px-2.5 py-1 text-[9px] font-bold text-[#0C0D10]">
                    Join Tourney
                  </span>
                  <span className="rounded border border-white/15 px-2 py-1 text-[9px] text-zinc-300">
                    Live Stats
                  </span>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-2">
                <div className="flex-1 rounded-lg border border-white/10 bg-[#111318] p-2">
                  <div className="mb-1 font-mono text-[8px] text-zinc-400">ACTIVE PLAYERS</div>
                  <div className="font-mono text-sm font-bold text-[#F4F2EE]">12,480</div>
                  <div className="mt-1.5 flex items-end gap-1">
                    {[40, 65, 52, 85, 72, 95].map((h, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${h * 0.24}px` }}
                        className="flex-1 rounded-sm bg-[#E5A93C]"
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-[#25D366]/25 bg-[#25D366]/10 px-2.5 py-1.5 font-mono text-[9px] text-[#4ade80]">
                  ● Discord Synced
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "web-store":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#111216] p-4">
          <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#2b2e38] bg-[#16181e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/8 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
              </div>
              <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[9px] text-zinc-300">
                kurotopup.id
              </span>
              <span className="rounded-full bg-[#25D366]/20 px-1.5 py-0.5 font-mono text-[8px] text-[#4ade80]">
                WA ORDER
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 p-3">
              {[
                { label: "Robux 800", price: "Rp 135rb", highlight: false },
                { label: "VIP Pack", price: "Rp 290rb", highlight: true },
                { label: "Gamepass", price: "Rp 75rb", highlight: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex flex-col justify-between rounded-lg border p-2 ${
                    item.highlight
                      ? "border-[#E5A93C]/50 bg-[#E5A93C]/10"
                      : "border-white/10 bg-[#111318]"
                  }`}
                >
                  <div>
                    <div className="h-6 w-6 rounded-md bg-white/10" />
                    <div className="mt-2 text-[10px] font-semibold text-[#F4F2EE]">
                      {item.label}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#E5A93C]">
                      {item.price}
                    </div>
                    <div className="mt-1 rounded bg-[#25D366] py-0.5 text-center text-[8px] font-bold text-[#09120b]">
                      Beli via WA
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "web-agency":
      return (
        <div className="relative h-52 w-full overflow-hidden bg-[#111216] p-4">
          <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#2b2e38] bg-[#16181e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/8 px-3 py-2">
              <span className="font-mono text-[9px] font-semibold text-[#E5A93C]">
                NUSANTARA.DEV
              </span>
              <div className="flex gap-2">
                <span className="h-1.5 w-8 rounded bg-white/20" />
                <span className="h-1.5 w-8 rounded bg-white/20" />
                <span className="h-1.5 w-8 rounded bg-[#E5A93C]/70" />
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2.5 p-3">
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#1c1f27] p-2.5">
                <span className="font-mono text-[8px] text-[#E5A93C]">STUDIO PROFILE</span>
                <div className="space-y-1">
                  <div className="h-2.5 w-4/5 rounded bg-[#F4F2EE]/85" />
                  <div className="h-2.5 w-3/5 rounded bg-white/35" />
                </div>
                <div className="h-5 w-24 rounded bg-[#F4F2EE] text-center text-[8px] leading-5 font-bold text-[#0C0D10]">
                  Start Project
                </div>
              </div>
              <div className="grid grid-rows-2 gap-2">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#111318] px-2.5">
                  <span className="font-mono text-[9px] text-zinc-300">Deploy</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-[#F4F2EE]">
                    Vercel Free
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#111318] px-2.5">
                  <span className="font-mono text-[9px] text-zinc-300">Speed</span>
                  <span className="font-mono text-xs font-bold text-[#25D366]">0.6s</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
