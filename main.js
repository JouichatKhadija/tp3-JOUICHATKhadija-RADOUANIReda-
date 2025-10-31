import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

// Étape 2 : Afficher tous les produits
console.log("=== Étape 2 : Tous les produits ===");
PRODUCTS.forEach((p) => console.log(p));

// Étape 3 : Afficher uniquement les noms
console.log("\n=== Étape 3 : Noms des produits ===");
PRODUCTS.forEach((p) => console.log(p.name));

// Étape 4 : Produits expirés
console.log("\n=== Étape 4 : Produits expirés ===");
const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log("Produits expirés :", expired);

// Étape 5 : Valeur totale du stock
console.log("\n=== Étape 5 : Valeur totale du stock ===");
const total = PRODUCTS.reduce(
  (somme, p) => somme + p.price * p.quantity,
  0
);
console.log("Valeur totale du stock :", total, "MAD");

// Étape 6 : Filtrer et trier
console.log("\n=== Étape 6 : Produits en promo ===");
const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map(p => p.name));

console.log("\n=== Étape 6 : Tri par prix croissant ===");
const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map(p => p.name));

// Étape 7 : Ajouter un nouveau produit
console.log("\n=== Étape 7 : Ajout d'un produit ===");
const delay = (ms) => new Promise(res => setTimeout(res, ms));

const addProduct = async (list, newP) => {
  await delay(300);
  const id = Math.max(...list.map(p => p.id)) + 1;
  return [...list, { id, ...newP }];
};

const runAddProduct = async () => {
  const newList = await addProduct(PRODUCTS, {
    name: "Savon",
    category: "Hygiène",
    price: 5,
    quantity: 10,
    expiryDate: "2026-01-01",
    tags: ["hygiene"]
  });
  console.log("Après ajout :", newList.length, "produits");
  console.log("Dernier produit ajouté :", newList[newList.length - 1]);
};

runAddProduct();