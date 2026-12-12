// Диалоги доверия сертификату: один сервер (отпечаток) и вся подписка.
export const WARNING =
  "Accept only if you trust the provider: the connection will accept only this certificate, and the usual chain and name verification is disabled for it.";

export const trustDialogMarkup = `<dialog id="dlg-trust">
    <form method="dialog" class="dlg">
      <h2>Trust this certificate?</h2>
      <p class="hint" id="trust-server"></p>
      <p class="hint">SHA-256 fingerprint</p>
      <code class="fp-hash" id="trust-hash"></code>
      <p class="hint reason">${WARNING}</p>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="trust-ok">Trust</button>
      </div>
    </form>
  </dialog>
  <dialog id="dlg-trust-sub">
    <form method="dialog" class="dlg">
      <h2>Trust server certificates?</h2>
      <p class="hint" id="trust-sub-name"></p>
      <p class="hint">The client will read the certificate of every eligible server in the subscription and remember it. New servers are pinned the same way when the subscription updates.</p>
      <p class="hint reason">${WARNING}</p>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="trust-sub-ok">Enable</button>
      </div>
    </form>
  </dialog>
  <dialog id="dlg-trust-all">
    <form method="dialog" class="dlg">
      <h2>Trust certificates of all servers?</h2>
      <p class="hint" id="trust-all-count"></p>
      <p class="hint">The client will read the certificate of every server it does not yet trust and remember it. New servers are not pinned automatically.</p>
      <p class="hint reason">${WARNING}</p>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Cancel</button>
        <button type="button" class="btn primary" id="trust-all-ok">Trust</button>
      </div>
    </form>
  </dialog>`;
