import { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Recipe } from "@/types";
import { RecipeCard } from "@/components/RecipeCard";
import { getFavorites } from "@/utils/favorites";

export default function FavouriteScreen() {
  const [favorites, setFavorites] = useState<Recipe[]>([]);

  useEffect(() => {
    loadFavs();
  }, []);

  const loadFavs = async () => {
    const saved = await getFavorites();
    setFavorites(saved);
  };

  return (
    <ScrollView style={styles.container}>
      {favorites.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No favourite recipe</Text>
        </View>
      ) : (
        favorites.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={true}
            onToggleFavorite={() => {}}
            onPress={() => {}}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  emptyBox: { marginTop: 120, padding: 20, backgroundColor: "#eee", borderRadius: 10 },
  emptyText: { fontSize: 16, textAlign: "center", color: "#555" },
});
