import { ref, computed, onMounted } from "vue";
import { fetchPlans } from "../api/membership";

const CURRENCY_SYMBOLS = { PEN: "S/", USD: "$", EUR: "€" };

export function money(amount, currency) {
  const value = Number(amount);
  if (value === 0) return "Gratis";
  const symbol = CURRENCY_SYMBOLS[currency] ?? currency ?? "";
  return `${symbol} ${value.toLocaleString("es-PE", { minimumFractionDigits: 2 })}`.trim();
}

// PlanFeatureDto.description is the ready-to-show copy ("Hasta 500 productos").
// Fall back to a generated label from feature/featureType/value when a backend
// entry doesn't have one set. BOOLEAN features with a falsy value are omitted —
// they represent something the plan does *not* include.
function formatFeature(f) {
  if (f.description?.trim()) return f.description.trim();

  const value = (f.value ?? "").trim();
  switch (f.featureType) {
    case "BOOLEAN":
      return f.feature;
    case "LIMIT":
      return `Hasta ${value} ${f.feature}`.trim();
    case "NUMBER":
      return `${value} ${f.feature}`.trim();
    case "TEXT":
    default:
      return value ? `${f.feature}: ${value}` : f.feature;
  }
}

function isIncluded(f) {
  if (f.featureType !== "BOOLEAN") return true;
  return ["true", "1", "si", "sí"].includes((f.value ?? "").trim().toLowerCase());
}

// The YEARLY row for a plan often comes back with featuresDto: null — the
// feature list is only maintained on the MONTHLY row. Fall back to whichever
// sibling variant of the same plan actually has features.
function featuresFor(chosen, family) {
  if (chosen.featuresDto?.length) return chosen.featuresDto;
  if (family.monthly?.featuresDto?.length) return family.monthly.featuresDto;
  if (family.annual?.featuresDto?.length) return family.annual.featuresDto;
  return [];
}

// Groups PlanDto rows by name: the backend models each billing period (MONTHLY /
// YEARLY) as a separate row sharing the same plan name, rather than one row with
// two prices.
function groupByName(plans) {
  const families = new Map();

  for (const plan of plans) {
    if (plan.active === false) continue;
    if (!families.has(plan.name)) families.set(plan.name, []);
    families.get(plan.name).push(plan);
  }

  return [...families.entries()].map(([name, variants]) => ({
    name,
    monthly: variants.find((v) => v.billingPeriod === "MONTHLY") ?? null,
    annual: variants.find((v) => v.billingPeriod === "YEARLY") ?? null,
    fallback: variants[0],
  }));
}

export function usePlans() {
  const rawPlans = ref([]);
  const loading = ref(true);
  const error = ref(null);
  const billing = ref("monthly");

  async function load() {
    loading.value = true;
    error.value = null;
    try {
      rawPlans.value = await fetchPlans();
    } catch (e) {
      error.value = e.message ?? "No se pudo cargar los planes.";
    } finally {
      loading.value = false;
    }
  }

  onMounted(load);

  const families = computed(() => groupByName(rawPlans.value));

  const hasAnnualOption = computed(() => families.value.some((f) => f.annual));

  // Average discount of paying annually vs. monthly, across every plan that
  // offers both — shown on the "Anual" toggle itself, independent of which
  // option is currently selected.
  const annualDiscountPercent = computed(() => {
    const discounts = families.value
      .filter((f) => f.monthly && f.annual)
      .map((f) => 1 - Number(f.annual.price) / 12 / Number(f.monthly.price));

    if (!discounts.length) return null;
    const avg = discounts.reduce((sum, d) => sum + d, 0) / discounts.length;
    const rounded = Math.round(avg * 100);
    return rounded > 0 ? rounded : null;
  });

  // "Popular" plan is the median-priced tier — stable across the billing toggle
  // since the backend has no explicit "recommended plan" flag.
  const popularName = computed(() => {
    const list = families.value;
    if (list.length !== 3) return null;
    const byPrice = [...list].sort((a, b) => {
      const priceOf = (f) => Number((f.monthly ?? f.annual ?? f.fallback).price);
      return priceOf(a) - priceOf(b);
    });
    return byPrice[1].name;
  });

  const plans = computed(() =>
    families.value.map((family) => {
      const chosen =
        (billing.value === "monthly" ? family.monthly : family.annual) ?? family.fallback;
      const monthlyPrice = family.monthly ? Number(family.monthly.price) : null;
      const annualPrice = family.annual ? Number(family.annual.price) : null;

      const displayPrice =
        billing.value === "annual" && annualPrice !== null ? annualPrice / 12 : (monthlyPrice ?? Number(chosen.price));

      const savingsPercent =
        billing.value === "annual" && monthlyPrice && annualPrice
          ? Math.round((1 - annualPrice / 12 / monthlyPrice) * 100)
          : null;

      return {
        id: chosen.id,
        name: family.name,
        tagline: chosen.description,
        price: displayPrice,
        currency: chosen.currency,
        isFree: Number(monthlyPrice ?? chosen.price) === 0,
        billedAnnually: billing.value === "annual" && annualPrice !== null,
        annualTotal: annualPrice,
        savingsPercent: savingsPercent && savingsPercent > 0 ? savingsPercent : null,
        popular: family.name === popularName.value,
        features: featuresFor(chosen, family).filter(isIncluded).map((f) => ({
          id: f.planFeatureId,
          label: formatFeature(f),
        })),
      };
    })
  );

  return { plans, billing, hasAnnualOption, annualDiscountPercent, loading, error, reload: load };
}
