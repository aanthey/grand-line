const BASE_URL = 'https://www.onepieceapi.com/api'
const STRAW_HAT_PIRATES_ID = '9dc22cad-1def-4d49-a9e7-2bbc5548a157'

export function getCharactersUrl() {
  const params = new URLSearchParams({
    affiliation: STRAW_HAT_PIRATES_ID,
    limit: '20',
  })
  return `${BASE_URL}/characters?${params}`
}

export function toPoster(character) {
  const activeBounty = character.bounties?.find((bounty) => bounty.is_active)

  return {
    id: character.id,
    name: character.name?.en ?? character.name?.romaji ?? 'Unknown pirate',
    bounty: activeBounty?.amount ?? null,
    image: character.image_url,
  }
}
