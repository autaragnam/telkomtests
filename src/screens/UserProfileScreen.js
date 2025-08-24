import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, ScrollView, Text } from "react-native";
import { getUserProfile } from "../api/github";

export default function UserProfileScreen({ route }) {
  const { username } = route.params;
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await getUserProfile(username);
        setUser(res.data);
      } catch (e) {
        Alert.alert("Error", "Gagal memuat profil user.");
      }
    })();
  }, []);

  if (!user) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <ScrollView contentContainerStyle={{ alignItems: "center", padding: 20 }}>
      <Image source={{ uri: user.avatar_url }} style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 12 }} />
      <Text style={{ fontSize: 20, fontWeight: "700" }}>{user.name || user.login}</Text>
      {user.bio ? <Text style={{ textAlign: "center", marginVertical: 8 }}>{user.bio}</Text> : null}
      <Text>Repos publik: {user.public_repos}</Text>
      <Text>Followers: {user.followers}   Following: {user.following}</Text>
    </ScrollView>
  );
}
