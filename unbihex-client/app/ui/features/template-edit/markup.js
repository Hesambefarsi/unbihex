// Диалог шаблона автовыбора.
export const templateDialogMarkup = `<dialog id="dlg-tpl">
    <form method="dialog" class="dlg">
      <h2 id="tpl-title">Template</h2>
      <label><span class="lbl">Name</span><input id="tpl-name" maxlength="60" /></label>
      <div class="tpl-searchbar">
        <input id="tpl-search" type="search" placeholder="Find server" />
        <button type="button" class="btn small" id="tpl-all">Select all</button>
      </div>
      <div id="tpl-servers" class="apps-list"></div>
      <div class="dlg-actions">
        <span class="hint" id="tpl-count"></span>
        <span class="spacer"></span>
        <button type="button" class="btn danger" id="tpl-del">Delete</button>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="tpl-save">Save</button>
      </div>
    </form>
  </dialog>`;
