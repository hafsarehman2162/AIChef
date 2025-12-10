import AsyncStorage from "@react-native-async-storage/async-storage";
import { Recipe } from "@/types";

const FAV_KEY = "FAVORITE_RECIPES";

export const getFavorites = async (): Promise<Recipe[]> => {
  try {
    const json = await AsyncStorage.getItem(FAV_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.log("Error loading favorites:", error);
    return [];
  }
};

export const saveFavorites = async (favorites: Recipe[]) => {
  try {
    await AsyncStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.log("Error saving favorites:", error);
  }
};
