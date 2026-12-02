import type { Rocket, RocketListResponse } from '../types/rocket';

const BASE_URL = 'https://lldev.thespacedevs.com/2.2.0/config/launcher/';

export async function fetchRockets(): Promise<Rocket[]> {
  const response = await fetch(
    `${BASE_URL}?manufacturer__name=SpaceX&mode=detailed&limit=20`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch rockets: ${response.status} ${response.statusText}`);
  }

  const data: RocketListResponse = await response.json();
  return data.results;
}

export async function fetchRocketById(id: string): Promise<Rocket> {
  const response = await fetch(`${BASE_URL}${encodeURIComponent(id)}/`);

  if (!response.ok) {
    throw new Error(`Failed to fetch rocket with id ${id}: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
