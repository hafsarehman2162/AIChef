import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { recipes } from "../../data/recipes";

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // ✅ Find recipe dynamically using ID
  const recipe = recipes.find((item) => item.id === id);

  // ✅ If recipe not found
  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Recipe not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: "#059669", marginTop: 10 }}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ✅ BACK BUTTON */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* ✅ TITLE */}
      <Text style={styles.title}>{recipe.name}</Text>

      {/* ✅ META INFO */}
      <View style={styles.metaRow}>
        <Text style={styles.meta}>Prep: {recipe.prepTime}</Text>
        <Text style={styles.meta}>Cook: {recipe.cookTime}</Text>
        <Text style={styles.meta}>{recipe.calories} kcal</Text>
      </View>

      {/* ✅ DIFFICULTY BADGE */}
      <Text style={styles.badge}>{recipe.difficulty}</Text>

      {/* ✅ DESCRIPTION */}
      <Text style={styles.description}>{recipe.description}</Text>

      {/* ✅ INGREDIENTS */}
      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index} style={styles.listItem}>
          • {item}
        </Text>
      ))}

      {/* ✅ INSTRUCTIONS */}
      <Text style={styles.sectionTitle}>Instructions</Text>
      {recipe.instructions.map((step, index) => (
        <Text key={index} style={styles.step}>
          {index + 1}. {step}
        </Text>
      ))}

      {/* ✅ TAGS */}
      <View style={styles.tagRow}>
        {recipe.tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },

  backBtn: {
    marginBottom: 12,
  },
  backText: {
    color: "#059669",
    fontSize: 16,
    fontWeight: "bold",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 10,
  },

  metaRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
  },
  meta: {
    fontSize: 13,
    color: "#6b7280",
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#ecfdf5",
    color: "#059669",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: "#374151",
    lineHeight: 22,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 10,
    color: "#111827",
  },

  listItem: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 6,
    lineHeight: 20,
  },

  step: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 10,
    lineHeight: 22,
  },

  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 20,
  },

  tag: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "600",
  },
});
