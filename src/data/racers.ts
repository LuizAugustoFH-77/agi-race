export interface RacerProfile {
  id: string;
  name: string;
  title: string;
  org: string;
  kartName: string;
  quote: string;
  color: string;
  accent: string;
  modelPath: string;
  engineType: 'agile' | 'gt';
  stats: {
    speed: number;    // 1..10
    accel: number;    // 1..10
    handling: number; // 1..10
    drift: number;    // 1..10
  };
}

export const RACERS: RacerProfile[] = [
  {
    id: 'sam_altman',
    name: 'Sam Altman',
    title: 'CEO & Scaling Whisperer',
    org: 'OpenAI',
    kartName: 'GPT-5 Roadster',
    quote: '"Mais compute, mais turbo, zero freios!"',
    color: '#10b981',
    accent: '#e2fff8',
    modelPath: '/models/racers/sam_altman.glb',
    engineType: 'agile',
    stats: { speed: 8, accel: 9, handling: 8, drift: 8 },
  },
  {
    id: 'tibo',
    name: 'Tibo',
    title: 'Codex Lead · 14º Café do Dia',
    org: 'OpenAI Codex',
    kartName: 'Codex Ship-It',
    quote: '"Dormir? Só depois de cruzar a linha de chegada!"',
    color: '#06b6d4',
    accent: '#6366f1',
    modelPath: '/models/racers/tibo.glb',
    engineType: 'agile',
    stats: { speed: 9, accel: 10, handling: 7, drift: 9 },
  },
  {
    id: 'dario_amodei',
    name: 'Dario Amodei',
    title: 'Guardião do Alinhamento',
    org: 'Anthropic',
    kartName: 'Claude Warmth GT',
    quote: '"Drift responsável, curva constitucional e podium seguro."',
    color: '#e0724a',
    accent: '#fcead2',
    modelPath: '/models/racers/dario_amodei.glb',
    engineType: 'agile',
    stats: { speed: 8, accel: 8, handling: 10, drift: 9 },
  },
  {
    id: 'jensen_huang',
    name: 'Jensen Huang',
    title: 'Lenda da Jaqueta de Couro',
    org: 'NVIDIA',
    kartName: 'RTX Blackwell Beast',
    quote: '"Quanto mais você drifta, mais FPS você ganha!"',
    color: '#76b900',
    accent: '#1b1f23',
    modelPath: '/models/racers/jensen_huang.glb',
    engineType: 'gt',
    stats: { speed: 10, accel: 7, handling: 7, drift: 10 },
  },
  {
    id: 'demis_hassabis',
    name: 'Demis Hassabis',
    title: 'Mestre do AlphaZero',
    org: 'Google DeepMind',
    kartName: 'AlphaZero Arrow',
    quote: '"Já calculei as próximas 47 curvas com busca em árvore."',
    color: '#2563eb',
    accent: '#fbbf24',
    modelPath: '/models/racers/demis_hassabis.glb',
    engineType: 'gt',
    stats: { speed: 9, accel: 8, handling: 9, drift: 8 },
  },
  {
    id: 'andrej_karpathy',
    name: 'Andrej Karpathy',
    title: 'Mago do Vibe Coding',
    org: 'Eureka Labs',
    kartName: 'NanoGPT Buggy',
    quote: '"Construí esse kart do zero em 300 linhas de código."',
    color: '#f97316',
    accent: '#fde047',
    modelPath: '/models/racers/andrej_karpathy.glb',
    engineType: 'agile',
    stats: { speed: 8, accel: 9, handling: 9, drift: 9 },
  },
  {
    id: 'yann_lecun',
    name: 'Yann LeCun',
    title: 'Campeão dos World Models',
    org: 'Meta / AMI',
    kartName: 'JEPA World GT',
    quote: '"Autoregressivo não faz essa curva — só JEPA faz!"',
    color: '#1d4ed8',
    accent: '#ef4444',
    modelPath: '/models/racers/yann_lecun.glb',
    engineType: 'gt',
    stats: { speed: 9, accel: 7, handling: 8, drift: 8 },
  },
  {
    id: 'ilya_sutskever',
    name: 'Ilya Sutskever',
    title: 'Oráculo da Superinteligência',
    org: 'SSI',
    kartName: 'Singularity Halo',
    quote: '"Se você sentir a curva, a curva se dobra pra você."',
    color: '#eab308',
    accent: '#181824',
    modelPath: '/models/racers/ilya_sutskever.glb',
    engineType: 'agile',
    stats: { speed: 9, accel: 9, handling: 9, drift: 10 },
  },
  {
    id: 'elon_musk',
    name: 'Elon Musk',
    title: 'Piloto Cyber-Caótico',
    org: 'xAI',
    kartName: 'Grok Cyber-Kart',
    quote: '"Aço inoxidável, modo Ludicrous e nada de para-choque!"',
    color: '#94a3b8',
    accent: '#38bdf8',
    modelPath: '/models/racers/elon_musk.glb',
    engineType: 'gt',
    stats: { speed: 10, accel: 8, handling: 6, drift: 8 },
  },
  {
    id: 'fei_fei_li',
    name: 'Fei-Fei Li',
    title: 'Arquiteta da Inteligência Espacial',
    org: 'World Labs',
    kartName: 'Spatial Prism',
    quote: '"Enxergo cada linha de corrida em 3D perfeito."',
    color: '#db2777',
    accent: '#6366f1',
    modelPath: '/models/racers/fei_fei_li.glb',
    engineType: 'agile',
    stats: { speed: 8, accel: 9, handling: 10, drift: 9 },
  },
];
