import { loadFish, search } from "./data.js";
import { showFish } from "./page.js";

const status = document.querySelector("#status");
const list = document.querySelector("#list");
const word = document.querySelector("#word");
const button = document.querySelector("#go");

try {
  const fish = await loadFish();

  function update() {
    const found = search(fish, word.value.trim());
    showFish(list, found);
    status.textContent = found.length + " fish found";
  }

  update();
  button.addEventListener("click", update);
} catch (error) {
  status.textContent = "Sorry, the fish did not load.";
}
