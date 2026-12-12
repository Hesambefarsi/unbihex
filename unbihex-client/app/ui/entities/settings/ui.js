// What each mode and routing choice does, shown under the switches on the home screen.
export const MODE_HINTS = {
  system_proxy: "Browsers and most programs go through the VPN. No administrator rights needed.",
  tun: "All traffic of the computer, including games and programs without proxy support. Administrator rights required.",
  proxy_only: "Nothing changes in the system: set the proxy manually in the program you need.",
};

export const ROUTING_HINTS = {
  global: "All traffic except the local network goes through the server.",
  bypass_ru: "Sites in the .ru, .su and .рф zones and major Russian services open directly.",
  only_listed: "Only sites from the “Always through VPN” list in settings go through the server.",
  blocked_only: "Only sites and addresses blocked in Russia (per the rule databases) go through the server; everything else goes direct.",
};
