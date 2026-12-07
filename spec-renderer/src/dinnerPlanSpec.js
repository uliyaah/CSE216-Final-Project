import { mapSpec } from "./sampleSpec.js";

export function createDinnerPlanSpec(locations) {
  const restaurants = Object.fromEntries(locations.map((location, index) => {
    const id = `api-restaurant-${index + 1}`;
    return [id, {
      id,
      name: location.name || `Restaurant ${index + 1}`,
      address: { lat: location.lat, lng: location.lng },
    }];
  }));
  const restaurantIds = Object.keys(restaurants);

  return {
    ...mapSpec,
    data: {
      ...mapSpec.data,
      DINNER_PLAN: {
        ...mapSpec.data.DINNER_PLAN,
        preferredRestaurant: restaurantIds[0] ?? null,
        restaurants: restaurantIds,
      },
      RESTAURANT: restaurants,
    },
  };
}
