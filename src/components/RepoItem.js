import { Image, Text, TouchableOpacity, View } from "react-native";

export default function RepoItem({ item, onPress, onOwnerPress, onToggleFav, isFav }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ paddingVertical: 12, gap: 6 }}>
      <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>

      <TouchableOpacity onPress={onOwnerPress} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Image source={{ uri: item.owner.avatar_url }} style={{ width: 20, height: 20, borderRadius: 10 }} />
        <Text style={{ color: "#1f6feb" }}>{item.owner.login}</Text>
      </TouchableOpacity>

      <Text>⭐ {item.stargazers_count}   🍴 {item.forks_count}</Text>

      <TouchableOpacity
        onPress={onToggleFav}
        style={{
          alignSelf: "flex-start",
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: isFav ? "#e11d48" : "#cbd5e1",
        }}
      >
        <Text style={{ color: isFav ? "#e11d48" : "#334155" }}>
          {isFav ? "★ Favorit" : "☆ Tambahkan ke Favorit"}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 1, backgroundColor: "#e5e7eb", marginTop: 10 }} />
    </TouchableOpacity>
  );
}
