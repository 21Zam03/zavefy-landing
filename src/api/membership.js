//const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://10.74.51.227:8080";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "https://api.zavefy.com";

// GET /api/membership -> List<PlanDto> (MembershipController, backend Spring Boot)
export async function fetchPlans() {
  const res = await fetch(`${API_BASE_URL}/api/membership`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`No se pudo cargar los planes (HTTP ${res.status})`);
  }

  return res.json();
}
