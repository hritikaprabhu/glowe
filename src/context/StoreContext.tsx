import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ALL_CATALOG_PRODUCTS,
  GlowProfile,
  Product,
  RoutineGoal,
  RoutineSize,
  SkinType,
  getProductById,
} from '../data/catalog';

export interface BagItem {
  productId: string;
  quantity: number;
}

export interface QuizSavedResult {
  profile: GlowProfile;
  score: number;
  completedAt: string;
}

export interface CompletedOrder {
  orderNumber: string;
  items: Array<{ product: Product; quantity: number }>;
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  address: string;
  placedAt: string;
}

export interface RoutinePreset {
  skinType: SkinType;
  goal: RoutineGoal;
  size: RoutineSize;
}

interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  bagItemsDetailed: Array<{ product: Product; quantity: number }>;
  subtotal: number;
  shipping: number;
  total: number;
  wishlist: string[];
  quizResult: QuizSavedResult | null;
  routinePreset: RoutinePreset;
  lastOrder: CompletedOrder | null;
  toastMessage: string | null;
  addToBag: (productId: string, quantity?: number) => void;
  addMultipleToBag: (productIds: string[], label?: string) => void;
  updateBagQty: (productId: string, delta: number) => void;
  removeFromBag: (productId: string) => void;
  clearBag: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  saveQuizResult: (profile: GlowProfile, score: number) => void;
  setRoutinePreset: (preset: Partial<RoutinePreset>) => void;
  placeOrder: (customerName: string, address: string) => CompletedOrder;
  clearLastOrder: () => void;
  showToast: (msg: string) => void;
  loadSampleBag: () => void;
}

const STORAGE_KEY_BAG = 'glowe_bag_v1';
const STORAGE_KEY_WISHLIST = 'glowe_wishlist_v1';
const STORAGE_KEY_QUIZ = 'glowe_quiz_v1';

const DEFAULT_BAG: BagItem[] = [
  { productId: 'gentle-cleanser', quantity: 1 },
  { productId: 'glass-skin-serum', quantity: 1 },
  { productId: 'dew-drop-moisturizer', quantity: 1 },
];

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>(() => safeReadStorage<BagItem[]>(STORAGE_KEY_BAG, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEY_WISHLIST, [])
  );
  const [quizResult, setQuizResult] = useState<QuizSavedResult | null>(() =>
    safeReadStorage<QuizSavedResult | null>(STORAGE_KEY_QUIZ, null)
  );
  const [routinePreset, setRoutinePresetState] = useState<RoutinePreset>({
    skinType: 'Dry',
    goal: 'Hydration',
    size: 'Simple',
  });
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BAG, JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (quizResult) {
        window.localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(quizResult));
      }
    } catch {
      // ignore storage errors
    }
  }, [quizResult]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToBag = useCallback(
    (productId: string, quantity = 1) => {
      const product = getProductById(productId);
      setBag((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { productId, quantity }];
      });
      setLastOrder(null);
      showToast(`Added ${product.shortName} to your bag`);
    },
    [showToast]
  );

  const addMultipleToBag = useCallback(
    (productIds: string[], label = 'Routine added to your bag') => {
      setBag((prev) => {
        const next = [...prev];
        productIds.forEach((pid) => {
          const idx = next.findIndex((i) => i.productId === pid);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({ productId: pid, quantity: 1 });
          }
        });
        return next;
      });
      setLastOrder(null);
      showToast(label);
    },
    [showToast]
  );

  const updateBagQty = useCallback((productId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((productId: string) => {
    setBag((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const loadSampleBag = useCallback(() => {
    setBag(DEFAULT_BAG);
    setLastOrder(null);
    showToast('Loaded the 3-step essentials bag');
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(
          exists
            ? `Removed ${product.shortName} from saved items`
            : `Saved ${product.shortName} to your wishlist`
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const saveQuizResult = useCallback(
    (profile: GlowProfile, score: number) => {
      setQuizResult({
        profile,
        score,
        completedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      });
      setRoutinePresetState((prev) => ({
        ...prev,
        skinType: profile.recommendedSkinType,
        goal: profile.recommendedGoal,
      }));
    },
    []
  );

  const setRoutinePreset = useCallback((preset: Partial<RoutinePreset>) => {
    setRoutinePresetState((prev) => ({ ...prev, ...preset }));
  }, []);

  const bagItemsDetailed = useMemo(
    () =>
      bag
        .map((item) => {
          const found = ALL_CATALOG_PRODUCTS.find((p) => p.id === item.productId);
          return found ? { product: found, quantity: item.quantity } : null;
        })
        .filter((x): x is { product: Product; quantity: number } => x !== null),
    [bag]
  );

  const bagCount = useMemo(
    () => bagItemsDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [bagItemsDetailed]
  );

  const subtotal = useMemo(
    () => bagItemsDetailed.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [bagItemsDetailed]
  );

  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 6;
  const total = subtotal + shipping;

  const placeOrder = useCallback(
    (customerName: string, address: string): CompletedOrder => {
      const orderNum = `GL-${Math.floor(1000 + Math.random() * 9000)}`;
      const completed: CompletedOrder = {
        orderNumber: orderNum,
        items: bagItemsDetailed,
        subtotal,
        shipping,
        total,
        customerName,
        address,
        placedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
      };
      setLastOrder(completed);
      setBag([]);
      showToast(`Order ${orderNum} confirmed`);
      return completed;
    },
    [bagItemsDetailed, subtotal, shipping, total, showToast]
  );

  const clearLastOrder = useCallback(() => setLastOrder(null), []);

  const value = useMemo(
    () => ({
      bag,
      bagCount,
      bagItemsDetailed,
      subtotal,
      shipping,
      total,
      wishlist,
      quizResult,
      routinePreset,
      lastOrder,
      toastMessage,
      addToBag,
      addMultipleToBag,
      updateBagQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      saveQuizResult,
      setRoutinePreset,
      placeOrder,
      clearLastOrder,
      showToast,
      loadSampleBag,
    }),
    [
      bag,
      bagCount,
      bagItemsDetailed,
      subtotal,
      shipping,
      total,
      wishlist,
      quizResult,
      routinePreset,
      lastOrder,
      toastMessage,
      addToBag,
      addMultipleToBag,
      updateBagQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      saveQuizResult,
      setRoutinePreset,
      placeOrder,
      clearLastOrder,
      showToast,
      loadSampleBag,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
