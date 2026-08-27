const BASE = "https://www.themealdb.com/api/json/v1/1";

export function searchUrl(term) {
  return `${BASE}/search.php?s=${encodeURIComponent(term)}`;
}

export function filterUrl(category) {
  return `${BASE}/filter.php?c=${encodeURIComponent(category)}`;
}

export function lookupUrl(id) {
  return `${BASE}/lookup.php?i=${encodeURIComponent(id)}`;
}

export function toMeal(m) {
  return {
    id: m.idMeal,
    name: m.strMeal,
    area: m.strArea,
    thumb: m.strMealThumb,
  };
}
