import type { Catalog, GameEvent, GameState, PlayerId, Target, TriggerKind } from '@cinecards/engine';

const STATUS_FR: Record<string, string> = {
  silence: 'réduit au silence',
  poison: 'empoisonné',
  shield: 'protégé par un bouclier',
  immune: 'immunisé',
  insensible: 'insensible',
  stunned: 'étourdi',
  extraAttack: 'gagne une attaque',
  precision: 'vise juste',
  spellImmune: 'intouchable par les sorts',
  dodge: 'esquive',
  asleep: 'endormi',
  sealed: 'privé de soins et de bonus',
  vulnerable: 'vulnérable (dégâts doublés)',
  untouchable: 'hors d’atteinte',
  hitsAtk: 'attaque les points d’ATQ',
};

/** "de Tim", "d’Epok", "du maître des clés", "des Sentinelles", "de la …". */
export function deName(name: string): string {
  if (/^Le\s/.test(name)) return `du ${name.slice(3)}`;
  if (/^Les\s/.test(name)) return `des ${name.slice(4)}`;
  if (/^L[’']/.test(name)) return `de ${name}`;
  if (/^[aeiouyhâàéèêëîïôûAEIOUYHÂÀÉÈÊËÎÏÔÛ]/.test(name)) return `d’${name}`;
  return `de ${name}`;
}

/** Journal prefix naming what woke an ability (story 11.4): « À l’arrivée d’Epok », « Attaque de Ni ! »… */
export function triggerPhrase(trigger: TriggerKind | undefined, name: string): string {
  switch (trigger) {
    case 'onPlay':
      return `À l’arrivée ${deName(name)}`;
    case 'onDeath':
      return `À la mort ${deName(name)}`;
    case 'startOfTurn':
      return `Début de tour ${deName(name)}`;
    case 'endOfTurn':
      return `Fin de tour ${deName(name)}`;
    case 'onAllyPlayed':
      return `${name}, quand son camp pose une carte`;
    case 'onEnemyPlayed':
      return `${name}, quand l’adversaire pose une carte`;
    case 'onAttack':
      return `${name} attaque`;
    case 'onAttacked':
      return `${name} est attaqué`;
    case 'onKill':
      return `${name} détruit une carte`;
    case 'onAllyDeath':
      return `${name}, quand une carte de son camp meurt`;
    case 'onEnemyDeath':
      return `${name}, quand une carte adverse meurt`;
    case 'onDamaged':
      return `${name} subit des dégâts`;
    case 'afterAttack':
      return `${name}, après son attaque`;
    case 'onAllyAttack':
      return `${name}, quand une carte de son camp attaque`;
    case 'onEnemyAttack':
      return `${name}, quand une carte adverse attaque`;
    case 'onDraw':
      return `${name}, quand son camp pioche`;
    case 'onRevived':
      return `Une carte est ressuscitée`;
    case 'onBodyDeath':
      return `${name} perd un des siens`;
    case 'beforeEnemyAttack':
      return `Piège ${deName(name)}`;
    case 'attack':
      return `Attaque ${deName(name)}`;
    case 'reaction':
      return `Réaction ${deName(name)}`;
    default:
      return name;
  }
}

export interface Names {
  players: [string, string];
}

/** One French journal line per event (story 5.6). Returns null for events not worth a line. */
export function describeEvent(e: GameEvent, catalog: Catalog, state: GameState, names: Names): string | null {
  const card = (iid: string) => {
    const i = state.instances[iid];
    return (i && catalog.get(i.cardId)?.name) || 'une carte';
  };
  const who = (p: PlayerId) => names.players[p];
  const target = (t: Target) => (t.kind === 'player' ? who(t.player) : card(t.iid));
  switch (e.type) {
    case 'gameStarted':
      return `La partie commence (${e.mode === 'shared' ? 'pioche commune' : e.mode === 'constructed' ? 'decks construits' : 'decks aléatoires'}). ${who(e.firstPlayer)} joue en premier.`;
    case 'turnStarted':
      return `— Tour ${e.turnNumber} de ${who(e.player)} —`;
    case 'coinsGained':
      return `${who(e.player)} reçoit ${e.amount} pièce${e.amount > 1 ? 's' : ''} (${e.total} en stock).`;
    case 'cardDrawn':
      return null;
    case 'cardBurned':
      return `Main pleine : ${card(e.iid)} part au cimetière.`;
    case 'deckReshuffled':
      return `Le cimetière est remélangé dans la pioche (${e.size} cartes).`;
    case 'deckEmpty':
      return `${who(e.player)} ne peut plus piocher.`;
    case 'cardRevealed':
      return `${catalog.get(e.cardId)?.name ?? 'Une carte'} se dévoile.`;
    case 'cardCountered':
      return `${card(e.iid)} est annulé${e.to === 'hand' ? ' et retourne en main' : ''}.`;
    case 'cardPlayed':
      if (e.faceDown) return `${who(e.player)} pose une carte face cachée (${e.cost} pièce${e.cost > 1 ? 's' : ''}).`;
      return `${who(e.player)} joue ${card(e.iid)} (${e.cost} pièce${e.cost > 1 ? 's' : ''}).`;
    case 'attackDeclared':
      return `${card(e.attacker)} attaque ${target(e.target)}.`;
    case 'damageDealt':
      return e.amount > 0 ? `${card(e.target)} subit ${e.amount} dégâts${e.absorbed ? ` (${e.absorbed} absorbés)` : ''}.` : `${card(e.target)} ne subit aucun dégât.`;
    case 'cardDestroyed':
      return `${card(e.iid)} est détruit.`;
    case 'playerDamaged':
      return `${who(e.player)} perd ${e.amount} PV (${e.hp} restants).`;
    case 'playerHealed':
      return `${who(e.player)} regagne ${e.amount} PV (${e.hp}).`;
    case 'turnEnded':
      return null;
    case 'conceded':
      return `${who(e.player)} abandonne.`;
    case 'gameOver':
      return e.winner === 'draw' ? 'Égalité !' : `${who(e.winner)} remporte la partie !`;
    case 'abilityUsed':
      return `${triggerPhrase(e.trigger, card(e.iid))} : « ${e.name} ».`;
    case 'targetsOffered':
      return null;
    case 'modified': {
      const parts = [e.atk ? `${e.atk > 0 ? '+' : ''}${e.atk} ATQ` : '', e.hp ? `${e.hp > 0 ? '+' : ''}${e.hp} PV` : ''].filter(Boolean);
      return parts.length ? `${card(e.target)} : ${parts.join(' / ')}.` : null;
    }
    case 'statusApplied':
      return `${card(e.target)} est ${STATUS_FR[e.status] ?? e.status}${e.turns ? ` (${e.turns} tour${e.turns > 1 ? 's' : ''})` : ''}.`;
    case 'healed':
      return `${card(e.target)} récupère ${e.amount} PV.`;
    case 'cleansed':
      return `${card(e.target)} est purifié.`;
    case 'returnedToHand':
      return `${card(e.iid)} retourne dans la main de ${who(e.owner)}.`;
    case 'summoned':
      return `${card(e.iid)} débarque sur la table de ${who(e.player)}.`;
    case 'abilitiesLost':
      return `${card(e.target)} perd : ${e.names.map((n) => `« ${n} »`).join(', ')}.`;
    case 'abilitiesGained':
      return `${card(e.target)} obtient : ${e.names.map((n) => `« ${n} »`).join(', ')}.`;
    case 'returnedToDeck':
      return `${card(e.iid)} retourne dans la pioche de ${who(e.owner)}.`;
    case 'diceRolled':
      return `Dé (${e.label}) : ${e.value}.`;
    case 'coinsLost':
      return e.to === undefined ? `${who(e.player)} perd ${e.amount} pièce${e.amount > 1 ? 's' : ''}.` : `${who(e.to)} prend ${e.amount} pièce${e.amount > 1 ? 's' : ''} : ${who(e.player)} les perd.`;
    case 'coinBonus':
      return `${who(e.player)} gagne ${e.amount} pièce${e.amount > 1 ? 's' : ''} bonus pour ce tour.`;
    case 'cardDiscarded':
      return `${who(e.player)} défausse ${card(e.iid)}.`;
    case 'cardTaken':
      if (e.zone === 'board') return `${card(e.iid)} quitte la table pour la main de ${who(e.player)}.`;
      if (e.player === e.from) return `${who(e.player)} récupère ${card(e.iid)} (${e.zone === 'deck' ? 'pioche' : 'cimetière'}).`;
      return `${who(e.player)} prend ${card(e.iid)} ${e.zone === 'hand' ? 'dans la main' : e.zone === 'deck' ? 'dans la pioche' : 'dans le cimetière'} de ${who(e.from)}.`;
    case 'handsSwapped':
      return 'Les deux joueurs échangent leurs mains.';
    case 'decksSwapped':
      return 'Les deux joueurs échangent leurs pioches.';
    case 'deathPrevented':
      return `${card(e.iid)} échappe à la mort (${e.label}).`;
    case 'attackCancelled':
      return `L'attaque de ${card(e.attacker)} est annulée (${e.label}).`;
    case 'reactionOffered':
      return `${who(e.player)} peut réagir…`;
    case 'reactionPassed':
      return null;
    case 'pickOffered':
      return `${who(e.player)} choisit ${e.count} carte${e.count > 1 ? 's' : ''}.`;
    case 'picked':
      return null;
    case 'chainLimitReached':
      return 'Trop d’effets en chaîne : la résolution s’arrête.';
  }
}
