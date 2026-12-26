// The carousel card's places: Lorem Picsum photos, from vlist.io's carousel demo
// (src/data/carousel.js), at twice the card's 200 × 148 slide.
// Lorem Picsum (https://picsum.photos, read 2026-12-08) says "Images from Unsplash" and states no licence of its own.
// Unsplash publishes its licence at https://unsplash.com/license (read 2026-12-08): free to download, copy, modify, distribute, perform, and use for commercial and non-commercial purposes without permission or attribution.
// Rendered previews serve local copies built from assets/photos/; copyable code snippets keep the picsum.photos URLs.
export const carouselPlaces = [
  { id: 29, title: '喜马拉雅峰', location: 'Nepal' },
  { id: 49, title: '桑托里尼村', location: 'Greece' },
  { id: 62, title: '托斯坎日出( 日出)', location: 'Tuscany' },
  { id: 506, title: '古尔福斯瀑布', location: 'Iceland' },
  { id: 122, title: '千年桥', location: 'London' },
  { id: 984, title: '高地戏剧', location: 'Scotland' },
  // A seventh, for the looping card (the owner, 2026-12-05): Christian Joudrey's photo, granite cliffs over the Merced River.
  { id: 1043, title: '优相谷( 优相谷)', location: 'California' },
] as const;
export const picsum = (id: number) => `https://picsum.photos/id/${id}/400/296`;
