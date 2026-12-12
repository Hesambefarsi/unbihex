// Разметка экрана «Серверы».
export const serversMarkup = `
        <header class="view-head">
          <h1>Servers</h1>
          <div class="toolbar">
            <input type="search" id="server-search" placeholder="Search" />
            <button class="btn" id="sort-btn" title="Sort">In order</button>
            <select id="ping-method" title="How to check ping">
              <option value="proxy_get" title="Request through the server: does the whole chain work">Through proxy, GET</option>
              <option value="proxy_head" title="Same, HEAD request">Through proxy, HEAD</option>
              <option value="tcp" title="TCP connection to the server port only">TCP</option>
              <option value="icmp" title="Plain ping of the server address; many servers do not answer it">ICMP</option>
            </select>
            <button class="btn" id="ping-all">Check ping</button>
            <button class="btn" id="trust-all" hidden>Trust all</button>
            <button class="btn primary" data-open="add">Add</button>
          </div>
        </header>
        <div id="server-groups"></div>
      `;
