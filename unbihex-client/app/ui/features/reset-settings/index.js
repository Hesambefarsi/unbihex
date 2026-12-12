import { defaultSettings } from "../../shared/api/index.js";
import { store } from "../../shared/model/index.js";
import { toast } from "../../shared/ui/index.js";
import { applySettings } from "../../entities/settings/index.js";

// "Reset all settings": the defaults, saved at once after a confirmation.
export async function resetSettings() {
  const restart = store.S.status.connected ? " The connection will restart." : "";
  if (!confirm(`Reset all settings to their defaults? Servers, subscriptions, exclusions and auto-select templates will be kept.${restart}`)) return;
  try {
    applySettings(await defaultSettings(), "Settings reset");
  } catch (err) {
    toast(String(err), "error");
  }
}
