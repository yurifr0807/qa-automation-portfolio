export default async function globalTeardown() {
  await fetch("http://127.0.0.1:4174/__shutdown", { method: "POST" }).catch(() => undefined);
}
