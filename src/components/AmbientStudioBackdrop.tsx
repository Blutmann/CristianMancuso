"use client";

export function AmbientStudioBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FFFFFF] transition-colors duration-500 dark:bg-[#0B0B0E]"
    >
      {/* LIGHT MODE: Pure #FFFFFF behind Navbar (y = 0) with soft champagne/cream orbs in middle/lower third & diagonal refraction ribbon */}
      <div className="absolute inset-0 opacity-100 transition-opacity duration-500 dark:opacity-0">
        <div
          className="animate-orb-slow absolute top-[32%] -left-[8%] h-[62vh] w-[62vh] rounded-full blur-[86px] md:blur-[112px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,222,206,0.34) 0%, rgba(242,237,228,0.16) 52%, transparent 76%)",
          }}
        />
        <div
          className="animate-orb-reverse absolute top-[38%] -right-[8%] h-[60vh] w-[60vh] rounded-full blur-[90px] md:blur-[116px]"
          style={{
            background:
              "radial-gradient(circle, rgba(236,228,214,0.30) 0%, rgba(245,241,234,0.16) 52%, transparent 76%)",
          }}
        />
        <div
          className="animate-orb-drift-third absolute -bottom-[14%] left-[16%] h-[60vh] w-[60vh] rounded-full blur-[88px] md:blur-[112px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,222,206,0.32) 0%, rgba(242,237,228,0.18) 52%, transparent 76%)",
          }}
        />
        <div
          className="animate-orb-slow absolute top-[36%] left-[8%] h-[38vh] w-[84vw] -rotate-12 rounded-full blur-[82px] md:blur-[108px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(226,216,200,0.28) 0%, rgba(214,220,232,0.20) 48%, rgba(236,228,214,0.28) 100%)",
          }}
        />
      </div>

      {/* DARK MODE: Deep obsidian black (#0B0B0E) with restrained ~30% midnight navy ambient glow */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 dark:opacity-100">
        <div
          className="animate-orb-slow absolute -top-[10%] -left-[8%] h-[66vh] w-[66vh] rounded-full blur-[96px] md:blur-[124px]"
          style={{
            background:
              "radial-gradient(circle, rgba(22,35,59,0.28) 0%, rgba(22,35,59,0.14) 48%, transparent 74%)",
          }}
        />
        <div
          className="animate-orb-reverse absolute top-[24%] -right-[10%] h-[64vh] w-[64vh] rounded-full blur-[96px] md:blur-[124px]"
          style={{
            background:
              "radial-gradient(circle, rgba(28,42,68,0.22) 0%, rgba(20,24,34,0.14) 48%, transparent 75%)",
          }}
        />
        <div
          className="animate-orb-drift-third absolute -bottom-[14%] left-[16%] h-[58vh] w-[58vh] rounded-full blur-[94px] md:blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(22,35,59,0.26) 0%, rgba(24,27,36,0.14) 52%, transparent 76%)",
          }}
        />
        <div
          className="animate-orb-slow absolute top-[48%] left-[20%] h-[36vh] w-[70vw] -rotate-12 rounded-full blur-[104px] md:blur-[132px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(22,35,59,0.22) 0%, rgba(36,52,82,0.12) 50%, rgba(24,27,36,0.18) 100%)",
          }}
        />
      </div>

      {/* Subtle fine weave film grain */}
      <div className="atelier-grain absolute inset-0" />
    </div>
  );
}
