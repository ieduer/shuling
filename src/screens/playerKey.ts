import type { SyncState } from "../lib/cloud";

// 同步中可能已切換登入帳號，但雲端進度尚未換入。登出後 sync 仍可能保留舊 slug。
export function playerKey(owner: string | undefined, sync: SyncState) {
  const slug = sync.status === "unauth" ? "" : sync.slug ?? owner ?? "";
  if (owner && slug && owner !== slug) return null;
  return JSON.stringify([owner, slug]);
}
