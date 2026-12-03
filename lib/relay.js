// iCloud Private Relay (George, 3/12/2026). When Safari arrives through one of
// the three networks that carry Apple's relay, the city, the coordinates and
// the IP's time zone belong to the relay (a Mexico City visitor read as
// "Dallas"). Same test the person-or-machine rule has used since 6/11
// (lib/dailyReport.js, RELAY_NETWORK). It only changes what George reads;
// no count, no score and no rule depends on it.
const RELAY_NETWORK = /akamai|cloudflare|fastly/i;

export function isPrivateRelay({ network, browser } = {}) {
  return RELAY_NETWORK.test(String(network || "")) && /safari/i.test(String(browser || ""));
}
