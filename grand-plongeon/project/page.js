export function showFish(list, fish) {
  list.textContent = "";
  for (const one of fish) {
    const item = document.createElement("li");
    item.textContent = `${one.name}, ${one.depth} m`;
    list.append(item);
  }
}
