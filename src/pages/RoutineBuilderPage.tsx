import {
  PageRoute,
  RoutineGoal,
  RoutineSize,
  SkinType,
  buildRoutinePlan,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

interface RoutineBuilderPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

const SKIN_TYPES: SkinType[] = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive', 'Mature'];
const GOALS: RoutineGoal[] = ['Hydration', 'Glow & Radiance', 'Barrier Comfort'];
const SIZES: RoutineSize[] = ['Simple', 'Balanced'];

export function RoutineBuilderPage({ onNavigate }: RoutineBuilderPageProps) {
  const { routinePreset, setRoutinePreset, addMultipleToBag } = useStore();
  const { skinType, goal, size } = routinePreset;

  const plan = buildRoutinePlan(skinType, goal, size);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8 border-b border-outline-variant">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <p className="font-body text-label-md text-primary">Personalized Regimen</p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Build Your Routine
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Select your skin type, focus area, and routine size to generate a clear morning and evening flow.
          </p>
        </div>
      </section>

      {/* Builder Workspace */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-md text-on-surface">
                1. Skin Type
              </span>
              <div className="flex flex-wrap gap-2">
                {SKIN_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRoutinePreset({ skinType: type })}
                    className={`rounded-full border px-4 py-1 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                      skinType === type
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-body text-label-md text-on-surface">
                2. Primary Goal
              </span>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setRoutinePreset({ goal: g })}
                    className={`rounded-full border px-4 py-1 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                      goal === g
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-body text-label-md text-on-surface">
                3. Routine Size
              </span>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRoutinePreset({ size: s })}
                    className={`rounded-full border px-4 py-1 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                      size === s
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                    }`}
                  >
                    {s === 'Simple' ? 'Simple (3 steps)' : 'Balanced (4 steps)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
              <div className="flex items-baseline justify-between font-title text-title-md text-on-surface">
                <span>Routine Total</span>
                <span className="tabular-nums">${plan.regularTotal}</span>
              </div>
              <p className="font-body text-label-sm text-on-surface-variant">
                Includes {plan.steps.length} full-size formulas matched to {skinType.toLowerCase()} skin.
              </p>
              <button
                type="button"
                onClick={() =>
                  addMultipleToBag(
                    plan.steps.map((s) => s.product.id),
                    `Added ${size} ${goal} routine to your bag`
                  )
                }
                className="w-full rounded-full bg-primary text-on-primary py-4 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container transition-colors cursor-pointer"
              >
                Add Full Routine to Bag
              </button>
            </div>
          </div>

          {/* Routine Output */}
          <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-lg p-8 flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-variant pb-4">
              <div>
                <span className="font-body text-label-md text-primary block">
                  Your Custom Plan
                </span>
                <h2 className="font-headline text-headline-md text-on-surface text-balance">
                  {size} {goal} Routine for {skinType} Skin
                </h2>
              </div>
              <span className="font-body text-label-md text-on-surface-variant tabular-nums shrink-0">
                {plan.steps.length} Steps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {plan.steps.map((step) => (
                <button
                  key={step.product.id}
                  type="button"
                  onClick={() => onNavigate('product', { productId: step.product.id })}
                  className="bg-surface-container-low hover:bg-secondary-container border border-outline-variant rounded-md p-4 flex items-center gap-4 text-left transition-colors cursor-pointer"
                >
                  <SafeImage
                    src={step.product.image}
                    alt={step.product.imageAlt}
                    className="w-16 h-16 rounded object-cover shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-body text-label-sm text-primary">
                      {step.label}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface truncate">
                      {step.product.name}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {step.note}
                    </p>
                    <span className="font-body text-label-md text-on-surface tabular-nums">
                      ${step.product.price}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
