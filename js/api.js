const CLIENT_NAME = 'polina_zhukova-snart';
const GEOCODER_URL = 'https://api.entur.io/geocoder/v3/autocomplete';

async function request(url) {
  const response = await fetch(url, {
    headers: { 'ET-Client-Name': CLIENT_NAME },
  });

  if (!response.ok) {
    throw new Error(`Entur responded with status ${response.status}`);
  }

  return response.json();
}

export async function searchStops(query) {
  const params = new URLSearchParams({
    q: query,
    layers: 'stopPlace',
    limit: 5,
  });

  const data = await request(`${GEOCODER_URL}?${params}`);
  return data.features.map((feature) => {
    return {
      id: feature.properties.id,
      name: feature.properties.names.display,
    };
  });
}
