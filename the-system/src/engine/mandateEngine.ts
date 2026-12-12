import {
  getPendingMandate,
  openMandate as openMandateQuery,
  createMandate,
  getSystemState,
  setSystemState,
  addCosmetic,
  findCosmetic,
  getEquippedCosmetics,
  equipCosmetic,
} from '../db/queries';
import type { MandateTier } from '../types';
import { differenceInDays, parseISO } from 'date-fns';

export interface LootEntry {
  type: string;
  weight: number;
  items: string[];
}

export interface LootResult {
  type: string;
  name: string;
}

const SCROLLS = [
  'O homem que move uma montanha começa carregando pequenas pedras.',
  'A sua disciplina de hoje é a sua liberdade de amanhã.',
  'A forja não pergunta se você está pronto. Pergunta apenas se você entrará.',
  'A fraqueza é uma escolha. A força também.',
  'Você não é moldado nos momentos de facilidade. Você é moldado no fogo.',
  'O Sistema vê o que os outros não veem: o seu potencial.',
  'Cada alvorada que você reivindica é uma vitória contra o seu antigo eu.',
  'Silêncio não é ausência. É maestria.',
  'O ferro se lembra de cada repetição. O seu futuro também.',
  'Um rei não é coroado. Ele se coroa por meio da conquista diária.',
  'O pergaminho se abre para quem busca. Você buscou. Você encontrou.',
  'A constância é o trono sobre o qual a grandeza se assenta.',
  'A noite pertence a quem mereceu o seu descanso.',
  'O seu pacto não é com os outros. É consigo mesmo.',
  'Quando o mundo dorme, os disciplinados se levantam.',
  'Não há atalho para o cume. Apenas passos.',
  'O Sistema não julga o seu passado. Apenas o seu presente.',
  'O que você resiste hoje se torna o que você conquista amanhã.',
  'Um império se constrói um dia disciplinado de cada vez.',
  'Você não foi escolhido ao acaso. O Sistema vê o seu fogo.',
];

const TITLES_COMMON = [
  'Quebra-Pedras', 'Arauto da Aurora', 'Vontade de Ferro', 'Vigia da Noite',
  'Caminhante', 'Guardião das Brasas', 'Sacudidor de Poeira', 'Atado ao Juramento',
  'Portador da Bravura', 'Mente de Aço',
];

const TITLES_RARE = [
  'Conquistador das Sombras', 'Forjado em Chamas', 'Caçador de Coroas',
  'Andarilho do Vazio', 'Portador da Tempestade',
];

const TITLES_LEGENDARY = [
  'O Soberano', 'Escolhido do Sistema', 'O Inquebrável',
  'Vontade Divina', 'O Transcendente',
];

const ACCESSORIES = [
  'Cicatriz de Batalha', 'Brinco de Ferro', 'Pintura de Guerra', 'Tatuagem de Pixel',
  'Tapa-Olho', 'Pingente de Corrente',
];

export const LOOT_TABLES: Record<string, LootEntry[]> = {
  BRONZE: [
    { type: 'scroll', weight: 0.6, items: SCROLLS },
    { type: 'title', weight: 0.3, items: TITLES_COMMON },
    { type: 'accessory', weight: 0.1, items: ACCESSORIES },
  ],
  SILVER: [
    { type: 'cosmetic_variant', weight: 0.5, items: ['Aparência da Arma: Carmesim', 'Aparência da Arma: Gelo', 'Aparência da Armadura: Sombra', 'Aparência da Armadura: Bronze'] },
    { type: 'background', weight: 0.3, items: ['Ruínas Vulcânicas', 'Trono Congelado', 'Cidadela do Deserto', 'Profundezas do Oceano'] },
    { type: 'title', weight: 0.2, items: TITLES_RARE },
  ],
  GOLD: [
    { type: 'equipment_tier', weight: 0.4, items: ['Arma de Nível Superior', 'Armadura de Nível Superior', 'Coroa da Ascensão'] },
    { type: 'aura_variant', weight: 0.4, items: ['Aura Carmesim', 'Aura de Gelo', 'Aura das Sombras', 'Aura Divina'] },
    { type: 'title', weight: 0.2, items: TITLES_LEGENDARY },
  ],
};

export function rollLoot(tier: string): LootResult {
  const table = LOOT_TABLES[tier] ?? LOOT_TABLES.BRONZE;
  const roll = Math.random();

  let cumulative = 0;
  for (const entry of table) {
    cumulative += entry.weight;
    if (roll <= cumulative) {
      const item = entry.items[Math.floor(Math.random() * entry.items.length)];
      return { type: entry.type, name: item };
    }
  }

  const fallback = table[0];
  return {
    type: fallback.type,
    name: fallback.items[Math.floor(Math.random() * fallback.items.length)],
  };
}

/** Equippable slot types — these auto-equip when their tier beats the current. */
const EQUIP_SLOTS = ['weapon', 'armor', 'crown', 'accessory', 'aura', 'background'];

export interface MappedCosmetic {
  type: 'weapon' | 'armor' | 'crown' | 'title' | 'background' | 'accessory' | 'aura';
  tier: number;
  name: string;
}

/**
 * Translate a rolled loot result into a persistable cosmetic. Returns null for
 * purely flavour loot (scrolls are motivational quotes, nothing to keep).
 */
export function lootToCosmetic(loot: LootResult): MappedCosmetic | null {
  switch (loot.type) {
    case 'scroll':
      return null;
    case 'title':
      return { type: 'title', tier: 1, name: loot.name };
    case 'accessory':
      return { type: 'accessory', tier: 1, name: loot.name };
    case 'aura_variant':
      return { type: 'aura', tier: 2, name: loot.name };
    case 'background':
      return { type: 'background', tier: 1, name: loot.name };
    case 'cosmetic_variant':
      if (loot.name.startsWith('Aparência da Armadura')) return { type: 'armor', tier: 2, name: loot.name };
      return { type: 'weapon', tier: 2, name: loot.name };
    case 'equipment_tier':
      if (loot.name.startsWith('Armadura')) return { type: 'armor', tier: 3, name: loot.name };
      if (loot.name.startsWith('Coroa')) return { type: 'crown', tier: 3, name: loot.name };
      return { type: 'weapon', tier: 3, name: loot.name };
    default:
      return { type: 'accessory', tier: 1, name: loot.name };
  }
}

/** Persist a rolled loot as an unlocked cosmetic, auto-equipping slot items. */
async function persistLoot(loot: LootResult): Promise<number> {
  const mapped = lootToCosmetic(loot);
  if (!mapped) return 0; // flavour-only (scroll)

  // De-dupe: never store the same item twice — reuse the existing row.
  const existing = await findCosmetic(mapped.type, mapped.name);
  const id = existing ? existing.id : await addCosmetic(mapped.type, mapped.tier, mapped.name);

  if (EQUIP_SLOTS.includes(mapped.type)) {
    const equipped = await getEquippedCosmetics();
    const current = equipped.find((c) => c.type === mapped.type);
    if (!current || mapped.tier >= current.tier) {
      await equipCosmetic(id, mapped.type);
    }
  }
  return id;
}

export async function openCurrentMandate(): Promise<LootResult | null> {
  const mandate = await getPendingMandate();
  if (!mandate) return null;
  const loot = rollLoot(mandate.tier);
  const lootId = await persistLoot(loot);
  await openMandateQuery(mandate.id, loot.type, lootId);
  return loot;
}

export async function requestManualMandate(today: string): Promise<boolean> {
  const lastDate = await getSystemState('last_manual_mandate_date');
  if (lastDate) {
    const daysSince = differenceInDays(parseISO(today), parseISO(lastDate));
    if (daysSince < 7) return false;
  }
  const pending = await getPendingMandate();
  if (pending) return false;
  await createMandate('BRONZE');
  await setSystemState('last_manual_mandate_date', today);
  return true;
}
