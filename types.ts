// types/index.ts
export interface Recipe {
  id: string;
  name: string;
  description: string;
  prepTime: string;
  calories: number;
  difficulty?: string;  // optional
  cookTime?: string;    // optional
  tags?: string[];      // optional
  ingredients: string[];
  instructions: string[];
}
