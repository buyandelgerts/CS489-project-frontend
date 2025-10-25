import type { Category } from "../Model/Category";

import type { MenuItem } from "../Model/MenuItem";

import {
  CoffeeCupIcon,
  BrewedCoffeeIcon,
  TeaIcon,
  PastryIcon,
  SandwichIcon,
} from "../Icons";

export const categories: Category[] = [
  { name: "Espresso Drinks", icon: <CoffeeCupIcon /> },
  { name: "Brewed Coffee", icon: <BrewedCoffeeIcon /> },
  { name: "Teas", icon: <TeaIcon /> },
  { name: "Pastries", icon: <PastryIcon /> },
  { name: "Sandwiches", icon: <SandwichIcon /> },
];

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Latte",
    price: 4.5,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/latte.jpeg", import.meta.url).href,
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 4.0,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/cappuccino.jpeg", import.meta.url).href,
  },
  {
    id: 3,
    name: "Americano",
    price: 3.5,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/americano.jpeg", import.meta.url).href,
  },
  {
    id: 4,
    name: "Mocha",
    price: 5.0,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/mocha.jpeg", import.meta.url).href,
  },
  {
    id: 5,
    name: "Flat White",
    price: 4.75,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/flat_white.jpeg", import.meta.url).href,
  },
  {
    id: 6,
    name: "Macchiato",
    price: 4.25,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/macchiato.jpeg", import.meta.url).href,
  },
  {
    id: 7,
    name: "Espresso",
    price: 2.5,
    category: "Espresso Drinks",
    imageUrl: new URL("../assets/espresso.jpeg", import.meta.url).href,
  },
  {
    id: 8,
    name: "Drip Coffee",
    price: 2.75,
    category: "Brewed Coffee",
    imageUrl: new URL("../assets/drip_coffee.jpeg", import.meta.url).href,
  },
  {
    id: 9,
    name: "Pour Over",
    price: 4.0,
    category: "Brewed Coffee",
    imageUrl: new URL("../assets/pour_over.jpeg", import.meta.url).href,
  },
  {
    id: 10,
    name: "Green Tea",
    price: 3.0,
    category: "Teas",
    imageUrl: new URL("../assets/green_tea.jpeg", import.meta.url).href,
  },
  {
    id: 11,
    name: "Black Tea",
    price: 3.0,
    category: "Teas",
    imageUrl: new URL("../assets/black_tea.jpeg", import.meta.url).href,
  },
  {
    id: 12,
    name: "Croissant",
    price: 3.75,
    category: "Pastries",
    imageUrl: new URL("../assets/croissant.jpeg", import.meta.url).href,
  },
  {
    id: 13,
    name: "Muffin",
    price: 3.5,
    category: "Pastries",
    imageUrl: new URL("../assets/muffin.jpeg", import.meta.url).href,
  },
  {
    id: 14,
    name: "Turkey Club",
    price: 8.5,
    category: "Sandwiches",
    imageUrl: new URL("../assets/turkey_club.jpeg", import.meta.url).href,
  },
];
