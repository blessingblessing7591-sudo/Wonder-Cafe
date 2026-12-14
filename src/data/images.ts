/** Unsplash photographs. Replace any `image` field with the café's own photography. */
export function photo(id: string, width = 1000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;
}

export const scenes = {
  hero: photo("photo-1554118811-1e0d58224f24", 1800),
  welcome: photo("photo-1445116572660-236099ec97a0", 1400),
  coffee: photo("photo-1495474472287-4d71bcdd2085", 1200),
  interior: photo("photo-1501339847302-ac426a4a7cbb", 1400),
  pastryCase: photo("photo-1493857671505-72967e2e2760", 1400),
  table: photo("photo-1414235077428-338989a2e8c0", 1400),
  warmRoom: photo("photo-1453614512568-c4024d13c247", 1400),
  dining: photo("photo-1559339352-11d035aa65de", 1400),
  gathering: photo("photo-1521017432531-fbd92d768814", 1400),
  pour: photo("photo-1497935586351-b67a49e012bf", 1200),
  window: photo("photo-1559305616-3f99cd43e353", 1400),
  evening: photo("photo-1517248135467-4c7edcad34c4", 1400),
};
