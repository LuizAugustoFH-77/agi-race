export type ItemType =
  | 'overclock'
  | 'triple_overclock'
  | 'rlhf_missile'
  | 'glitch_peel'
  | 'token_shell'
  | 'alignment_shield'
  | 'context_emp';

export interface ItemDef {
  id: ItemType;
  name: string;
  shortDesc: string;
  emoji: string;
  color: string;
  glow: string;
  charges: number;
}

export const ITEMS: Record<ItemType, ItemDef> = {
  overclock: {
    id: 'overclock',
    name: 'GPU Overclock',
    shortDesc: 'Explosão de Turbo instantâneo!',
    emoji: '⚡',
    color: '#76b900',
    glow: '#a3e635',
    charges: 1,
  },
  triple_overclock: {
    id: 'triple_overclock',
    name: '3x Tensor Turbo',
    shortDesc: 'Três cargas seguidas de super velocidade!',
    emoji: '🔥',
    color: '#f97316',
    glow: '#fde047',
    charges: 3,
  },
  rlhf_missile: {
    id: 'rlhf_missile',
    name: 'Míssil RLHF',
    shortDesc: 'Persegue automaticamente o piloto à frente!',
    emoji: '🚀',
    color: '#ef4444',
    glow: '#fb7185',
    charges: 1,
  },
  glitch_peel: {
    id: 'glitch_peel',
    name: 'Alucinação 404',
    shortDesc: 'Solta uma armadilha glitch atrás do kart!',
    emoji: '🍌',
    color: '#eab308',
    glow: '#f472b6',
    charges: 1,
  },
  token_shell: {
    id: 'token_shell',
    name: 'Token Ricochete',
    shortDesc: 'Disparo veloz que ricocheteia nas barreiras!',
    emoji: '💠',
    color: '#06b6d4',
    glow: '#67e8f9',
    charges: 1,
  },
  alignment_shield: {
    id: 'alignment_shield',
    name: 'Escudo Constitucional',
    shortDesc: 'Invencível + velocidade extra + empurra rivais!',
    emoji: '🛡️',
    color: '#38bdf8',
    glow: '#fbbf24',
    charges: 1,
  },
  context_emp: {
    id: 'context_emp',
    name: 'EMP de Contexto',
    shortDesc: 'Raio global que trava todos os rivais à frente!',
    emoji: '⛈️',
    color: '#a855f7',
    glow: '#38bdf8',
    charges: 1,
  },
};

/** Mario-Kart-style rank-weighted roulette: leaders get traps/shields, underdogs get comebacks! */
export function rollItemForRank(rank: number, totalRacers: number): ItemType {
  const ratio = (rank - 1) / Math.max(1, totalRacers - 1); // 0 = 1st, 1 = last
  const r = Math.random();
  if (ratio < 0.25) {
    // Front-runners: bananas, shells, shield, single overclock
    if (r < 0.34) return 'glitch_peel';
    if (r < 0.62) return 'token_shell';
    if (r < 0.84) return 'overclock';
    return 'alignment_shield';
  }
  if (ratio < 0.65) {
    // Mid-pack: rockets, overclock, shells, peel, shield
    if (r < 0.28) return 'rlhf_missile';
    if (r < 0.50) return 'overclock';
    if (r < 0.68) return 'token_shell';
    if (r < 0.82) return 'glitch_peel';
    if (r < 0.94) return 'alignment_shield';
    return 'triple_overclock';
  }
  // Back-pack comeback items!
  if (r < 0.34) return 'triple_overclock';
  if (r < 0.60) return 'alignment_shield';
  if (r < 0.82) return 'rlhf_missile';
  return 'context_emp';
}
