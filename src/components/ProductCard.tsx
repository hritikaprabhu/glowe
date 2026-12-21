import { Heart } from 'lucide-react';
import { Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (productId: string) => void;
  showTag?: boolean;
  showCategoryLine?: boolean;
}

export function ProductCard({
  product,
  onOpenProduct,
  showTag = false,
  showCategoryLine = false,
}: ProductCardProps) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group h-full bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-outline">
      <div className="flex flex-col gap-4">
        <div className="relative h-44 sm:h-48 w-full rounded bg-surface-container-low overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            className="w-full h-full block text-left cursor-pointer"
            aria-label={`View ${product.name}`}
          >
            <SafeImage
              src={product.image}
              alt={product.imageAlt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
            aria-pressed={saved}
            className={`absolute top-2 right-2 w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-150 cursor-pointer ${
              saved
                ? 'bg-primary border-primary text-on-primary'
                : 'bg-surface-container-lowest/90 border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary'
            }`}
          >
            <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.75} />
          </button>
        </div>

        <header className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {(showTag || showCategoryLine) && (
              <p className="font-body text-label-sm text-on-surface-variant mb-1">
                {showTag ? product.tag : product.category}
                {showTag && showCategoryLine ? ` · ${product.category}` : ''}
              </p>
            )}
            <h3 className="font-title text-title-md text-on-surface leading-snug">
              <button
                type="button"
                onClick={() => onOpenProduct(product.id)}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                {product.name}
              </button>
            </h3>
            <p className="font-body text-body-md text-on-surface-variant mt-1 line-clamp-2">
              {product.shortDesc}
            </p>
          </div>
          <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
            ${product.price}
          </span>
        </header>
      </div>

      <footer>
        <button
          type="button"
          onClick={() => addToBag(product.id, 1)}
          className="w-full inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-outline-variant px-6 py-2 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-primary hover:text-on-primary hover:border-primary cursor-pointer"
        >
          Add to Bag
        </button>
      </footer>
    </article>
  );
}
