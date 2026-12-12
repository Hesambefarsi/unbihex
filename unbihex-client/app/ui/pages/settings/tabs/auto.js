// Вкладка «Автовыбор».
export const autoMarkup = `          <fieldset data-tab="auto">
            <legend>Server auto-select<button type="button" class="info-btn" data-info="i-auto" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-auto" hidden>The group is the selected server plus the other servers of its subscription that the core supports (up to 20), excluding excluded ones, or the servers of the active template from any subscriptions. To exclude a server use the “⋯” menu in the server row (the item is visible when auto-select is on and no template is selected); the selected server is always in the group. Each one is checked by a request to the connectivity check address (Google generate_204 by default; changed on the “Connection” tab) once a minute and right after a failure; on failure new connections go through the next server, open ones are not dropped. The current server is shown under the connect button.</p>
            <label><span class="lbl">If the server stops working</span>
              <select name="auto_select">
                <option value="off">Do not switch</option>
                <option value="fallback">Switch to the next working one</option>
                <option value="least_ping">Choose the lowest latency</option>
              </select>
            </label>
            <label><span class="lbl">Servers</span>
              <select name="auto_template" id="auto-template"></select>
            </label>
            <label><span class="lbl">Latency threshold, ms<button type="button" class="info-btn" data-info="i-threshold" aria-label="Details">ⓘ</button></span><input name="auto_threshold_ms" type="number" min="0" max="60000" step="50" inputmode="numeric" placeholder="off" /></label>
            <p class="info" id="i-threshold" hidden>If two consecutive checks of the current server show latency above the threshold (or fail), auto-select switches to the fastest server of the group with latency below the threshold — when it is noticeably faster. If all servers are above the threshold, the current one stays. 0 or empty — off.</p>
          </fieldset>

          <fieldset data-tab="auto">
            <legend>Templates<button type="button" class="info-btn" data-info="i-templates" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-templates" hidden>A template is a set of servers from any subscriptions. When a template is selected above, auto-select switches only among its servers. A template’s contents survive subscription updates. You can also add a server to a template or remove it from the “⋯” menu in the server row. Templates change immediately; selecting a template takes effect with the “Save” button.</p>
            <div id="templates-list" class="tpl-list"></div>
            <div class="form-actions"><button type="button" class="btn" id="tpl-new">New template…</button></div>
          </fieldset>

          <fieldset data-tab="auto">
            <legend>During whitelists<button type="button" class="info-btn" data-info="i-whitelist" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-whitelist" hidden>Whitelists — when a mobile operator lets through only allowed sites and addresses. Unbihex checks this directly, bypassing the VPN: a connection and the start of TLS to whitelisted sites and to the others, 3 seconds each, all at once. If the whitelisted ones open and most of the others do not — whitelists; if everything opens — normal network; if not even the whitelisted ones open — no network, nothing changes. The state changes after two identical checks in a row. Checks run once a minute while the window is open or the screen is on, every 5 minutes in the background, immediately on a network change and after several connection drops in a row. While the mode is on, the connect button is yellow with “Whitelists” under it (on Android and in the notification). The template and routing below are switched on for that time; afterwards the previous ones return unless you changed them yourself. Without a template and routing — indicator only.</p>
            <label><span class="lbl">Mode</span>
              <select name="whitelist_mode">
                <option value="auto">Detect automatically</option>
                <option value="on">Always on</option>
                <option value="off">Off</option>
              </select>
            </label>
            <p class="hint" id="wl-status"></p>
            <label><span class="lbl">Check by servers<button type="button" class="info-btn" data-info="i-wl-servers" aria-label="Details">ⓘ</button></span>
              <select name="whitelist_servers_template" id="wl-servers"></select>
            </label>
            <p class="info" id="i-wl-servers" hidden>A template with ordinary VPN servers — the ones that whitelists block (not bypass servers). On every check, five random ones among them are connected to directly, bypassing the VPN: if at least three respond (or all, if there are fewer) — there are no whitelists, whatever the sites show; if none responds — whitelists. Unlimited subscription servers change: keep the template up to date.</p>
            <label><span class="lbl">Auto-select template</span>
              <select name="whitelist_template" id="wl-template"></select>
            </label>
            <label><span class="lbl">Routing</span>
              <select name="whitelist_routing">
                <option value="">Do not change</option>
                <option value="global">Everything through VPN</option>
                <option value="bypass_ru">Russia direct</option>
                <option value="only_listed">Selected sites only</option>
                <option value="blocked_only">Blocked only</option>
              </select>
            </label>
            <label><span class="lbl">Whitelisted sites<button type="button" class="info-btn" data-info="i-wl-hosts" aria-label="Details">ⓘ</button></span><textarea name="whitelist_allowed" rows="3" placeholder="ya.ru&#10;vk.com&#10;gosuslugi.ru"></textarea></label>
            <p class="info" id="i-wl-hosts" hidden>One per line: <code>site</code>, <code>site:port</code> or <code>IP:port</code> (port 443 if not specified). Empty — defaults, as in the hint.</p>
            <label><span class="lbl">Non-whitelisted sites</span><textarea name="whitelist_blocked" rows="3" placeholder="google.com&#10;cloudflare.com&#10;1.1.1.1&#10;8.8.8.8&#10;9.9.9.9"></textarea></label>
          </fieldset>
`;
