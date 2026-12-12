// Разметка экрана «Журнал».
export const logsMarkup = `
        <header class="view-head">
          <h1>Log</h1>
          <div class="segmented logs-mode" id="logs-mode" hidden>
            <button type="button" data-logs-mode="plain">Normal</button>
            <button type="button" data-logs-mode="conn">Connections</button>
          </div>
          <div class="toolbar" id="logs-tools">
            <button class="btn" id="logs-copy">Copy</button>
            <button class="btn" id="logs-save">Save to file</button>
            <button class="btn" id="logs-clear">Clear</button>
          </div>
        </header>
        <pre class="logs" id="logs"></pre>
        <div class="conn-journal" id="logs-conn" hidden></div>
      `;
