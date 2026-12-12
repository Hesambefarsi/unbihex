import { esc } from "../../shared/lib/index.js";

/**
 * The live auto-select view on the home screen (status.auto): the group's servers
 * as the balancer sees them and its last switches, newest first.
 *
 * @param {object | null} auto - The auto selection data.
 * @param {number} nowSecs - Current time in seconds since epoch.
 * @returns {string} The HTML string representation of the auto-select view.
 */
export function autoLiveHtml(auto, nowSecs) {
  if (!auto || !auto.members || auto.members.length < 2) {
    return "";
  }

  const serverHtml = auto.members.map(member => {
    const rowClass = member.current ? 'auto-row current' : 'auto-row';
    let delayText;

    if (member.alive === false) {
      delayText = "not responding";
    } else if (member.smooth_ms != null) {
      delayText = `${member.smooth_ms} ms`;
    } else {
      delayText = "—";
    }

    return `<div class="${rowClass}">` +
      `<span class="auto-name">${esc(member.name)}</span>` +
      `<span class="auto-delay">${delayText}</span>` +
      `</div>`;
  }).join('');

  const switches = auto.switches || [];

  if (switches.length === 0) {
    return serverHtml + `<div class="auto-head">Switches: 0</div><div class="muted">No switches yet</div>`;
  }

  // Newest first.
  const newestSwitches = switches.slice(-10).reverse();

  const s = Math.max(0, nowSecs - switches[switches.length - 1].at);
  let lastText = "";

  if (s >= 60 * 60 * 24) {
    lastText = `${Math.floor(s / 86400)} d ago`;
  } else if (s >= 60 * 60) {
    lastText = `${Math.floor(s / 3600)} h ago`;
  } else if (s >= 60) {
    lastText = `${Math.floor(s / 60)} min ago`;
  } else {
    lastText = `${s} s ago`;
  }

  const switchesHtml = newestSwitches.map(switchData => {
    const time = new Date(switchData.at * 1000).toLocaleTimeString("en-GB");
    let reason = "";

    if (switchData.from_alive === false) {
      reason = "the previous one was not responding";
    } else if (switchData.from_ms != null && switchData.to_ms != null && switchData.to_ms < switchData.from_ms) {
      reason = `faster: ${switchData.to_ms} ms vs ${switchData.from_ms} ms`;
    } else {
      reason = "selected again";
    }

    return `<li>${time} ${esc(switchData.from)} → ${esc(switchData.to)} · ${esc(reason)}</li>`;
  }).join('');

  const headContent = `Switches: ${switches.length} · last ${lastText}`;
  const headHtml = `<div class="auto-head">${headContent}</div>`;

  return serverHtml + headHtml + `<ul class="auto-switches">${switchesHtml}</ul>`;
}
