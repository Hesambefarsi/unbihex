// Updates from inside the app (issue #54): "Check now", what the new
// version brings (the release notes as plain text) and "Refresh". Nothing is
// downloaded without that button; Windows x64 and Android install the verified
// file, other systems get the release page.
import { checkUpdate, installUpdate } from "../../shared/api/index.js";
import { $ } from "../../shared/lib/index.js";
import { store } from "../../shared/model/index.js";
import { toast } from "../../shared/ui/index.js";

// The check on screen (`UpdateInfo` from the backend), or null.
let shown = null;

// Draws `info` into the "Updates" section of the "General" tab.
export function showUpdate(info) {
  shown = info || null;
  const box = $("#update-box");
  const status = $("#update-status");
  if (!shown) {
    box.hidden = true;
    status.textContent = "";
    return;
  }
  if (!shown.newer) {
    box.hidden = true;
    status.textContent = `You have the latest version — ${shown.current}.`;
    return;
  }
  box.hidden = false;
  status.textContent = `Installed version ${shown.current}.`;
  $("#update-title").textContent = `Version available: ${shown.latest.version}`;
  // textContent: the release notes never become markup.
  $("#update-notes").textContent = shown.latest.notes || "No changelog provided.";
  $("#update-install").hidden = !shown.installable;
  const page = $("#update-page");
  page.hidden = !shown.latest.url;
  page.dataset.href = shown.latest.url || "";
}

// The automatic check found a newer version (backend event).
export function announceUpdate(info) {
  showUpdate(info);
  if (info && info.newer) toast(`Unbihex version available: ${info.latest.version} — Settings → General`, "ok");
}

export async function checkNow(btn) {
  btn.disabled = true;
  btn.textContent = "Checking…";
  try {
    showUpdate(await checkUpdate());
  } catch (e) {
    toast(String(e), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Check now";
  }
}

export async function installNow(btn) {
  if (!shown || !shown.installable) return;
  const v = shown.latest.version;
  const windows = store.S && store.S.platform === "windows";
  const ask = windows
    ? `Download and install Unbihex ${v}? The file is verified against the SHA-256 from the release. Then Unbihex will close (the VPN disconnects), update and start again; Windows may ask for administrator rights.`
    : `Download Unbihex ${v} and open the installer? The file is verified against the SHA-256 from the release; Android verifies the signature.`;
  if (!confirm(ask)) return;
  btn.disabled = true;
  btn.textContent = "Downloading…";
  try {
    await installUpdate();
  } catch (e) {
    toast(String(e), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Refresh";
  }
}
