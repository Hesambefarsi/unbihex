// Вкладка «Подключение».
import { PROBE_PRESETS } from "../../../entities/settings/index.js";

const probeOptions = PROBE_PRESETS.map((p) => `<option value="${p.url}">${p.label}</option>`).join("");

export const networkMarkup = `          <fieldset data-tab="network">
            <legend>Tunnel</legend>
            <label><span class="lbl">Tunnel MTU</span><input name="mtu" type="number" min="1280" max="9000" /></label>
            <label class="check"><input name="udp_mux" type="checkbox" /> <span>UDP over a single Mux.Cool connection<button type="button" class="info-btn" data-info="i-udp-mux" aria-label="Details">ⓘ</button></span></label>
            <p class="info" id="i-udp-mux" hidden>For VLESS, including Vision. Off — a separate connection for each address. Does not apply to XHTTP: there UDP already goes through a shared pool.</p>
            <label><span class="lbl">Server chain length<button type="button" class="info-btn" data-info="i-chain" aria-label="Details">ⓘ</button></span>
              <select name="max_chain">
                <option value="1">1 — no chains</option>
                <option value="2">2 servers</option>
                <option value="3">3 servers</option>
              </select>
            </label>
            <p class="info" id="i-chain" hidden>Each extra server adds encryption and latency. <button type="button" class="link" data-goto="chains">Configure on the “Chains” screen</button></p>
          </fieldset>
          <fieldset data-tab="network">
            <legend>Connectivity check<button type="button" class="info-btn" data-info="i-probe" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-probe" hidden>The address requested through the server: when pinging through the proxy (“Check ping”) and in the auto-select checks once a minute. Any 2xx counts as a response (204 for generate_204, 200 for Apple); a redirect or an error does not. The fallback address is tried if the main one does not respond: if it responds, the server is alive. HTTP addresses are safe for checks: the request contains none of your data. The timeout is the same for each address.</p>
            <label><span class="lbl">Check address</span>
              <select name="probe_choice">${probeOptions}<option value="custom">Custom address…</option></select>
            </label>
            <label id="probe-custom-row" hidden><span class="lbl">Custom address (http:// or https://)</span><input name="probe_custom" type="text" spellcheck="false" placeholder="https://example.com/generate_204" /></label>
            <label><span class="lbl">Fallback address</span>
              <select name="probe_fallback_choice"><option value="">None</option>${probeOptions}<option value="custom">Custom address…</option></select>
            </label>
            <label id="probe-fb-custom-row" hidden><span class="lbl">Custom fallback address</span><input name="probe_fallback_custom" type="text" spellcheck="false" placeholder="http://cp.cloudflare.com/generate_204" /></label>
          </fieldset>
          <fieldset id="local-proxy" data-tab="network">
            <legend>Local proxy</legend>
            <div id="android-proxy" hidden>
              <label class="check"><input name="android_proxy_only" type="checkbox" /> <span>Proxy only, no VPN<button type="button" class="info-btn" data-info="i-proxy-only" aria-label="Details">ⓘ</button></span></label>
              <p class="info" id="i-proxy-only" hidden>Unbihex does not turn on the VPN but opens a SOCKS5/HTTP proxy on the phone at the port below. Only apps that are configured to use it go through it: AdGuard (outbound proxy), a browser, the proxy in Wi-Fi settings. Other apps work directly and do not see the VPN. In AdGuard, exclude Unbihex from filtering, otherwise connections will loop. Takes effect on the next connection.</p>
              <label class="check"><input name="android_proxy_auth" type="checkbox" /> <span>Login and password for apps on the phone too<button type="button" class="info-btn" data-info="i-proxy-auth" aria-label="Details">ⓘ</button></span></label>
              <p class="info" id="i-proxy-auth" hidden>Any app on the phone can connect to the proxy at 127.0.0.1 and learn the server address through it. With a password they cannot. The proxy in Wi-Fi settings does not support a password: turn this off for it.</p>
            </div>
            <div class="row">
              <label><span class="lbl">SOCKS5/HTTP port</span><input name="socks_port" type="number" min="1" max="65535" /></label>
              <label class="desktop-only"><span class="lbl">HTTP port</span><input name="http_port" type="number" min="1" max="65535" /></label>
            </div>
            <label class="check"><input name="allow_lan" type="checkbox" /> <span>Allow connections from the local network</span></label>
            <div class="lan-auth" id="lan-auth" hidden>
              <div class="row">
                <label><span class="lbl">Login for devices on the network<button type="button" class="info-btn" data-info="i-lan" aria-label="Details">ⓘ</button></span><input name="lan_username" readonly /></label>
                <label><span class="lbl">Password for devices on the network</span><input name="lan_password" readonly /></label>
              </div>
              <p class="info" id="i-lan" hidden>Devices on the network need this login and password; programs on this computer connect without a password (on Android — if “Login and password for apps on the phone too” is off).</p>
              <div class="form-actions">
                <button type="button" class="btn small" id="lan-copy">Copy</button>
                <button type="button" class="btn small" id="lan-new-password">New password</button>
              </div>
            </div>
          </fieldset>
`;
