// Why a shot missed, in words: the single biggest factor against the attacker, with what to do
// about it next time. Shown on the board, in the WHY IT MISSED card, the log and the end screen.
export function missReason(parts) {
  const against = parts.filter((p) => p.v < 0).sort((p, q) => p.v - q.v);
  if (!against.length) {
    const sum = Math.max(5, Math.min(99, parts.reduce((s, p) => s + p.v, 0)));
    return `Clean ${sum}% shot, ${100 - sum}% left to chance. Mud, slime or a pot raise it.`;
  }
  const worst = against[0];
  if (worst.label.includes('cover')) return `${worst.label} ${worst.v}%: flank it or hook it out.`;
  if (worst.label.includes('dodge')) return `${worst.label} ${worst.v}%: soak or mud it first.`;
  if (worst.label.includes('Smoke')) return `Smoke cloud ${worst.v}%: wait it out.`;
  return `${worst.label} ${worst.v}%.`;
}
