// Плашка «Сохранить / Отменить» (PR #58).
export const saveBarMarkup = `          <!-- By Finorion (github.com/Finorion), PR #58: shown only with unsaved changes. -->
          <div class="save-bar" id="save-bar" hidden>
            <div class="save-bar-info">
              <div class="save-bar-title">You have unsaved changes</div>
              <div class="save-bar-sub">If a connection is active it will restart</div>
            </div>
            <div class="save-bar-actions">
              <button type="button" class="btn" id="save-bar-cancel">Revoke</button>
              <button type="submit" class="btn primary">Save</button>
            </div>
          </div>`;
