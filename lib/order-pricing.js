import { BAKERY_CATALOG } from "./bakery";
import { FAST_FOOD_CATALOG } from "./fastfood";
import { FANCY_PACKING_RATES, SWEETS_CATALOG } from "./sweets";

const barfiCatalog = [
  {
    id: "barfi-flagship",
    name: "Eminabadi Special Khoya Barfi",
    basePrice: 1400,
  },
  {
    id: "barfi-pista-malai",
    name: "Pista Malai Khoya Barfi",
    basePrice: 1600,
  },
  {
    id: "barfi-shadi-box",
    name: "Royal Shadi Barfi Box",
    basePrice: 1800,
  },
];

const cakeFlavors = {
  chocolate: { name: "Belgian Royal Chocolate Fudge", price: 850 },
  "red-velvet": { name: "Red Velvet with Cream Cheese", price: 900 },
  "vanilla-berry": { name: "Vanilla Berry Bliss & Fresh Cream", price: 800 },
  biscoff: { name: "Lotus Biscoff Caramel Crunch", price: 950 },
};

const cakeFinishFees = { classic: 0, fondant: 400, tiered: 800 };
const comboMains = ["food-201", "food-202", "food-204", "food-205", "food-207"];
const comboSides = { "Regular Salted Fries": 120, "Cheesy Loaded Fries": 270, "4 Pcs Crispy Wings": 300 };
const comboDrinks = {
  "Pepsi Can 345ml": 100,
  "7Up Can 345ml": 100,
  "Mirinda Can 345ml": 100,
  "Mint Margarita Lemonade": 180,
};

const staticCatalog = [
  ...SWEETS_CATALOG,
  ...barfiCatalog,
  ...BAKERY_CATALOG,
  ...FAST_FOOD_CATALOG,
];

function lineTotal(item) {
  const quantity = Number(item.qty);
  const price = Number(item.basePrice);
  const weighted = Boolean(item.isSweet || item.isMixBox);
  const weight = weighted ? Number(item.kg) : 1;
  const packingExtra = weighted ? Number(item.packingExtra || 0) : 0;

  if (
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isFinite(quantity) ||
    quantity < 1 ||
    quantity > 1000 ||
    (weighted && (!Number.isFinite(weight) || weight < 1 || weight > 100)) ||
    !Number.isFinite(packingExtra) ||
    packingExtra < 0
  ) {
    return null;
  }

  return (weighted ? price * weight + packingExtra : price) * quantity;
}

function finalize(item) {
  const total = lineTotal(item);
  return total == null ? null : { ...item, lineTotal: total };
}

function priceCustomCake(item) {
  const flavor = cakeFlavors[item.cakeFlavorId];
  const finishFee = cakeFinishFees[item.cakeFinishId];
  const weight = Number(item.cakeWeight);
  const validWeights = new Set([2, 3, 5, 8]);
  if (!flavor || finishFee == null || !validWeights.has(weight)) return null;

  const pipingMessage =
    typeof item.pipingMessage === "string" ? item.pipingMessage.trim().slice(0, 80) : "";
  const total = flavor.price * weight + finishFee;
  return finalize({
    id: item.id,
    name: `Custom Cake: ${flavor.name} (${weight} Pounds, ${item.cakeFinishId})`,
    tagline: pipingMessage ? `Piping message: ${pipingMessage}` : "Custom celebration cake",
    basePrice: total,
    qty: 1,
    unit: "cake",
    image: item.image,
    isSweet: false,
    isMixBox: false,
  });
}

function priceCustomCombo(item) {
  const main = FAST_FOOD_CATALOG.find(
    (product) => product.id === item.comboMainId && comboMains.includes(product.id),
  );
  const sidePrice = comboSides[item.comboSideName];
  const drinkPrice = comboDrinks[item.comboDrinkName];
  if (!main || sidePrice == null || drinkPrice == null) return null;

  const total = main.basePrice + sidePrice + drinkPrice;
  const notes =
    typeof item.comboNotes === "string" ? item.comboNotes.trim().slice(0, 160) : "";
  return finalize({
    id: item.id,
    name: `Combo: ${main.name} + ${item.comboSideName} + ${item.comboDrinkName}`,
    tagline: notes ? `Kitchen notes: ${notes}` : "Custom fast-food combo",
    basePrice: total,
    qty: 1,
    unit: "combo",
    image: main.image,
    isSweet: false,
    isMixBox: false,
  });
}

function priceMixBox(item) {
  const weight = Number(item.kg);
  const validWeights = new Set([1, 2, 5]);
  const knownSweetNames = new Set(
    [...SWEETS_CATALOG, ...barfiCatalog].map((sweet) => sweet.name),
  );
  const selectedSweets = Array.isArray(item.sweets) ? item.sweets : [];
  if (
    !validWeights.has(weight) ||
    selectedSweets.length < 1 ||
    selectedSweets.length > 4 ||
    selectedSweets.some((name) => !knownSweetNames.has(name))
  ) {
    return null;
  }

  const packing = ["Normal", "Fancy", "Tin"].includes(item.packing)
    ? item.packing
    : "Normal";
  const packingExtra =
    packing === "Fancy" ? FANCY_PACKING_RATES[weight] || 350 : 0;
  return finalize({
    id: item.id,
    name: "Custom Mix Mithai Box",
    basePrice: 1400,
    kg: weight,
    qty: Number(item.qty) || 1,
    unit: "box",
    isSweet: true,
    isMixBox: true,
    packing,
    packingExtra,
    sweets: selectedSweets,
    message: typeof item.message === "string" ? item.message.trim().slice(0, 120) : "",
    image: SWEETS_CATALOG[0].image,
  });
}

export function priceOrderItem(item, databaseProductsById) {
  if (!item || typeof item.name !== "string") return null;
  if (item.isCustomCake) return priceCustomCake(item);
  if (item.isCustomCombo) return priceCustomCombo(item);
  if (item.isMixBox) return priceMixBox(item);

  if (item.productId != null) {
    const product = databaseProductsById.get(Number(item.productId));
    if (!product || !product.isAvailable) return null;

    const comboExtra = item.comboSelected
      ? product.comboPrice ?? 200
      : 0;
    return finalize({
      ...item,
      name: item.comboSelected
        ? `${product.name} (${product.comboLabel || "Combo"})`
        : product.name,
      basePrice: product.basePrice + comboExtra,
      unit: product.unit,
      image: product.image,
    });
  }

  const product = staticCatalog.find((entry) => entry.id === item.id);
  if (!product) return null;

  if (product.category === "sweets" || product.category === "barfi") {
    const packing = ["Normal", "Fancy", "Tin"].includes(item.packing)
      ? item.packing
      : "Normal";
    const weight = Number(item.kg);
    const packingExtra =
      packing === "Fancy" ? FANCY_PACKING_RATES[weight] || 350 : 0;
    return finalize({
      ...item,
      name: product.name,
      basePrice: product.basePrice,
      qty: Number(item.qty) || 1,
      kg: weight,
      unit: "kg",
      isSweet: true,
      isMixBox: false,
      packing,
      packingExtra,
      image: product.image,
    });
  }

  const comboExtra = item.comboSelected ? product.comboPrice || 0 : 0;
  return finalize({
    ...item,
    name: product.name,
    basePrice: product.basePrice + comboExtra,
    qty: Number(item.qty) || 1,
    unit: product.unitLabel || product.unit || "item",
    isSweet: false,
    isMixBox: false,
    image: product.image,
  });
}