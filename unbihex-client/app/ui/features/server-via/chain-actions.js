// Chains as a whole: create and remove (through `set_server_via`).
import { setServerVia } from "../../shared/api/index.js";
import { refresh, store } from "../../shared/model/index.js";
import { toast } from "../../shared/ui/index.js";
import { applySettings } from "../../entities/settings/index.js";
import { createChain } from "./chains.js";

const msg = (e) => (e instanceof Error ? e.message : String(e));

// Returns true when the chain was made; errors go to a toast.
export async function makeChain(sel) {
  const api = {
    servers: () => store.S.data.servers,
    maxChain: () => store.S.data.settings.max_chain || 2,
    // applySettings reports a refusal itself and does not throw: check the result.
    setMaxChain: async (n) => {
      await applySettings({ ...store.S.data.settings, max_chain: n }, `Chain length increased to ${n}`);
      if (store.S.data.settings.max_chain < n) throw new Error("Could not resolve a chain of this length");
    },
    setVia: (id, via) => setServerVia(id, via),
  };
  try {
    await createChain(api, sel);
    toast("Chain created", "ok");
    return true;
  } catch (e) {
    toast(msg(e), "error");
    return false;
  } finally {
    await refresh();
  }
}

// The servers connect directly again; the servers stay. `ids`: middle and last.
export async function removeChain(ids) {
  try {
    for (const id of ids.filter(Boolean)) await setServerVia(id, null);
    toast("Chain deleted", "ok");
  } catch (e) {
    toast(msg(e), "error");
  }
  await refresh();
}
