// The text of the "server does not answer" notice (status.server_down): the home
// banner and the toast say the same.
export function serverDownText(down) {
  return down.pool ? "No auto-select server is responding" : `Server “${down.server_name}” is not responding`;
}
