// Разметка журнала соединений (режим разработчика) и диалога отчётов.
export const journalMarkup = `
        <div class="toolbar j-toolbar">
          <button class="btn" id="j-pause">Pause</button>
          <button class="btn" id="j-clear">Clear</button>
          <button class="btn" id="j-save">Save report now</button>
          <button class="btn" id="j-reports">Reports…</button>
        </div>
        <div class="j-report" id="j-report" hidden>
          <span id="j-report-title"></span>
          <span class="spacer"></span>
          <button class="btn small" id="j-report-share">Share</button>
          <button class="btn small" id="j-live">Back to live log</button>
        </div>
        <div class="j-filters" id="j-filters">
          <select id="j-period" aria-label="Period">
            <option value="all">Whole session</option>
            <option value="5">5 min</option>
            <option value="15">15 min</option>
            <option value="60">1 h</option>
            <option value="custom">Period…</option>
          </select>
          <span class="j-range" id="j-range" hidden>
            <input type="datetime-local" step="1" id="j-from" aria-label="From" />
            <input type="datetime-local" step="1" id="j-to" aria-label="To" />
          </span>
          <select id="j-app" aria-label="App"></select>
          <select id="j-route" aria-label="Route">
            <option value="">Any route</option>
            <option value="direct">Direct</option>
            <option value="proxy">Via server</option>
            <option value="block">Block</option>
            <option value="pending">Still connecting</option>
            <option value="dns">DNS queries</option>
            <option value="event">Events</option>
          </select>
          <label class="check"><input type="checkbox" id="j-errors" /> <span>Errors only</span></label>
          <input type="search" id="j-q" placeholder="Domain or IP" aria-label="Search" />
        </div>
        <p class="hint j-status" id="j-status"></p>
        <div class="j-wrap">
          <table class="journal">
            <thead><tr>
              <th>Time</th><th>App</th><th>Domain / address</th><th>Port</th><th>Proto</th>
              <th>Route</th><th>↑ / ↓</th><th>Dur.</th><th>Error</th>
            </tr></thead>
            <tbody id="j-rows"></tbody>
          </table>
        </div>
      `;

export const reportsDialogMarkup = `<dialog id="dlg-reports">
    <form method="dialog" class="dlg">
      <h2>Reports</h2>
      <p class="hint" id="reports-dir"></p>
      <div class="reports-list" id="reports-list"></div>
      <div class="dlg-actions">
        <span class="spacer"></span>
        <button value="cancel" class="btn">Close</button>
      </div>
    </form>
  </dialog>`;
