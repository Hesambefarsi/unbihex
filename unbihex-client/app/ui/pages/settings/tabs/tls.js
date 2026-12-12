// Вкладка «TLS».
export const tlsMarkup = `          <fieldset data-tab="tls">
            <legend>TLS fingerprint</legend>
            <label><span class="lbl">TLS fingerprint<button type="button" class="info-btn" data-info="i-fp" aria-label="Details">ⓘ</button></span>
              <select name="tls_fingerprint">
                <option value="">As in the link</option>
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
            <p class="info" id="i-fp" hidden>Which browser the TLS handshake imitates (VLESS, VMess, Trojan, TrustTunnel, NaiveProxy). “As in the link” — the <code>fp</code> parameter of the server. For a single server the fingerprint can be set with the button in its row. With REALITY, fingerprints without ML-KEM — iOS, Android, Edge, 360 and QQ — will be rejected by an Xray 26 server (it requires X25519MLKEM768).</p>
          </fieldset>
          <fieldset data-tab="tls">
            <legend>DPI bypass</legend>
            <label><span class="lbl">ClientHello fragmentation<button type="button" class="info-btn" data-info="i-fragment" aria-label="Details">ⓘ</button></span>
              <select name="fragment_preset">
                <option value="off">Off</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="aggressive">Aggressive</option>
                <option value="custom">Custom</option>
              </select>
            </label>
            <p class="info" id="i-fragment" hidden>The first TLS message (ClientHello, which contains the site name) is sent in parts: each part is a separate TLS record and a separate TCP packet with a pause, as <code>fragment</code> in Xray. DPI that looks for the server name in the first packet sees only a piece. Works for all servers with TLS or REALITY (VLESS, VMess, Trojan, TrustTunnel); if the subscription specified its own fragmentation (<code>fm</code>), the server keeps that one. Light — parts of 100–200 bytes, pauses of 1–5 ms, almost no delay. Medium — 10–100 bytes, 10–20 ms, the first part is cut in the middle of the server name; the handshake takes tens to hundreds of milliseconds longer. Aggressive — 5–30 bytes, 5–10 ms, also cutting the name; the longest handshake. If the server stops responding — turn it off.</p>
            <div id="fragment-custom" hidden>
              <div class="row">
                <label><span class="lbl">Part size, bytes</span><input name="fragment_length" placeholder="10-100" /></label>
                <label><span class="lbl">Pause between parts, ms</span><input name="fragment_interval" placeholder="10-20" /></label>
              </div>
              <label class="check"><input name="fragment_sni" type="checkbox" /> <span>Split the server name<button type="button" class="info-btn" data-info="i-fragment-sni" aria-label="Details">ⓘ</button></span></label>
              <p class="info" id="i-fragment-sni" hidden>The first part ends in the middle of the server name (SNI), so no part contains it whole. For a server given by an IP address without a name, it is split as usual. Pause 0 — all parts in one packet.</p>
            </div>
          </fieldset>
`;
