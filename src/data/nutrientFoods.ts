import { MicronutrientKey } from '../types/nutrition';

export const NUTRIENT_FOODS: Record<MicronutrientKey, string[]> = {
  vitamin_a:   ['Sweet potato', 'Carrots', 'Spinach', 'Kale'],
  vitamin_c:   ['Bell peppers', 'Oranges', 'Strawberries', 'Broccoli'],
  vitamin_d:   ['Salmon', 'Fortified milk', 'Egg yolks', 'Tuna'],
  vitamin_b12: ['Beef', 'Salmon', 'Eggs', 'Dairy products'],
  iron:        ['Lean red meat', 'Lentils', 'Spinach', 'Tofu'],
  calcium:     ['Greek yogurt', 'Milk', 'Cheese', 'Almonds'],
  zinc:        ['Oysters', 'Beef', 'Pumpkin seeds', 'Chickpeas'],
  magnesium:   ['Pumpkin seeds', 'Dark chocolate', 'Avocado', 'Bananas'],
  potassium:   ['Banana', 'Sweet potato', 'Avocado', 'Salmon'],
};
