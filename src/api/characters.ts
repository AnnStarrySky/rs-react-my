import type { Character, CharacterListResponse } from '../types/character.ts';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharacterListResponse> {
  const params = new URLSearchParams();
  params.set('page', String(page));
  if (search) {
    params.set('name', search);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load characters: ${response.status}`);
  }
  return response.json() as Promise<CharacterListResponse>;
}

export async function getCharacter(id: string, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load character: ${response.status}`);
  }
  return response.json() as Promise<Character>;
}
