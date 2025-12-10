import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Search, Sparkles } from "lucide-react-native";

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  handleSearch: (query: string) => void;
}

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  handleSearch,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search recipes, ingredients..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={() => handleSearch(searchQuery)}
        placeholderTextColor="#9CA3AF"
      />

      <View style={styles.iconLeft}>
        <Search size={20} color="#9CA3AF" />
      </View>

      {searchQuery.length > 0 && (
        <TouchableOpacity
          style={styles.sparklesButton}
          onPress={() => handleSearch(searchQuery)}
          activeOpacity={0.7}
        >
          <Sparkles size={16} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    marginBottom: 24,
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingLeft: 48,
    paddingRight: 48,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    fontSize: 16,
  },
  iconLeft: {
    position: "absolute",
    left: 16,
    top: 14,
  },
  sparklesButton: {
    position: "absolute",
    right: 6,
    top: 6,
    height: 36,
    width: 36,
    backgroundColor: "#10B981",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
