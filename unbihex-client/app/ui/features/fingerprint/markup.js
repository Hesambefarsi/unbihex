// Диалог отпечатка TLS одного сервера.
export const fpDialogMarkup = `<dialog id="dlg-fp">
    <form method="dialog" class="dlg">
      <h2>TLS fingerprint</h2>
      <p class="hint" id="fp-server"></p>
      <label>For this server
        <select id="fp-select">
          <option value="">As in settings</option>
          <option value="chrome">Chrome</option>
                <option value="firefox">Firefox</option>
                <option value="safari">Safari</option>
                <option value="ios">iOS</option>
                <option value="android">Android</option>
                <option value="edge">Edge</option>
                <option value="360">360 Browser</option>
                <option value="qq">QQ Browser</option>
                <option value="random">Random (one of the browsers)</option>
                <option value="randomized">Random set (randomized)</option>
        </select>
      </label>
      <p class="hint">With REALITY, fingerprints without ML-KEM — iOS, Android, Edge, 360 and QQ — will be rejected by an Xray 26 server (it requires X25519MLKEM768).</p>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="fp-save">Save</button>
      </div>
    </form>
  </dialog>`;
