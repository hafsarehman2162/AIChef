import React, { useState } from 'react';
import { Modal, View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ArrowLeft, CheckCircle, Heart, Circle } from 'lucide-react-native';
import { Recipe } from '@/types';

interface Props {
  visible: boolean;
  recipe: Recipe | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
}

export const RecipeDetailModal: React.FC<Props> = ({ visible, recipe, onClose, isFavorite, onToggleFavorite }) => {
  const [checked, setChecked] = useState<Set<number>>(new Set());
  if (!recipe) return null;

  const toggleIng = (i: number) => {
    const next = new Set(checked);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setChecked(next);
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <Image source={{ uri: `https://picsum.photos/seed/${recipe.id}/800/600` }} style={{ width: "100%", height: 250 }} />
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <ArrowLeft color="white" size={24} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.modalFavBtn} onPress={() => onToggleFavorite(recipe)}>
          <Heart fill={isFavorite ? "white" : "transparent"} color="white" size={24} />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 50 }}>
          <Text style={styles.title}>{recipe.name}</Text>

          <Text style={styles.head}>Ingredients</Text>
          {recipe.ingredients.map((ing, i) => (
            <TouchableOpacity key={i} style={styles.row} onPress={() => toggleIng(i)}>
              {checked.has(i) ? <CheckCircle size={20} color="#10b981" /> : <Circle size={20} color="#d1d5db" />}
              <Text style={[styles.text, checked.has(i) && styles.strike]}>{ing}</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.head}>Instructions</Text>
          {recipe.instructions.map((step, i) => (
            <View key={i} style={styles.step}>
              <View style={styles.num}><Text style={styles.numText}>{i+1}</Text></View>
              <Text style={styles.text}>{step}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  closeBtn: { position: "absolute", top: 20, left: 20, backgroundColor: "#00000080", borderRadius: 20, padding: 8 },
  modalFavBtn: { position: "absolute", top: 20, right: 20, backgroundColor: "#00000080", borderRadius: 20, padding: 8 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 16 },
  head: { fontSize: 20, fontWeight: "bold", marginBottom: 16, marginTop: 8 },
  row: { flexDirection: "row", gap: 12, marginBottom: 12, alignItems: "center" },
  text: { fontSize: 16, color: "#4b5563", flex: 1 },
  strike: { textDecorationLine: "line-through", color: "#9ca3af" },
  step: { flexDirection: "row", gap: 16, marginBottom: 20 },
  num: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#ecfdf5", alignItems: "center", justifyContent: "center" },
  numText: { color: "#059669", fontWeight: "bold" },
});
