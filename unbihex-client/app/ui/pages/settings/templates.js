// "Auto-select" tab: the template picker and the list of templates.
import { $, esc, plural } from "../../shared/lib/index.js";
import { store } from "../../shared/model/index.js";
import { fillSelect } from "../../shared/ui/index.js";
import { templates } from "../../entities/template/index.js";
import { openTemplateDialog } from "../../features/template-edit/index.js";
import { checkSettingsDirty } from "./dirty.js";

// `value` is the template to show as chosen ("" — all servers), `wlValue` the one
// for whitelists ("" — none); without them the pickers keep their choice.
export function renderTemplates(value, wlValue, wlServersValue) {
  const S = store.S;
  const sel = $("#auto-template");
  const want = value ?? sel.value;
  fillSelect(
    sel,
    [["", "All servers (subscription, except excluded)"], ...templates().map((t) => [t.id, `Template “${t.name}»`])],
    templates().some((t) => t.id === want) ? want : "",
  );
  const wl = $("#wl-template");
  const wlWant = wlValue ?? wl.value;
  fillSelect(
    wl,
    [["", "Do not switch"], ...templates().map((t) => [t.id, `Template “${t.name}»`])],
    templates().some((t) => t.id === wlWant) ? wlWant : "",
  );
  const ws = $("#wl-servers");
  const wsWant = wlServersValue ?? ws.value;
  fillSelect(
    ws,
    [["", "Do not check (sites only)"], ...templates().map((t) => [t.id, `Template “${t.name}»`])],
    templates().some((t) => t.id === wsWant) ? wsWant : "",
  );
  $("#templates-list").innerHTML = templates()
    .map((t) => {
      const n = t.servers.filter((id) => S.data.servers.some((s) => s.id === id)).length;
      return `<div class="tpl-row"><span class="tpl-name">${esc(t.name)}<small>${n} ${plural(n, "server", "servers", "servers")}${t.id === S.data.settings.auto_template ? " · in use" : ""}</small></span>
        <button type="button" class="btn small" data-tpl-edit="${t.id}">Edit</button></div>`;
    })
    .join("");
  checkSettingsDirty();
}

export function initTemplates() {
  $("#tpl-new").addEventListener("click", () => openTemplateDialog(null));
  $("#templates-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tpl-edit]");
    if (b) openTemplateDialog(b.dataset.tplEdit);
  });
}
