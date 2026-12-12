// Вкладка «DNS».
export const dnsMarkup = `          <fieldset data-tab="dns">
            <legend>DNS<button type="button" class="info-btn" data-info="i-dns" aria-label="Details">ⓘ</button></legend>
            <p class="info" id="i-dns" hidden>Address <code>1.1.1.1</code> — plain DNS (port 53); custom port — <code>1.1.1.1:5353</code> or <code>udp://1.1.1.1:5353</code>, IPv6 — <code>[::1]:5353</code>; <code>tcp://1.1.1.1:53</code> — TCP only; <code>https://server/dns-query</code> — DNS over HTTPS (<code>https://server:8443/path</code>), <code>tls://server</code> — DNS over TLS (<code>tls://server:853</code>, the certificate is verified). Without a home DNS, the remote one answers for all sites: queries follow the same rules as traffic (with “Everything through VPN” — through the server), and the addresses of “direct” sites are learned from it directly. With a home DNS, sites that go direct by the rules are asked at the home DNS directly, and all the others at the remote one and only through the VPN; the home DNS does not see site names going through the VPN. The name of a DoH/DoT server is learned from the servers on the list given by IP address, and without them from Cloudflare and Google over HTTPS.</p>
            <label><span class="lbl">Remote DNS<button type="button" class="info-btn" data-info="i-dns-upstream" aria-label="Details">ⓘ</button></span><input name="dns_upstream" placeholder="1.1.1.1, 8.8.8.8" /></label>
            <p class="info" id="i-dns-upstream" hidden>For sites through the VPN.</p>
            <label><span class="lbl">Preset</span>
              <select id="dns-preset">
                <option value="">Custom</option>
                <option value="1.1.1.1, 8.8.8.8">Plain DNS: Cloudflare and Google</option>
                <option value="https://1.1.1.1/dns-query, https://1.0.0.1/dns-query">Cloudflare, DNS over HTTPS</option>
                <option value="https://8.8.8.8/dns-query, https://8.8.4.4/dns-query">Google, DNS over HTTPS</option>
                <option value="https://9.9.9.9/dns-query, https://149.112.112.112/dns-query">Quad9, DNS over HTTPS</option>
                <option value="https://94.140.14.14/dns-query, https://94.140.15.15/dns-query">AdGuard, DNS over HTTPS</option>
                <option value="tls://1.1.1.1, tls://1.0.0.1">Cloudflare, DNS over TLS</option>
              </select>
            </label>
            <label><span class="lbl">Home DNS<button type="button" class="info-btn" data-info="i-dns-direct" aria-label="Details">ⓘ</button></span><input name="dns_direct" placeholder="empty — remote DNS, direct" /></label>
            <p class="info" id="i-dns-direct" hidden>For sites going direct. Empty — remote DNS, direct.</p>
            <label><span class="lbl">Preset</span>
              <select id="dns-direct-preset">
                <option value="">Custom</option>
                <option value="-">None: ask the remote DNS directly</option>
                <option value="77.88.8.8, 77.88.8.1">Yandex DNS</option>
                <option value="https://77.88.8.8/dns-query, https://77.88.8.1/dns-query">Yandex, DNS over HTTPS</option>
                <option value="1.1.1.1, 8.8.8.8">Plain DNS: Cloudflare and Google</option>
                <option value="https://1.1.1.1/dns-query, https://8.8.8.8/dns-query">Cloudflare and Google, DNS over HTTPS</option>
                <option value="https://9.9.9.9/dns-query, https://149.112.112.112/dns-query">Quad9, DNS over HTTPS</option>
                <option value="https://94.140.14.14/dns-query, https://94.140.15.15/dns-query">AdGuard, DNS over HTTPS</option>
              </select>
            </label>
          </fieldset>
`;
