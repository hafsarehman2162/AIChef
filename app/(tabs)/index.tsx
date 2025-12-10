import { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { ChefHat } from "lucide-react-native";

import { RecipeCard } from "@/components/RecipeCard";
import SearchBar from "@/components/SearchBar";
import { generateRecipes } from "@/lib/generateRecipe";
import { Recipe } from "@/types";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";

import { getFavorites, saveFavorites } from "@/utils/favorites";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Load favorites
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const saved = await getFavorites();
    setFavorites(saved);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const result = await generateRecipes(query);
      setRecipes(result);
    } catch (err) {
      console.error(err);
      setError("Failed to generate recipes. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (recipe: Recipe) => {
    const exists = favorites.find((f) => f.id === recipe.id);

    const updated = exists
      ? favorites.filter((f) => f.id !== recipe.id)
      : [...favorites, recipe];

    setFavorites(updated);
    await saveFavorites(updated);
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.row}>
          <View>
            <Text style={styles.greeting}>Hello, Chef!</Text>
            <Text style={styles.title}>What are you cooking?</Text>
          </View>

          <View style={styles.iconContainer}>
            <ChefHat color="#059669" size={20} />
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
      />

      {/* Loader */}
      {loading && (
        <View style={{ paddingVertical: 20, alignItems: "center" }}>
          <ActivityIndicator size="large" color="#10B981" />
        </View>
      )}

      {/* Error */}
      {error && (
        <View style={{ paddingVertical: 20, alignItems: "center" }}>
          <Text style={{ color: "red" }}>{error}</Text>
        </View>
      )}

      {/* Recipes List */}
      {recipes.length > 0 ? (
        recipes.map((recipe, index) => (
          <RecipeCard
            key={index}
            recipe={recipe}
            onPress={setSelectedRecipe}
            isFavorite={!!favorites.find((f) => f.id === recipe.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))
      ) : (
        !loading && (
          <View style={{ paddingVertical: 20, alignItems: "center", opacity: 0.5 }}>
            <Text>No recipes yet. Search for some delicious dishes!</Text>
          </View>
        )
      )}

      {/* Detail Modal */}
      <RecipeDetailModal
        visible={!!selectedRecipe}
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        isFavorite={
          !!(selectedRecipe && favorites.find((f) => f.id === selectedRecipe.id))
        }
        onToggleFavorite={toggleFavorite}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingVertical: 24,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    color: "#059669",
    fontWeight: "bold",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#D1FAE5",
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
});
