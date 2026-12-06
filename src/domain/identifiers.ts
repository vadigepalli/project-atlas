/** Stable opaque labels, not cryptographic secrets. Never embed scenario-family labels in observations. */
export function opaqueIdentifier(namespace:string,...parts:(string|number)[]):string {
  let hash=2166136261;
  for(const character of JSON.stringify(parts)) {hash^=character.charCodeAt(0);hash=Math.imul(hash,16777619);}
  return `${namespace}-${(hash>>>0).toString(16).padStart(8,'0').toUpperCase()}`;
}
