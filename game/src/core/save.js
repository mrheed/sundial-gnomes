// Campaign progress in localStorage: which gardens are unlocked and the best stars in each.
const KEY = 'sundial-gnomes-save-v1';

export function loadCampaign(campaign) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return campaign;
    const data = JSON.parse(raw);
    campaign.unlocked = Math.max(1, data.unlocked | 0);
    campaign.stars = data.stars ?? {};
  } catch {
    /* private mode or blocked storage: play without saving */
  }
  return campaign;
}

export function saveCampaign(campaign) {
  try {
    localStorage.setItem(KEY, JSON.stringify(campaign));
  } catch {
    /* ignore */
  }
}

export function recordResult(campaign, missionIndex, stars) {
  const id = String(missionIndex);
  campaign.stars[id] = Math.max(campaign.stars[id] ?? 0, stars);
  campaign.unlocked = Math.max(campaign.unlocked, missionIndex + 2);
  saveCampaign(campaign);
}
