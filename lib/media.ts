// All swappable media in one place: guest videos, social channels, photo sets.
// Images live in /public/img/media, local videos in /public/videos.

// Guest videos and social links are managed in /admin (database: `videos` table, `settings` table).

// ---------------------------------------------------------------------------------------------
// 3) PHOTO SETS
// ---------------------------------------------------------------------------------------------
export type Photo = { src: string; alt: string; label?: string };

// "The Anazone experience" section on the home page (what every trip feels like)
export const experiencePhotos: Photo[] = [
  { src: "/img/media/transport-coaster.jpg", alt: "Inside an Anazone coaster with mountain views", label: "Comfortable transport" },
  { src: "/img/media/accommodation.jpg", alt: "Twin hotel room on an Anazone trip", label: "Hotel stays" },
  { src: "/img/media/jeep-ride.jpg", alt: "Jeeps on a snowy mountain road", label: "Jeep rides" },
  { src: "/img/media/bonfire-nights.jpg", alt: "Anazone group around a bonfire at night", label: "Bonfire nights" },
];

// Extra photos on a trip page, keyed by trip slug (see /trips/<slug>)
export const tripMedia: Record<string, Photo[]> = {
  "swat-and-kalam": [
    { src: "/img/media/swat-poster.jpg", alt: "Let's travel to Swat: 3 days journey with transport, meals, stay, sightseeing and tour guide", label: "3-day Swat journey" },
    { src: "/img/media/swat-places-to-visit.jpg", alt: "Places to visit in Swat: Kalam Bazar, Ushu Forest, Mahodand Lake, Malam Jabba", label: "Places to visit" },
    { src: "/img/media/activities.jpg", alt: "Trip activities: games, boating, trekking and jeep rides", label: "Activities" },
  ],
};
