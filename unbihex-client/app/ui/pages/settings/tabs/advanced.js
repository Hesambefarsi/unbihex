// Вкладка «Расширенные» (режим разработчика): типизированные поля с диапазоном,
// подсказкой и кнопкой «По умолчанию», затем переопределения конфига ядра.
import { ADV_GROUPS, TOP_FIELDS } from "../advanced-fields.js";

const reset = (key) =>
  `<button type="button" class="btn small" data-adv-reset="${key}" title="Restore default value">Default</button>`;

const info = (id) => `<button type="button" class="info-btn" data-info="${id}" aria-label="Details">ⓘ</button>`;

function numberField(f) {
  const range = f.text
    ? ""
    : ` min="${f.zero ? 0 : f.min}" max="${f.max}" step="1"`;
  const input = f.text
    ? `<input name="adv_${f.key}" type="text" inputmode="decimal" spellcheck="false" placeholder="${f.def}" />`
    : `<input name="adv_${f.key}" type="number"${range} placeholder="${f.def}" />`;
  return `            <div class="adv-field">
              <label><span class="lbl">${f.label}${info(`i-adv-${f.key}`)}</span>${input}</label>
              ${reset(f.key)}
            </div>
            <p class="info" id="i-adv-${f.key}" hidden>${f.hint} Allowed: ${f.text ? "IPv4 network /8–/24 outside private and reserved ranges" : `${f.zero ? "0 or " : ""}${f.min}–${f.max}`}; default ${f.def === 0 ? "0" : f.def}.</p>`;
}

function group(g, n) {
  return `          <fieldset data-tab="advanced">
            <legend>${g.title}</legend>
            <p class="hint">${g.info}</p>
${g.fields.map(numberField).join("\n")}${n === 1 ? tunnelExtra : ""}
          </fieldset>`;
}

// The tunnel group also holds the settings that are saved beside the rest.
const [tunName, tunRoutes, defIface, defMark] = TOP_FIELDS;
const tunnelExtra = `
            <div class="adv-field">
              <label><span class="lbl">Tunnel interface name${info("i-adv-tun_name")}</span><input name="tun_name" type="text" maxlength="15" spellcheck="false" placeholder="${tunName.def}" /></label>
              ${reset("tun_name")}
            </div>
            <p class="info" id="i-adv-tun_name" hidden>${tunName.hint}</p>
            <div class="adv-field">
              <label class="check"><input name="tun_routes" type="checkbox" /> <span>Route all traffic into the tunnel${info("i-adv-tun_routes")}</span></label>
              ${reset("tun_routes")}
            </div>
            <p class="info" id="i-adv-tun_routes" hidden>${tunRoutes.hint}</p>
            <div class="adv-field">
              <label><span class="lbl">Interface for own connections${info("i-adv-default_interface")}</span><input name="default_interface" type="text" spellcheck="false" placeholder="detected automatically" /></label>
              ${reset("default_interface")}
            </div>
            <p class="info" id="i-adv-default_interface" hidden>${defIface.hint}</p>
            <div class="adv-field">
              <label><span class="lbl">Socket mark (fwmark), Linux${info("i-adv-default_mark")}</span><input name="default_mark" type="number" min="${defMark.min}" max="${defMark.max}" step="1" placeholder="not set" /></label>
              ${reset("default_mark")}
            </div>
            <p class="info" id="i-adv-default_mark" hidden>${defMark.hint}</p>
            <p class="hint" id="adv-net-now"></p>
            <div class="form-actions"><button type="button" class="btn small" data-tab-goto="network">MTU — “Connection”</button><button type="button" class="btn small" data-tab-goto="dns">DNS servers</button></div>`;

export const advancedMarkup = `${ADV_GROUPS.map(group).join("\n")}
          <fieldset data-tab="advanced">
            <legend>Rule database addresses</legend>
            <p class="hint" id="adv-geo-urls"></p>
            <div class="form-actions"><button type="button" class="btn small" data-tab-goto="routing">Change in “Routing”</button></div>
          </fieldset>
          <fieldset data-tab="advanced">
            <legend>Core config overrides (JSON)${info("i-adv-patch")}</legend>
            <p class="info" id="i-adv-patch" hidden>An RFC 7396 JSON patch is applied on top of the config the client builds from the settings before every start: objects are merged by key, <code>null</code> removes a key, arrays and values are replaced as a whole. The config and the result go through the core’s validation; on error the settings are not saved. Outside developer mode the patch is not applied. Client mechanisms outside the core config (routes that bypass the server, system DNS, tunnel rules) are not disabled by the patch, but the bypass routes are built from the server addresses in the resulting config.</p>
            <div class="warn"><span>Changes can weaken protection (Kill Switch, routing): for example, <code>route.final</code> with the value <code>direct</code> will let traffic bypass the server.</span></div>
            <textarea name="config_patch" rows="8" spellcheck="false" placeholder='{"limits": {"max_connections": 8192}}'></textarea>
            <p class="hint" id="patch-status"></p>
            <p class="hint" id="patch-warnings" hidden style="color: var(--bad)"></p>
            <div class="form-actions">
              <button type="button" class="btn" id="patch-preview">Show resulting config</button>
              <button type="button" class="btn" id="patch-hide" hidden>Hide</button>
              <button type="button" class="btn small" data-adv-reset="config_patch">Clear</button>
            </div>
            <pre class="update-notes" id="patch-result" hidden></pre>
          </fieldset>
          <fieldset data-tab="advanced">
            <legend>Section reset</legend>
            <div class="form-actions">
              <button type="button" class="btn danger" id="adv-reset-all">Reset “Advanced”</button>
            </div>
          </fieldset>`;
