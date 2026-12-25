const cards = [...document.querySelectorAll("[data-mode]")];
const output = document.querySelector("#status");
let busy = false;
async function select(card) {
  if (!card || busy) return;
  if (!window.dashboard) {
    output.textContent = "Preview only · " + card.querySelector("h2").textContent;
    return;
  }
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
  if (e.key === "Escape") select(cards[3]);
  else if (/^[1-4]$/.test(e.key)) select(cards[Number(e.key)-1]);
  else if (["Enter"," "].includes(e.key) && cards.includes(e.target)) {
    e.preventDefault();
    select(e.target);
  }
});
