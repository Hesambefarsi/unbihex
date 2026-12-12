// Вкладка «Подписки».
export const subsTabMarkup = `          <fieldset data-tab="subs">
            <legend>Subscriptions</legend>
            <label><span class="lbl">User-Agent</span><input name="user_agent" /></label>
            <label class="check"><input name="send_hwid" type="checkbox" /> <span>Send device data<button type="button" class="info-btn" data-info="i-hwid" aria-label="Details">ⓘ</button></span></label>
            <p class="info" id="i-hwid" hidden>The provider receives the name, the system and a random identifier (x-hwid); panels with a device limit use them to tell devices apart.</p>
            <label><span class="lbl">Device name at the provider<button type="button" class="info-btn" data-info="i-device" aria-label="Details">ⓘ</button></span><input name="device_name" maxlength="64" /></label>
            <p class="info" id="i-device" hidden>Empty — the computer name or phone model. Sent only with the subscription request.</p>
          </fieldset>
`;
