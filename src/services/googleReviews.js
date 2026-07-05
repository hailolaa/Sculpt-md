let googleMapsPromise;

function loadGoogleMaps(apiKey) {
  if (window.google?.maps?.places) {
    return Promise.resolve(window.google);
  }

  if (!googleMapsPromise) {
    googleMapsPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.google);
      script.onerror = () => reject(new Error("Google Maps script failed to load"));
      document.head.appendChild(script);
    });
  }

  return googleMapsPromise;
}

function normaliseReview(review) {
  return {
    name: review.author_name,
    text: review.text,
    rating: review.rating,
    time: review.relative_time_description,
    authorUrl: review.author_url,
    photoUrl: review.profile_photo_url
  };
}

function getPlaceDetails(service, request) {
  return new Promise((resolve, reject) => {
    service.getDetails(request, (place, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK && place?.reviews) {
        resolve(place);
        return;
      }

      reject(new Error(`Google place details failed: ${status}`));
    });
  });
}

function findPlaceId(service, query) {
  return new Promise((resolve, reject) => {
    service.findPlaceFromQuery({ query, fields: ["place_id"] }, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK && results?.[0]?.place_id) {
        resolve(results[0].place_id);
        return;
      }

      reject(new Error(`Google place lookup failed: ${status}`));
    });
  });
}

export async function fetchGoogleReviews({ apiKey, placeId, query }) {
  if (!apiKey) return [];

  await loadGoogleMaps(apiKey);

  const service = new window.google.maps.places.PlacesService(document.createElement("div"));
  const resolvedPlaceId = placeId || (await findPlaceId(service, query));
  const place = await getPlaceDetails(service, {
    placeId: resolvedPlaceId,
    fields: ["reviews", "rating", "user_ratings_total", "url"]
  });

  return place.reviews.map(normaliseReview);
}
