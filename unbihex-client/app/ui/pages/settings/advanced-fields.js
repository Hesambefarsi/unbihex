// The "Advanced" tab (developer mode): the fields, their ranges and hints, and the
// pure checks of the form. Pure: no DOM. The ranges mirror `advanced.rs`, which
// checks them again on save; `def` values are checked against the Rust defaults
// by a test in `client-core`, keep the `key: "…", def: …,` form of each line.

export const ADV_GROUPS = [
  {
    title: "Core limits",
    info: "Applied on connect: if the VPN is on, saving restarts it.",
    fields: [
      { key: "tcp_idle_secs", def: 300, min: 10, max: 86400, label: "TCP idle, s", hint: "After how many seconds without data the core closes a TCP connection." },
      { key: "udp_idle_secs", def: 300, min: 10, max: 86400, label: "UDP idle, s", hint: "Same for UDP flows. Games and calls stay silent for long periods: too small a value breaks them." },
      { key: "handshake_timeout_secs", def: 10, min: 1, max: 120, label: "Handshake timeout, s", hint: "How long to wait for the server’s response when connecting." },
      { key: "max_connections", def: 4096, min: 64, max: 65536, label: "Connection limit", hint: "Simultaneous connections; new ones above the limit are dropped." },
      { key: "socket_buffer", def: 0, min: 65536, max: 16777216, zero: true, label: "Socket buffer, bytes", hint: "0 — the system chooses the size (recommended). Otherwise this is the ceiling for SO_RCVBUF/SO_SNDBUF, not a memory allocation." },
    ],
  },
  {
    title: "Tunnel",
    info: "Applied by reconnecting. MTU and DNS servers stay on their own tabs.",
    fields: [
      { key: "fakeip_range", def: "198.18.0.0/15", text: true, label: "Fake-IP range", hint: "IPv4 network from /8 to /24 from which the tunnel hands out addresses in DNS replies. It must not overlap the tunnel addresses (10.199.233.0/30), private, loopback, multicast, link-local, CGNAT ranges or server addresses; 198.18.0.0/15 and its subnets fit." },
    ],
  },
  {
    title: "Auto-select",
    info: "Applied on the fly. The latency threshold is on the “Auto-select” tab; the check address is on the “Connection” tab.",
    fields: [
      { key: "probe_interval_secs", def: 60, min: 5, max: 3600, label: "Check interval, s", hint: "How often each server of the group is checked." },
      { key: "probe_timeout_secs", def: 5, min: 1, max: 60, label: "Check timeout, s", hint: "The response is not awaited any longer: the server is considered not responding." },
      { key: "min_dwell_secs", def: 60, min: 0, max: 86400, label: "Stick to a server, s", hint: "“Choose lowest latency” mode: a healthy current server is not changed before this period. 0 — no pause." },
      { key: "switch_ratio_percent", def: 70, min: 1, max: 100, label: "Latency share to switch, %", hint: "A new server must have no more than this share of the current server’s latency (and be at least 50 ms faster) to take its place." },
    ],
  },
  {
    title: "“Server not responding”",
    info: "A notification when this many failed connections through a server accumulate within the window. Applied on connect.",
    fields: [
      { key: "health_window_secs", def: 30, min: 5, max: 600, label: "Window, s", hint: "Over what period failures are counted." },
      { key: "health_failures", def: 10, min: 2, max: 1000, label: "Failure count", hint: "How many connections must end without a single byte from the server." },
      { key: "health_notice_mins", def: 5, min: 1, max: 1440, label: "Pause between notifications, min", hint: "The same notification is not shown more often." },
    ],
  },
  {
    title: "Rule databases",
    info: "Database addresses (.srs and .dat) are on the “Routing” tab.",
    fields: [
      { key: "geo_update_days", def: 7, min: 1, max: 90, label: "Update at least every, days", hint: "Interval for auto-updating rule databases and ad lists (if auto-update is on)." },
    ],
  },
];

// Settings of the tab that live next to the others in the saved data.
export const TOP_FIELDS = [
  { key: "tun_name", def: "unbihex0", hint: "Tunnel interface name on the computer: up to 15 characters (letters, digits, “_”, “-”, “.”)." },
  { key: "tun_routes", def: true, hint: "TUN mode: route all traffic into the tunnel and set the system DNS. Off — only the interface is brought up and the routes are left to you (routers, servers)." },
  { key: "default_interface", def: null, hint: "Network interface for the core’s own connections. Empty — detected automatically in TUN mode." },
  { key: "default_mark", def: null, min: 1, max: 4294967295, hint: "Linux: SO_MARK of the core’s own connections, for fwmark routing. Empty — not set." },
];

export const ADV_FIELDS = ADV_GROUPS.flatMap((g) => g.fields);

export const PATCH_MAX = 64 * 1024;

const FAKEIP_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/;

function fieldProblem(f, v) {
  if (f.text) {
    const m = FAKEIP_RE.exec(String(v ?? "").trim());
    if (!m || m.slice(1, 5).some((o) => Number(o) > 255) || Number(m[5]) < 8 || Number(m[5]) > 24) {
      return `${f.label}: an IPv4 network like 198.18.0.0/15 is required (prefix from /8 to /24)`;
    }
    return null;
  }
  if (typeof v !== "number" || !Number.isInteger(v)) return `${f.label}: an integer is required`;
  if (f.zero && v === 0) return null;
  if (v < f.min || v > f.max) {
    return `${f.label}: allowed from ${f.zero ? "0 or " : ""}${f.min} to ${f.max}`;
  }
  return null;
}

// The first problem of the advanced values (an object by key), or null.
export function advancedProblem(adv) {
  for (const f of ADV_FIELDS) {
    const p = fieldProblem(f, adv[f.key]);
    if (p) return p;
  }
  return null;
}

// The problem with the text of a merge patch, or null: empty, or a JSON object.
export function patchProblem(text) {
  const t = (text || "").trim();
  if (!t) return null;
  if (t.length > PATCH_MAX) return `Config overrides: larger than ${PATCH_MAX / 1024} KiB`;
  let v;
  try {
    v = JSON.parse(t);
  } catch (e) {
    return `Config overrides: invalid JSON (${e.message})`;
  }
  if (v === null || typeof v !== "object" || Array.isArray(v)) {
    return "Config overrides: a JSON object is required {…}; anything else would replace the whole config";
  }
  return null;
}

// The problem with the interface name, the mark and the patch of the tab.
export function topProblem({ tun_name, default_mark, config_patch }) {
  const name = (tun_name || "").trim();
  if (name.length > 15 || !/^[A-Za-z0-9_.-]*$/.test(name)) {
    return "Tunnel interface name: up to 15 characters, letters, digits, “_”, “-” and “.”";
  }
  if (default_mark !== null && default_mark !== undefined) {
    const f = TOP_FIELDS.find((x) => x.key === "default_mark");
    if (!Number.isInteger(default_mark) || default_mark < f.min || default_mark > f.max) {
      return `Socket mark: an integer from ${f.min} to ${f.max} or empty`;
    }
  }
  return patchProblem(config_patch);
}

// The first problem of the whole tab for `settings`, or null.
export function advancedSettingsProblem(settings) {
  return advancedProblem(settings.advanced || {}) || topProblem(settings);
}

// The tab's values of `settings` at their defaults (what "reset the section" sets).
export function advancedDefaults() {
  const advanced = Object.fromEntries(ADV_FIELDS.map((f) => [f.key, f.def]));
  const top = Object.fromEntries(TOP_FIELDS.map((f) => [f.key, f.def]));
  return { advanced, ...top, config_patch: "" };
}

// Whether a field's form value (a string, or a checkbox's boolean) is its default;
// an empty field means the default.
export function isAdvDefault(def, raw) {
    if (typeof raw === "boolean") {
        return raw === def;
    }

    const t = String(raw ?? "").trim();
    if (t === "") {
        return true;
    }

    if (def === null || def === undefined) {
        return false;
    }

    if (typeof def === "number") {
        return Number(t) === def;
    }

    if (typeof def === "string") {
        return t === String(def);
    }

    return t === String(def);
}
