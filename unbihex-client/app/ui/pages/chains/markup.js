// Разметка экрана «Цепочки».
const step = (n, title, id) => `
          <label>${title}
            <div class="chain-pick">
              <select id="${id}"></select>
              <button type="button" class="ping-val" id="chain-ping-${n}" title="Measure again"></button>
            </div>
          </label>
          <button type="button" class="btn small chain-cand" id="chain-cand-${n}">Ping of options</button>`;

export const chainsMarkup = `
        <header class="view-head">
          <h1>Chains</h1>
        </header>
        <div class="panel chain-form">
          <div class="panel-title">Create chain</div>
          <label>Server pool
            <select id="chain-pool"><option value="">All servers</option></select>
          </label>
          <input type="search" id="chain-search" placeholder="Search by name" autocomplete="off" aria-label="Search by name">
          <label class="chain-check"><input type="checkbox" id="chain-sort"> Sort by ping</label>
          <div class="chain-tools">
            <button type="button" class="btn small" id="chain-ping-all">Ping all steps</button>
            <button type="button" class="btn small" id="chain-auto">Pick automatically</button>
            <button type="button" class="btn small" id="chain-auto-cancel" hidden>Cancel</button>
          </div>
          <div class="hint" id="chain-auto-status" aria-live="polite"></div>${step(0, "First server (after you)", "chain-first")}${step(1, "Intermediate server (optional)", "chain-mid")}${step(2, "Last server (exit to the internet, seen by websites)", "chain-last")}
          <div class="chain-path" id="chain-preview"></div>
          <button class="btn primary" id="chain-create">Create</button>
        </div>
        <div class="panel">
          <div class="panel-title">Your chains</div>
          <div id="chain-list"></div>
        </div>
      `;
