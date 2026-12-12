// "During whitelists" on the "Auto-select" tab: what the last check saw.
import { $, fmtAgo } from "../../shared/lib/index.js";
import { store } from "../../shared/model/index.js";

const SEEN = { normal: "normal network", whitelist: "whitelists", offline: "no connection" };

export function renderNetwork() {
  const S = store.S;
  const n = S.network || {};
  const on = Boolean(S.data.whitelist && S.data.whitelist.active);
  const check = n.last
    ? `Last check: ${SEEN[n.last] || n.last}${n.checked_at ? `, ${fmtAgo(n.checked_at)}` : ""}`
    : "No checks yet";
  $("#wl-status").textContent = `${check} · mode ${on ? "on" : "off"}`;
}
