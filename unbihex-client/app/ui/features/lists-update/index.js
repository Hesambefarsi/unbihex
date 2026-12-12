import { updateAdblock as downloadAdblock, updateGeodata, updateGeodataFull } from "../../shared/api/index.js";
import { emit } from "../../shared/lib/index.js";
import { refresh } from "../../shared/model/index.js";
import { toast } from "../../shared/ui/index.js";

// Downloads geosite/geoip now ("geo:changed" after); `btn` shows the progress.
export async function updateGeo(btn) {
  btn.disabled = true;
  btn.textContent = "Downloading…";
  try {
    const st = await updateGeodata();
    toast(`Databases updated: categories ${Object.keys(st.files).length}`, st.last_error ? "error" : "ok");
  } catch (err) {
    toast(String(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Update databases";
    await refresh();
    emit("geo:changed");
  }
}

// Downloads the full geosite.dat / geoip.dat (fallback for categories without .srs).
export async function updateGeoFull(btn) {
  btn.disabled = true;
  btn.textContent = "Downloading…";
  try {
    const st = await updateGeodataFull();
    toast(`Full databases downloaded: categories ${st.sites.length}`, "ok");
  } catch (err) {
    toast(String(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Download full databases (.dat, ~108 MB)";
    await refresh();
    emit("geo:changed");
  }
}

// Downloads the ad-blocking lists now.
export async function updateAdblock(btn) {
  btn.disabled = true;
  btn.textContent = "Downloading…";
  try {
    const st = await downloadAdblock();
    toast(`Lists updated: domains ${st.domains.toLocaleString("en-GB")}`, "ok");
  } catch (err) {
    toast(String(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Download / update lists";
    await refresh();
  }
}
