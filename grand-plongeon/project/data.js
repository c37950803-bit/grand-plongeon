export async function loadFish() {
  const response = await fetch("fish.json");
  if (!response.ok) {
    throw new Error("Could not load the fish");
  }
  return await response.json();
}

export function search(list, text) {
  const word = text.toLowerCase();
  return list.filter(fish => fish.name.toLowerCase().includes(word));
}
