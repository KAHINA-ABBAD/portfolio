/**
 * Décor de fond fixe : halos magenta et grands arcs lumineux dans les coins,
 * comme sur la maquette. Purement décoratif, ignoré par les lecteurs d'écran.
 */
export function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Halos : dégradés radiaux plutôt qu'un filtre de flou, bien plus légers à afficher sur téléphone */}
      <div className="absolute -top-72 -left-72 size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(192_38_211/0.22),transparent)]" />
      <div className="absolute -right-72 -bottom-80 size-[64rem] rounded-full bg-[radial-gradient(closest-side,rgb(234_60_156/0.22),transparent)]" />
      <div className="absolute top-1/3 left-1/2 size-[48rem] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(139_63_217/0.09),transparent)]" />
      {/* Arcs lumineux */}
      <div className="absolute -top-[30rem] -left-[22rem] size-[44rem] rounded-full border-[2px] border-rose/40 shadow-[0_0_60px_rgb(236_72_153/0.35)]" />
      <div className="absolute -right-[26rem] -bottom-[32rem] size-[52rem] rounded-full border-[2px] border-orchid/40 shadow-[0_0_80px_rgb(192_38_211/0.35)]" />
      <div className="absolute -right-[30rem] -bottom-[24rem] size-[52rem] rounded-full border border-rose/25" />
    </div>
  );
}
