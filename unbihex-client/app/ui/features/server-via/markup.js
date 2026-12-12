// Диалог «Через сервер…» одного сервера (цепочка).
export const viaDialogMarkup = `<dialog id="dlg-via">
    <form method="dialog" class="dlg">
      <h2>Via server</h2>
      <p class="hint" id="via-server"></p>
      <label>Connect through
        <select id="via-select"></select>
      </label>
      <p class="hint">The connection to this server will go through the selected one: the selected server will see only this server’s address, and websites will see this server. Applies on the next connection.</p>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="via-save">Save</button>
      </div>
    </form>
  </dialog>`;
