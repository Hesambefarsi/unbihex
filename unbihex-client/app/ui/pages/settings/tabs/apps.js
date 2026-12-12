// Вкладка «Приложения» (Android).
export const appsMarkup = `          <fieldset data-tab="apps" id="android-apps">
            <legend>Apps in VPN<button type="button" class="info-btn" data-info="i-apps" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-apps" hidden>“Selected only” — only the checked apps go through the VPN, “all except” — all apps except the checked ones. Unbihex itself always bypasses the VPN. If none of the checked apps is installed on the phone, everything goes through the VPN. Takes effect on the next connection.</p>
            <label><span class="lbl">Which apps</span>
              <select name="android_apps_mode">
                <option value="all">All apps</option>
                <option value="only">Selected only</option>
                <option value="except">All except selected</option>
              </select>
            </label>
            <div class="form-actions">
              <button type="button" class="btn" id="apps-pick">Select apps…</button>
              <span class="hint" id="apps-count"></span>
            </div>
          </fieldset>
`;
