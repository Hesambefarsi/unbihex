import { relaunchAdmin as relaunch, relaunchAdminForAutostart, reported } from "../../shared/api/index.js";
import { toast } from "../../shared/ui/index.js";

// Windows: restarts Unbihex with administrator rights (TUN).
export function relaunchAdmin() {
  reported(relaunch()).catch(() => {});
}

// Autostart with administrator rights switched on or off by an unelevated copy
// (backend event "autostart-admin").
export function askAutostartAdmin() {
  if (confirm("Only Unbihex running as administrator can turn administrator autostart on or off. Restart it now? The connection will drop.")) {
    reported(relaunchAdminForAutostart()).catch(() => {});
  } else {
    toast("Autostart unchanged");
  }
}
