// Меню «⋯» сервера.
export const serverMenuMarkup = `<dialog id="dlg-server">
    <div class="dlg">
      <h2 class="srv-name" id="srv-name"></h2>
      <p class="hint" id="srv-meta"></p>
      <p class="hint reason" id="srv-reason" hidden></p>
      <p class="hint reason" id="srv-cert-hint" hidden>The certificate is not for this address. If you trust the provider, you can trust the server certificate: “Trust certificate…” below.</p>
      <div class="menu-list">
        <button type="button" class="btn" id="srv-select">Select this server</button>
        <button type="button" class="btn" id="srv-via">Via server…</button>
        <button type="button" class="btn" id="srv-fp">TLS fingerprint…</button>
        <button type="button" class="btn" id="srv-trust">Trust certificate…</button>
        <button type="button" class="btn" id="srv-untrust">Reset trusted certificate</button>
        <button type="button" class="btn" id="srv-auto"></button>
        <div class="menu-sub" id="srv-tpls"></div>
        <button type="button" class="btn" id="srv-qr">QR code…</button>
        <button type="button" class="btn" id="srv-copy">Copy name</button>
        <button type="button" class="btn danger" id="srv-del">Delete</button>
      </div>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button type="button" class="btn" id="srv-close">Close</button>
      </div>
    </div>
  </dialog>`;
