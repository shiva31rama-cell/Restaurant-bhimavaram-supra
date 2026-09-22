import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { MenuItemData } from "../data/menu";
import { MENU_DATA } from "../data/menu";

export type CartVariant = "regular" | "full" | "half";
export interface CartLine {
  item: MenuItemData;
  quantity: number;
  variant: CartVariant;
  unitPrice: number;
}
interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  total: number;
  addItem: (item: MenuItemData, variant?: CartVariant) => void;
  decreaseItem: (itemId: string, variant?: CartVariant) => void;
  removeItem: (itemId: string, variant?: CartVariant) => void;
  clearCart: () => void;
}
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "suprabhath-cart-v2";
const VALID_VARIANTS: CartVariant[] = ["regular", "full", "half"];
const priceFor = (item: MenuItemData, variant: CartVariant) =>
  variant === "full"
    ? item.fullPrice
    : variant === "half"
      ? item.halfPrice
      : item.price;
const keyFor = (id: string, variant: CartVariant) => `${id}:${variant}`;

const MENU_BY_ID = new Map(
  MENU_DATA.flatMap((category) => category.items).map((item) => [
    item.id,
    item,
  ]),
);

function restoreCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((line): CartLine[] => {
      if (!line || typeof line !== "object") return [];
      const candidate = line as Partial<CartLine>;
      const itemId =
        candidate.item && typeof candidate.item === "object"
          ? candidate.item.id
          : undefined;
      const variant = candidate.variant;
      const quantity = candidate.quantity;
      if (
        typeof itemId !== "string" ||
        !VALID_VARIANTS.includes(variant as CartVariant) ||
        typeof quantity !== "number" ||
        !Number.isSafeInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      )
        return [];

      const currentItem = MENU_BY_ID.get(itemId);
      if (!currentItem || !currentItem.isAvailable) return [];
      const unitPrice = priceFor(currentItem, variant as CartVariant);
      if (
        typeof unitPrice !== "number" ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      )
        return [];

      return [
        {
          item: currentItem,
          quantity,
          variant: variant as CartVariant,
          unitPrice,
        },
      ];
    });
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [lines, setLines] = useState<CartLine[]>(restoreCart);

  useEffect(() => {
    try {
      if (lines.length === 0) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Cart remains usable in memory if browser storage is unavailable/full.
    }
  }, [lines]);

  const addItem = useCallback(
    (item: MenuItemData, variant: CartVariant = "regular") => {
      const unitPrice = priceFor(item, variant);
      if (
        !item.isAvailable ||
        typeof unitPrice !== "number" ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      )
        return;
      setLines((current) => {
        const found = current.find(
          (line) =>
            keyFor(line.item.id, line.variant) === keyFor(item.id, variant),
        );
        if (found)
          return current.map((line) =>
            keyFor(line.item.id, line.variant) === keyFor(item.id, variant)
              ? {
                  ...line,
                  item,
                  unitPrice,
                  quantity: Math.min(99, line.quantity + 1),
                }
              : line,
          );
        return [...current, { item, quantity: 1, variant, unitPrice }];
      });
    },
    [],
  );

  const decreaseItem = useCallback(
    (itemId: string, variant: CartVariant = "regular") =>
      setLines((current) =>
        current.flatMap((line) =>
          keyFor(line.item.id, line.variant) !== keyFor(itemId, variant)
            ? [line]
            : line.quantity > 1
              ? [{ ...line, quantity: line.quantity - 1 }]
              : [],
        ),
      ),
    [],
  );
  const removeItem = useCallback(
    (itemId: string, variant: CartVariant = "regular") =>
      setLines((current) =>
        current.filter(
          (line) =>
            keyFor(line.item.id, line.variant) !== keyFor(itemId, variant),
        ),
      ),
    [],
  );
  const clearCart = useCallback(() => setLines([]), []);
  const value = useMemo(
    () => ({
      lines,
      itemCount: lines.reduce((s, l) => s + l.quantity, 0),
      total: lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0),
      addItem,
      decreaseItem,
      removeItem,
      clearCart,
    }),
    [lines, addItem, decreaseItem, removeItem, clearCart],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
