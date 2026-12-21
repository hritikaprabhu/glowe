import { PageRoute, ProductCategory } from '../data/catalog';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: { category?: 'All' | ProductCategory }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant mt-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-outline-variant">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-headline text-headline-md text-on-surface text-left w-fit cursor-pointer"
            >
              Glowé
            </button>
            <p className="font-body text-body-md text-on-surface-variant">
              Glow At Every Stage.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">Shop</h3>
            <ul className="flex flex-col gap-1 font-body text-body-md text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'All' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Cleansers' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Cleansers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Moisturizers' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Moisturizers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Serums' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Serums
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Sunscreen' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Sunscreen
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Skincare Sets' })}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Skincare Sets
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">Explore</h3>
            <ul className="flex flex-col gap-1 font-body text-body-md text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Skin Age Quiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('routine-builder')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Build Your Routine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ingredients')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Ingredients
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('young-skin')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Young Skin
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('timeless')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Glowé Timeless
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">About</h3>
            <ul className="flex flex-col gap-1 font-body text-body-md text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">Follow</h3>
            <ul className="flex flex-col gap-1 font-body text-body-md text-on-surface-variant">
              <li>
                <a href="#top" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="hover:text-on-surface transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#top" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="hover:text-on-surface transition-colors">
                  Pinterest
                </a>
              </li>
              <li>
                <a href="#top" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="hover:text-on-surface transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-label-md text-on-surface-variant">
          <span>© 2026 Glowé Skincare. All rights reserved.</span>
          <span>Your Skin. Your Glow. Every Day.</span>
        </div>
      </div>
    </footer>
  );
}
