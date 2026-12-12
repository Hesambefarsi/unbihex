// Вкладка «Реклама».
export const adblockMarkup = `          <fieldset data-tab="adblock">
            <legend>Ad blocking</legend>
            <label class="check"><input name="adblock" type="checkbox" /> <span>Block ads and trackers<button type="button" class="info-btn" data-info="i-adblock" aria-label="Details">ⓘ</button></span></label>
            <p class="info" id="i-adblock" hidden>Domains from the lists (hosts format) do not open, and in TUN mode and on Android their names are not resolved. Sites from “Always through VPN” and “Always direct” are not blocked. Lists are downloaded from their authors after saving and updated once a week.</p>
            <div id="adblock-presets"></div>
            <label><span class="lbl">Custom lists<button type="button" class="info-btn" data-info="i-adblock-custom" aria-label="Details">ⓘ</button></span><textarea name="adblock_custom" rows="2" placeholder="https://example.com/hosts.txt"></textarea></label>
            <p class="info" id="i-adblock-custom" hidden>https:// addresses, one per line.</p>
            <p class="hint" id="adblock-status">Not downloaded.</p>
            <div class="form-actions"><button type="button" class="btn" id="adblock-update">Download / update lists</button></div>
          </fieldset>
`;
