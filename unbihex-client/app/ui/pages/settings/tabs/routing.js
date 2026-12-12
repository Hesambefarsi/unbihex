// Вкладка «Маршрутизация».
export const routingMarkup = `          <fieldset data-tab="routing">
            <legend>Site lists<button type="button" class="info-btn" data-info="i-lists" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-lists" hidden>One per line: domain (with subdomains), <code>full:exact.domain</code>, <code>keyword:word</code>, IP or subnet, <code>geosite:category</code>, <code>geoip:code</code>.</p>
            <label><span class="lbl">Always through VPN</span><textarea name="proxy_list" rows="4" placeholder="youtube.com&#10;keyword:google"></textarea></label>
            <label><span class="lbl">Always direct</span><textarea name="direct_list" rows="4" placeholder="example.ru&#10;10.0.0.0/8"></textarea></label>
            <label><span class="lbl">Block</span><textarea name="block_list" rows="3" placeholder="ads.example.com"></textarea></label>
            <label><span class="lbl">Domains with addresses on the local network<button type="button" class="info-btn" data-info="i-private" aria-label="Details">ⓘ</button></span><textarea name="private_names" rows="2" placeholder="plex.direct"></textarea></label>
            <p class="info" id="i-private" hidden>For all other domains Unbihex does not allow pointing into the local network (DNS rebinding protection).</p>
          </fieldset>
          <fieldset data-tab="routing">
            <legend>Rule databases (geosite / geoip)</legend>
            <p class="hint" id="geo-status">Not downloaded.</p>
            <ul class="hint" id="geo-files"></ul>
            <div class="form-actions">
              <button type="button" class="btn" id="geo-update">Update databases</button>
              <button type="button" class="btn" id="geo-full">Download full databases (.dat, ~108 MB)</button>
            </div>
            <p class="hint">Only the categories in use are downloaded (.srs, about 1 MB). Full databases are needed only for categories that are not in .srs.</p>
            <label><span class="lbl">.srs, base address (https)</span><input name="geo_srs_url" /></label>
            <label><span class="lbl">geosite.dat</span><input name="geosite_url" /></label>
            <label><span class="lbl">geoip.dat</span><input name="geoip_url" /></label>
            <label class="check"><input name="geo_auto_update" type="checkbox" /> <span>Update once a week</span></label>
          </fieldset>
`;
