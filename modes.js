const groups = new Map([
  ["coding", ["Cursor.exe", "Code.exe", "wt.exe"]],
  ["social", ["whatsapp://", "explorer.exe"]],
  ["gaming", ["steam://", "roblox://", "com.epicgames.launcher://"]]
]);

async function launch(mode, open) {
  if (!groups.has(mode)) throw new Error("Unknown mode");
  const apps = groups.get(mode);
  const results = await Promise.allSettled(apps.map(async app => open(app)));
  const failed = apps.filter((_,i) => results[i].status === "rejected");
  return failed.length ? "Could not launch " + failed.join(", ") : "Launch requests sent.";
}
module.exports = { launch };
