import { reported, storeAppsLoopback } from "../../shared/api/index.js";
import { toast } from "../../shared/ui/index.js";

// Microsoft Store apps and the system proxy (loopback exemption). Needs administrator
// rights; without them the error explains it.
export function allowStoreApps() {
  reported(storeAppsLoopback(true))
    .then((n) => toast(n ? `Proxy allowed for Store apps: ${n}` : "The proxy is already allowed for all Store apps", "ok"))
    .catch(() => {});
}

export function undoStoreApps() {
  reported(storeAppsLoopback(false))
    .then((n) => toast(`Revoked for apps: ${n}`, "ok"))
    .catch(() => {});
}
