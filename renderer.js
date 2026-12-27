const cards = [...document.querySelectorAll("[data-mode]")];
const output = document.querySelector("#status");
let busy = false;
let pending = null;
let expires;
function cancelPending() {
  clearTimeout(expires);
  pending = null;
  output.textContent = "Launch cancelled.";
}
window.addEventListener("blur", () => { if (pending) cancelPending(); });
async function select(card) {
  if (!card || busy) return;
  if (!window.dashboard) {
    output.textContent = "Preview only · " + card.querySelector("h2").textContent;
    return;
  }
  if (card.dataset.mode !== "neutral" && pending !== card) {
    clearTimeout(expires);
    pending = card;
    output.textContent = "Select " + card.querySelector("h2").textContent +
      " again within 5 seconds to launch. Escape cancels.";
    expires = setTimeout(cancelPending, 5000);
    return;
  }
  clearTimeout(expires);
  pending = null;
  busy = true;
  try {
    output.textContent = await window.dashboard.launch(card.dataset.mode);
  } catch {
    output.textContent = "Launch request failed.";
  } finally { busy = false; }
}
for (const card of cards) card.onclick = () => select(card);
window.addEventListener("keydown", e => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "Escape") pending ? cancelPending() : select(cards[3]);
  else if (/^[1-4]$/.test(e.key)) select(cards[Number(e.key)-1]);
  else if (["Enter"," "].includes(e.key) && cards.includes(e.target)) {
    e.preventDefault();
    select(e.target);
  }
});
