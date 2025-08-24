import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@favorites_repos";

export async function getFavorites() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function toggleFavorite(repo) {
  const current = await getFavorites();
  const exists = current.find((r) => r.id === repo.id);
  let next;
  if (exists) next = current.filter((r) => r.id !== repo.id);
  else next = [{ id: repo.id, name: repo.name, owner: repo.owner.login }, ...current];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export async function isFavorite(id) {
  const current = await getFavorites();
  return current.some((r) => r.id === id);
}
