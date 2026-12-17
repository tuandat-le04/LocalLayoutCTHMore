/**
 * Unified single-tone gradient-transition card color system ("Hiệu ứng chuyển tiếp đậm dần") across CityHouse More.
 *
 * Each card uses a directional gradient (`bg-gradient-to-br`) whose `to-` stop seamlessly hands off
 * to the next card's `from-` stop, creating a continuous visual flow within ONE cohesive tone:
 *
 * - Light-surface grids (Warm Cream -> Sand -> Warm Bronze-Taupe):
 *   #FFFEFB/#F7F3EE -> #F4EFEA -> #EDE4D5 -> #E5D9C5 -> #DDD0BC -> #D3C2A8 -> #CBB89D
 * - Dark-surface grids (Elevated Navy -> Midnight Navy):
 *   #283E85 -> #1D2E66 -> #162350 -> #101B3F -> #0C1430 -> #0A1128
 *
 * All Tailwind classes are complete static strings so Tailwind v4 scans and emits every utility.
 */

const LIGHT_SHARED_TOKENS = {
  isDark: false,
  title: 'text-[#0F1A41]',
  titleHover: 'group-hover:text-[#8A5A3D]',
  body: 'text-[#0F1A41]/80',
  muted: 'text-[#0F1A41]/60',
  accent: 'text-[#8A5A3D]',
  numGhost: 'text-[#0F1A41]/25 group-hover:text-[#8A5A3D]',
  divider: 'border-[#0F1A41]/12',
  cta: 'text-[#0F1A41] group-hover:text-[#8A5A3D]',
  pill: 'bg-[#FFFEFB]/90 text-[#0F1A41]/85 border-[#0F1A41]/12',
  brandPill: 'bg-[#0F1A41] text-white',
  subBox: 'bg-[#FFFEFB]/85 border-[#0F1A41]/10 text-[#0F1A41]',
  iconBox: 'bg-[#B9887B]/12 border-[#B9887B]/30 text-[#8A5A3D]',
  outlineBtn:
    'border-[#0F1A41]/25 text-[#0F1A41] hover:border-[#8A5A3D] hover:bg-[#8A5A3D] hover:text-white',
  solidBtn: 'bg-[#0F1A41] hover:bg-[#8A5A3D] text-white',
  dot: 'bg-[#8A5A3D]',
  badgeGreen: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  tagChip: 'bg-[#B9887B]/15 text-[#8A5A3D] border-[#B9887B]/25',
  goldAccent: 'text-[#9A6F1C]',
  checkVariant: 'copper',
};

const DEEP_SAND_SHARED_TOKENS = {
  ...LIGHT_SHARED_TOKENS,
  body: 'text-[#0F1A41]/85',
  muted: 'text-[#0F1A41]/70',
  accent: 'text-[#6E432A]',
  titleHover: 'group-hover:text-[#6E432A]',
  numGhost: 'text-[#0F1A41]/30 group-hover:text-[#6E432A]',
  divider: 'border-[#0F1A41]/15',
  cta: 'text-[#0F1A41] group-hover:text-[#6E432A]',
  pill: 'bg-[#FFFEFB]/90 text-[#0F1A41] border-[#0F1A41]/15',
  subBox: 'bg-[#FFFEFB]/80 border-[#0F1A41]/12 text-[#0F1A41]',
  iconBox: 'bg-[#FFFEFB]/85 border-[#8A5A3D]/35 text-[#6E432A]',
  dot: 'bg-[#6E432A]',
  tagChip: 'bg-[#FFFEFB]/80 text-[#6E432A] border-[#8A5A3D]/30',
  goldAccent: 'text-[#7A5210]',
};

const DARK_SHARED_TOKENS = {
  isDark: true,
  title: 'text-white',
  titleHover: 'group-hover:text-[#EAB2A2]',
  body: 'text-white/80',
  muted: 'text-white/60',
  accent: 'text-[#B9887B]',
  numGhost: 'text-white/25 group-hover:text-[#B9887B]',
  divider: 'border-white/15',
  cta: 'text-white group-hover:text-[#B9887B]',
  pill: 'bg-white/10 text-white/90 border-white/15',
  brandPill: 'bg-[#B9887B] text-white',
  subBox: 'bg-white/[0.08] border-white/15 text-white/90',
  iconBox: 'bg-white/10 border-[#B9887B]/35 text-[#B9887B]',
  outlineBtn:
    'border-white/25 text-white hover:border-[#B9887B] hover:bg-[#B9887B] hover:text-white',
  solidBtn: 'bg-[#B9887B] hover:bg-[#A37367] text-white',
  dot: 'bg-[#B9887B]',
  badgeGreen: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  tagChip: 'bg-white/10 text-[#EAB2A2] border-white/15',
  goldAccent: 'text-[#D5B06A]',
  checkVariant: 'copper',
};

const LIGHT_TIERS = {
  whiteOnCream: {
    card: 'bg-gradient-to-br from-[#FFFEFB] via-[#FAF6F0] to-[#F4EFEA] border-[#0F1A41]/10 text-[#0F1A41]',
    cardHover: 'hover:border-[#B9887B]/65 hover:shadow-lg',
    ...LIGHT_SHARED_TOKENS,
    pill: 'bg-[#F4EFEA] text-[#0F1A41]/80 border-[#0F1A41]/12',
    subBox: 'bg-[#F4EFEA]/85 border-[#0F1A41]/10 text-[#0F1A41]',
  },
  linenOnWhite: {
    card: 'bg-gradient-to-br from-[#F7F3EE] via-[#F2ECE3] to-[#EDE4D5] border-[#0F1A41]/12 text-[#0F1A41]',
    cardHover: 'hover:border-[#B9887B]/65 hover:shadow-lg',
    ...LIGHT_SHARED_TOKENS,
    pill: 'bg-white text-[#0F1A41]/80 border-[#0F1A41]/12',
    subBox: 'bg-white/90 border-[#0F1A41]/10 text-[#0F1A41]',
  },
  creamMid: {
    card: 'bg-gradient-to-br from-[#F4EFEA] via-[#EFE7DA] to-[#EDE4D5] border-[#0F1A41]/13 text-[#0F1A41]',
    cardHover: 'hover:border-[#8A5A3D]/60 hover:shadow-lg',
    ...LIGHT_SHARED_TOKENS,
  },
  sand: {
    card: 'bg-gradient-to-br from-[#EDE4D5] via-[#E9DFCE] to-[#E5D9C5] border-[#0F1A41]/15 text-[#0F1A41]',
    cardHover: 'hover:border-[#8A5A3D]/65 hover:shadow-lg',
    ...LIGHT_SHARED_TOKENS,
  },
  sandDeep: {
    card: 'bg-gradient-to-br from-[#E5D9C5] via-[#E1D4BE] to-[#DDD0BC] border-[#0F1A41]/18 text-[#0F1A41]',
    cardHover: 'hover:border-[#6E432A]/65 hover:shadow-lg',
    ...DEEP_SAND_SHARED_TOKENS,
  },
  taupeMid: {
    card: 'bg-gradient-to-br from-[#DDD0BC] via-[#D8C9B2] to-[#D3C2A8] border-[#0F1A41]/20 text-[#0F1A41]',
    cardHover: 'hover:border-[#6E432A]/70 hover:shadow-lg',
    ...DEEP_SAND_SHARED_TOKENS,
  },
  taupeDeep: {
    card: 'bg-gradient-to-br from-[#D3C2A8] via-[#CFBDA2] to-[#CBB89D] border-[#0F1A41]/22 text-[#0F1A41]',
    cardHover: 'hover:border-[#6E432A]/75 hover:shadow-lg',
    ...DEEP_SAND_SHARED_TOKENS,
  },
};

const DARK_SECTION_TIERS = [
  {
    card: 'bg-gradient-to-br from-[#283E85] via-[#223573] to-[#1D2E66] border-white/20 text-white',
    cardHover: 'hover:border-[#B9887B] hover:shadow-xl',
    ...DARK_SHARED_TOKENS,
  },
  {
    card: 'bg-gradient-to-br from-[#1D2E66] via-[#19285A] to-[#162350] border-white/16 text-white',
    cardHover: 'hover:border-[#B9887B] hover:shadow-xl',
    ...DARK_SHARED_TOKENS,
  },
  {
    card: 'bg-gradient-to-br from-[#162350] via-[#131F47] to-[#101B3F] border-white/14 text-white',
    cardHover: 'hover:border-[#B9887B] hover:shadow-xl',
    ...DARK_SHARED_TOKENS,
  },
  {
    card: 'bg-gradient-to-br from-[#101B3F] via-[#0E1737] to-[#0C1430] border-white/12 text-white',
    cardHover: 'hover:border-[#B9887B] hover:shadow-xl',
    ...DARK_SHARED_TOKENS,
  },
  {
    card: 'bg-gradient-to-br from-[#0C1430] via-[#0B122C] to-[#0A1128] border-[#B9887B]/35 text-white',
    cardHover: 'hover:border-[#B9887B] hover:shadow-xl',
    ...DARK_SHARED_TOKENS,
  },
];

/**
 * Returns progressive single-tone gradient card theme tokens for a card at `index` of `total`.
 *
 * @param {number} index - Zero-based index of the card in the section grid/list
 * @param {number} total - Total number of cards in the grid/list
 * @param {{ surface?: 'cream' | 'white' | 'dark' }} [options]
 */
export function getCardStepTheme(index, total, options = {}) {
  const { surface = 'cream' } = options;
  const safeTotal = Math.max(1, total || 1);
  const safeIdx = Math.min(Math.max(0, index || 0), safeTotal - 1);

  if (surface === 'dark') {
    if (safeTotal === 1) return DARK_SECTION_TIERS[2];
    if (safeTotal === 2) return DARK_SECTION_TIERS[safeIdx === 0 ? 0 : 4];
    if (safeTotal === 3) return DARK_SECTION_TIERS[[0, 2, 4][safeIdx]];
    if (safeTotal === 4) return DARK_SECTION_TIERS[[0, 1, 3, 4][safeIdx]];
    if (safeTotal === 5) return DARK_SECTION_TIERS[safeIdx];
    const mapped = Math.round((safeIdx / (safeTotal - 1)) * 4);
    return DARK_SECTION_TIERS[mapped];
  }

  const firstTier = surface === 'white' ? LIGHT_TIERS.linenOnWhite : LIGHT_TIERS.whiteOnCream;

  if (safeTotal === 1) return firstTier;
  if (safeTotal === 2) {
    return safeIdx === 0 ? firstTier : LIGHT_TIERS.sandDeep;
  }
  if (safeTotal === 3) {
    return [firstTier, LIGHT_TIERS.sand, LIGHT_TIERS.taupeDeep][safeIdx];
  }
  if (safeTotal === 4) {
    return [firstTier, LIGHT_TIERS.sand, LIGHT_TIERS.sandDeep, LIGHT_TIERS.taupeDeep][safeIdx];
  }
  if (safeTotal === 5) {
    return [
      firstTier,
      LIGHT_TIERS.creamMid,
      LIGHT_TIERS.sand,
      LIGHT_TIERS.sandDeep,
      LIGHT_TIERS.taupeDeep,
    ][safeIdx];
  }

  const sixStepScale = [
    firstTier,
    LIGHT_TIERS.creamMid,
    LIGHT_TIERS.sand,
    LIGHT_TIERS.sandDeep,
    LIGHT_TIERS.taupeMid,
    LIGHT_TIERS.taupeDeep,
  ];
  const mapped = Math.round((safeIdx / (safeTotal - 1)) * 5);
  return sixStepScale[mapped];
}
