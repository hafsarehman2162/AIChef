import React from "react";
import { Text, View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Clock, Flame, Heart } from "lucide-react-native";
import { Recipe } from "@/types";

interface RecipeCardProps {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (recipe: Recipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onPress,
  isFavorite,
  onToggleFavorite,
}) => {
  const imageUrl = `https://picsum.photos/seed/${recipe.id}/400/300`;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(recipe)}
      activeOpacity={0.9}
    >
      {/* Image */}
      <Image source={{ uri: imageUrl }} style={styles.image} />

      {/* Favorite Button */}
      {onToggleFavorite && (
        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => onToggleFavorite(recipe)}
        >
          <Heart
            size={24}
            fill={isFavorite ? "#ef4444" : "transparent"}
            color={isFavorite ? "#ef4444" : "white"}
          />
        </TouchableOpacity>
      )}

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.desc}>{recipe.description}</Text>

        <View style={styles.footer}>
          <View style={styles.stat}>
            <Clock size={14} color="#6b7280" />
            <Text style={styles.statText}>{recipe.prepTime}</Text>
          </View>

          <View style={styles.stat}>
            <Flame size={14} color="#ef4444" />
            <Text style={styles.statText}>{recipe.calories} kcal</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  image: {
    width: "100%",
    height: 180,
  },
  favBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 8,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    gap: 16,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    color: "#6b7280",
    fontSize: 12,
    fontWeight: "500",
  },
});
