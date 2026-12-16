/**
 * Décor de fond fixe : halos magenta et grands arcs lumineux dans les coins,
 * comme sur la maquette. Purement décoratif, ignoré par les lecteurs d'écran.
 */
export function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-orchid/25 blur-[120px]" />
      <div className="absolute -right-40 -bottom-48 size-[40rem] rounded-full bg-rose/25 blur-[120px]" />
      <div className="absolute top-1/3 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]" />
      {/* Arcs lumineux */}
      <div className="absolute -top-[30rem] -left-[22rem] size-[44rem] rounded-full border-[2px] border-rose/40 shadow-[0_0_60px_rgb(236_72_153/0.35)]" />
      <div className="absolute -right-[26rem] -bottom-[32rem] size-[52rem] rounded-full border-[2px] border-orchid/40 shadow-[0_0_80px_rgb(192_38_211/0.35)]" />
      <div className="absolute -right-[30rem] -bottom-[24rem] size-[52rem] rounded-full border border-rose/25" />
    </div>
  );
}
