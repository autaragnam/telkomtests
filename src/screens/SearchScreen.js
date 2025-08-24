import { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { searchRepos } from "../api/github";
import RepoItem from "../components/RepoItem";
import { getFavorites, toggleFavorite } from "../storage/favorites";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);

  const canLoadMore = useRef(true);

  useEffect(() => {
    (async () => setFavorites(await getFavorites()))();
  }, []);

  const runSearch = useCallback(async (reset = false) => {
    if (!query.trim()) return;
    if (loading) return;

    setLoading(true);
    setError("");
    try {
      const curPage = reset ? 1 : page;
      const res = await searchRepos(query.trim(), curPage, 20);
      const items = res?.data?.items ?? [];

      setRepos(prev => reset ? items : [...prev, ...items]);
      setPage(curPage + 1);
      canLoadMore.current = items.length > 0;
    } catch (e) {
      const msg =
        e?.response?.status === 403
          ? "Rate limit GitHub tercapai. Coba lagi beberapa saat."
          : "Gagal memuat data.";
      setError(msg);
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [query, page, loading]);

  const onRefresh = () => {
    setRefreshing(true);
    runSearch(true);
  };

  const onEndReached = () => {
    if (canLoadMore.current && !loading) runSearch(false);
  };

  const renderItem = ({ item }) => {
    const fav = favorites.some((f) => f.id === item.id);
    return (
      <RepoItem
        item={item}
        isFav={fav}
        onPress={() => navigation.navigate("RepoDetail", { owner: item.owner.login, name: item.name })}
        onOwnerPress={() => navigation.navigate("UserProfile", { username: item.owner.login })}
        onToggleFav={async () => setFavorites(await toggleFavorite(item))}
      />
    );
  };

  const ListHeader = (
    <View style={{ paddingBottom: 10 }}>
      <TextInput
        placeholder="Cari repository (mis. react native)"
        style={{ borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, padding: 12 }}
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
        onSubmitEditing={() => runSearch(true)}
      />

      {/* Tombol lihat favorit */}
      <TouchableOpacity
        onPress={() =>
          Alert.alert(
            "Favorit",
            favorites.length
              ? favorites.map((f) => `${f.owner}/${f.name}`).join("\n")
              : "Belum ada favorit."
          )
        }
        style={{ marginTop: 10, alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: "#cbd5e1" }}
      >
        <Text>📌 Lihat Favorit</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={repos}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={loading ? <ActivityIndicator style={{ marginVertical: 16 }} /> : null}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.6}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          !loading && !error ? (
            <Text style={{ textAlign: "center", marginTop: 40, color: "#64748b" }}>
              Ketik kata kunci lalu tekan enter untuk mencari repository.
            </Text>
          ) : null
        }
      />
    </View>
  );
}
