// Диалог подписки.
export const subDialogMarkup = `<dialog id="dlg-sub">
    <form method="dialog" class="dlg">
      <h2>Subscription</h2>
      <label>Name<input id="sub-name" /></label>
      <label>Address<input id="sub-url" /></label>
      <label>User-Agent (empty — from settings)<input id="sub-ua" /></label>
      <div class="dlg-actions">
        <button type="button" class="btn danger" id="sub-delete">Delete</button>
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="sub-save">Save</button>
      </div>
    </form>
  </dialog>`;
