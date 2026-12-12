// Вкладка «Общие».
export const generalMarkup = `          <fieldset data-tab="general">
            <legend>Updates<button type="button" class="info-btn" data-info="i-updates" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-updates" hidden>Unbihex asks GitHub for the latest release <code>crystalmasta/unbihex</code> (over HTTPS only) no more than once a day. Nothing is downloaded without the “Update” button. On Windows x64 the installer or portable archive matching your installation is downloaded: the client closes, updates and starts again (administrator confirmation may be required); on Android — the APK for your processor; the file is verified against the SHA-256 from the same release, and Android verifies the APK signature. On macOS and Linux — only a link to the release. A network error does not affect the VPN: the check quietly repeats later.</p>
            <label class="check"><input name="check_updates" type="checkbox" /> <span>Check for updates automatically</span></label>
            <div class="form-actions">
              <button type="button" class="btn" id="update-check">Check now</button>
            </div>
            <p class="hint" id="update-status"></p>
            <div class="update-box" id="update-box" hidden>
              <div class="update-title" id="update-title"></div>
              <pre class="update-notes" id="update-notes"></pre>
              <div class="form-actions">
                <button type="button" class="btn primary" id="update-install">Refresh</button>
                <a href="#" class="link" id="update-page" data-href="">Release page</a>
              </div>
            </div>
          </fieldset>
          <fieldset data-tab="general">
            <legend>Startup</legend>
            <div id="desktop-autostart">
              <label class="check"><input name="auto_start" type="checkbox" /> <span>Start when signing in to Windows</span></label>
              <label class="check"><input name="auto_start_show_window" type="checkbox" /> <span>Open the window on autostart</span></label>
              <label class="check"><input name="auto_start_admin" type="checkbox" /> <span>With administrator rights<button type="button" class="info-btn" data-info="i-autostart-admin" aria-label="Details">ⓘ</button></span></label>
              <p class="info" id="i-autostart-admin" hidden>Required for TUN mode. With administrator rights the program starts via a Task Scheduler task, without a UAC prompt at sign-in. Only Unbihex running as administrator can turn this autostart on or off — the program will offer a restart. Without these rights, connecting at sign-in in TUN mode will not work — a window with the reason will open. Turn the portable version off here before deleting its folder.</p>
            </div>
            <label class="check"><input name="auto_connect" type="checkbox" /> <span>Connect on launch</span></label>
            <div id="android-notification">
              <label class="check"><input name="android_notification" type="checkbox" /> <span>“VPN is on” notification<button type="button" class="info-btn" data-info="i-notification" aria-label="Details">ⓘ</button></span></label>
              <p class="info" id="i-notification" hidden>Keeps the VPN on when the app is swiped away from recents. Without the notification Android may close the VPN in the background. Takes effect on the next connection.</p>
            </div>
          </fieldset>
          <fieldset data-tab="general">
            <legend>Log</legend>
            <label><span class="lbl">Log verbosity</span>
              <select name="log_level">
                <option value="error">Errors only</option>
                <option value="warn">Warnings</option>
                <option value="info">Normal</option>
                <option value="debug">Debug</option>
              </select>
            </label>
          </fieldset>
          <fieldset data-tab="general" id="dev-settings" hidden>
            <legend>Developer mode<button type="button" class="info-btn" data-info="i-dev" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-dev" hidden>A “Connections” tab appears in the “Log”: every connection and UDP flow (app, domain, port, rule, route, bytes, duration, close reason), DNS queries, template and server changes by auto-select. A report is written for every connection <code>unbihex-report-*.jsonl</code> (JSON Lines, keys, UUIDs and passwords hidden). Only your own old reports beyond the number below are deleted. The owning app is determined on Android, Windows and Linux; on macOS and iOS — “—”. Enabled by seven taps on the version at the bottom of “General”.</p>
            <div class="form-actions">
              <span class="hint" id="report-dir"></span>
            </div>
            <div class="form-actions">
              <button type="button" class="btn" id="report-dir-choose">Choose reports folder</button>
              <button type="button" class="btn" id="report-dir-reset">App folder</button>
            </div>
            <label><span class="lbl">Reports to keep (1–100)</span>
              <input name="report_keep" type="number" min="1" max="100" step="1" />
            </label>
            <div class="form-actions">
              <button type="button" class="btn danger" id="dev-off">Turn off developer mode</button>
            </div>
          </fieldset>
          <fieldset data-tab="general">
            <legend>Reset</legend>
            <div class="form-actions">
              <button type="button" class="btn danger" id="settings-reset">Reset all settings</button>
              <button type="button" class="info-btn" data-info="i-reset" aria-label="Details">ⓘ</button>
            </div>
            <p class="info" id="i-reset" hidden>All settings, including the mode, routing, DNS, site lists and apps in VPN, return to their defaults and are saved immediately. Servers, subscriptions, the selected server, exclusions and auto-select templates (the selected template resets to “All servers”) and the fingerprints of individual servers are kept; the password for devices on the network and the device identifier do not change.</p>
          </fieldset>
`;
