import { useCallback, useEffect, useState } from 'react';
import { PageRoute, ProductCategory } from './data/catalog';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { YoungSkinPage } from './pages/YoungSkinPage';
import { TimelessPage } from './pages/TimelessPage';
import { IngredientsPage } from './pages/IngredientsPage';
import { SkinAgeQuizPage } from './pages/SkinAgeQuizPage';
import { RoutineBuilderPage } from './pages/RoutineBuilderPage';
import { BagCheckoutPage } from './pages/BagCheckoutPage';
import { AboutContactPage } from './pages/AboutContactPage';

interface NavState {
  route: PageRoute;
  productId: string;
  shopCategory: 'All' | ProductCategory;
}

const DEFAULT_NAV: NavState = {
  route: 'home',
  productId: 'dew-drop-moisturizer',
  shopCategory: 'All',
};

function parseHash(hash: string): NavState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home' || cleaned === 'top') return DEFAULT_NAV;

  if (cleaned.startsWith('product/')) {
    const pid = cleaned.replace('product/', '');
    return { route: 'product', productId: pid || 'dew-drop-moisturizer', shopCategory: 'All' };
  }

  const validRoutes: PageRoute[] = [
    'home',
    'shop',
    'product',
    'young-skin',
    'timeless',
    'ingredients',
    'quiz',
    'routine-builder',
    'bag',
    'about',
  ];

  if (validRoutes.includes(cleaned as PageRoute)) {
    return {
      route: cleaned as PageRoute,
      productId: 'dew-drop-moisturizer',
      shopCategory: 'All',
    };
  }

  return DEFAULT_NAV;
}

function GloweStorefront() {
  const [nav, setNav] = useState<NavState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setNav(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (
      route: PageRoute,
      options?: { productId?: string; category?: 'All' | ProductCategory }
    ) => {
      const next: NavState = {
        route,
        productId: options?.productId ?? nav.productId,
        shopCategory: options?.category ?? (route === 'shop' ? 'All' : nav.shopCategory),
      };
      setNav(next);
      const nextHash =
        route === 'product'
          ? `#/product/${next.productId}`
          : route === 'home'
          ? '#/home'
          : `#/${route}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [nav.productId, nav.shopCategory]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header currentRoute={nav.route} onNavigate={navigate} />

      <main className="flex-1">
        {nav.route === 'home' && <HomePage onNavigate={navigate} />}
        {nav.route === 'shop' && (
          <ShopPage
            key={nav.shopCategory}
            initialCategory={nav.shopCategory}
            onNavigate={navigate}
          />
        )}
        {nav.route === 'product' && (
          <ProductDetailPage productId={nav.productId} onNavigate={navigate} />
        )}
        {nav.route === 'young-skin' && <YoungSkinPage onNavigate={navigate} />}
        {nav.route === 'timeless' && <TimelessPage onNavigate={navigate} />}
        {nav.route === 'ingredients' && <IngredientsPage onNavigate={navigate} />}
        {nav.route === 'quiz' && <SkinAgeQuizPage onNavigate={navigate} />}
        {nav.route === 'routine-builder' && <RoutineBuilderPage onNavigate={navigate} />}
        {nav.route === 'bag' && <BagCheckoutPage onNavigate={navigate} />}
        {nav.route === 'about' && <AboutContactPage />}
      </main>

      <Footer onNavigate={navigate} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <GloweStorefront />
    </StoreProvider>
  );
}
