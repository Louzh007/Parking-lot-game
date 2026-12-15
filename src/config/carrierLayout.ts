// Half-scale world: 1 game unit = 2 m. Keep the route open along the whole deck.
// Rectangles are shared by the kinematic car, parking sonar and deck builders.
export const deckEdge = 6.48;
export const deckStops = [
  [-6.95, -6.68, -74, 54],
  [deckEdge, deckEdge + .18, -74, -15.6],
  [deckEdge, deckEdge + .18, -8.4, 54],
  [deckEdge, 10.25, -15.8, -15.6],
  [deckEdge, 10.25, -8.4, -8.2],
  [10.1, 10.25, -15.6, -8.4],
  [-6.95, deckEdge, -74, -73.74],
  [-6.95, deckEdge, 53.74, 54],
] as const;
// Each rectangle covers two cargo dollies, including their wheels.
export const freight = [
  [-6.52, -4.17, .1, 1.56],
  [-6.68, -4.59, -7.85, -6.32],
] as const;
export const towers = [[-7.48, -1.62], [6.5, 3.1], [-6.94,-24], [6.5, -33.8], [6.5,24], [-6.94,23]] as const;
export const crossingLights = [-12.36, -8.54] as const;
export const carrierBarriers = [
  ...crossingLights.map(z=>[6.49,6.73,z-.12,z+.12] as const),
  ...deckStops, ...freight,
  ...towers.map(([x,z])=>[x-.27,x+.27,z-.27,z+.27] as const),
] as const;

// World-space outlines keep the sea visible between the outboard platforms.
export const perimeter = [
  [-7,-76],[-11,-66],[-11,-46],[-16,-40],[-16,-22],[-14.6,-20],[-14.6,-6],
  [-18.6,-3],[-18.6,19],[-13,24],[-13,39],[-9,56],[8,56],
  [11,43],[11,26],[6.8,22],[6.8,-5],[17.7,-7.5],[17.7,-17.6],
  [11,-21],[11,-58],[7,-76],
] as const;
