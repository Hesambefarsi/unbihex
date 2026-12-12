// Диалог «Добавить».
export const addDialogMarkup = `<dialog id="dlg-add">
    <form method="dialog" class="dlg">
      <h2>Add</h2>
      <p class="hint">Paste a subscription link (<code>https://…</code>), server links (<code>vless://</code>, <code>ss://</code>, <code>socks://</code>) one per line, or an Xray / sing-box JSON config — all servers from its <code>outbounds</code> will be added to the list. A QR code can be read from an image, or with the camera on Android.</p>
      <textarea id="add-text" rows="6" placeholder="https://panel.example.com/sub/…&#10;vless://…&#10;{ &quot;outbounds&quot;: [ … ] }"></textarea>
      <input type="file" id="add-file" accept=".json,.txt,application/json,text/plain" hidden />
      <input type="file" id="add-qr-file" accept="image/*" hidden />
      <div class="dlg-actions">
        <button type="button" class="btn" id="add-paste">Paste from clipboard</button>
        <button type="button" class="btn" id="add-open">Open file…</button>
        <button type="button" class="btn" id="add-qr-image">QR from image…</button>
        <button type="button" class="btn" id="add-qr-scan" hidden>Scan QR</button>
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="add-submit">Add</button>
      </div>
    </form>
  </dialog>`;
