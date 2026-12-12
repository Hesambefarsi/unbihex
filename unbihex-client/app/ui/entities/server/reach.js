// The line under "Connected" (status.reach, issue #68): whether traffic gets
// through the server, apart from the VPN merely running. Null: nothing to show.
export function reachLine(reach, nowSecs) {
  if (!reach) return null;
  const again = reach.checking ? " · checking again…" : "";
  switch (reach.state) {
    case "network_changed":
      return { text: "Network changed, checking connectivity through the server…", bad: false };
    case "failing":
      return { text: `Request through the server failed: ${reach.error || "error"}${again}`, bad: true };
    case "checking":
      return { text: "Checking connectivity through the server…", bad: false };
    case "ok": {
      const age = Math.max(0, nowSecs - (reach.last_ok || nowSecs));
      const when = age < 5 ? "just now" : age < 60 ? `${age} s ago` : `${Math.floor(age / 60)} min ago`;
      const delay = reach.delay_ms != null && age < 5 ? ` · ${reach.delay_ms} ms` : "";
      return { text: `Connectivity through the server OK: ${when}${delay}`, bad: false };
    }
    default:
      return null;
  }
}
