import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Button, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { getRepoDetail } from "../api/github";
import { isFavorite, toggleFavorite } from "../storage/favorites";

export default function RepoDetailScreen({ route, navigation }) {
  const { owner, name } = route.params;
  const [repo, setRepo] = useState(null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    (async () => setFav(await isFavorite(`${owner}/${name}`)))(); // harmless check, id used later anyway
    (async () => {
      try {
        const res = await getRepoDetail(owner, name);
        setRepo(res.data);
      } catch (e) {
        Alert.alert("Error", "Gagal memuat detail repo.");
      }
    })();
  }, []);

  if (!repo) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 6 }}>{repo.name}</Text>

      <TouchableOpacity
        style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}
        onPress={() => navigation.navigate("UserProfile", { username: repo.owner.login })}
      >
        <Image source={{ uri: repo.owner.avatar_url }} style={{ width: 24, height: 24, borderRadius: 12 }} />
        <Text style={{ color: "#1f6feb" }}>{repo.owner.login}</Text>
      </TouchableOpacity>

      <Text style={{ marginBottom: 6 }}>⭐ {repo.stargazers_count}   🍴 {repo.forks_count}</Text>
      {repo.description ? <Text style={{ marginBottom: 12 }}>{repo.description}</Text> : null}

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 12 }}>
        <Button title="Buka di GitHub" onPress={() => Linking.openURL(repo.html_url)} />
        <Button
          title="Tambah/Hapus Favorit"
          onPress={async () => {
            await toggleFavorite(repo);
            setFav((v) => !v);
            Alert.alert("Favorit", "Status favorit diperbarui.");
          }}
        />
      </View>

      {repo.language ? <Text>Bahasa utama: {repo.language}</Text> : null}
      {repo.license?.name ? <Text>Lisensi: {repo.license.name}</Text> : null}
      {repo.open_issues_count >= 0 ? <Text>Open issues: {repo.open_issues_count}</Text> : null}
    </ScrollView>
  );
}
