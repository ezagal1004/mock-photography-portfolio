export interface PhotoData {
  id: number;
  title: string;
  location: string;
  camera: string;
  film: string;
  aperture: string;
  shutterSpeed: string;
  date: string;
  imagePath: string;
}

export const photoGallery: PhotoData[] = [
  {
    id: 1,
    title: "GOLDEN HOUR REFLECTIONS",
    location: "VENICE BEACH, CA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/2.8",
    shutterSpeed: "1/250",
    date: "MARCH 2024",
    imagePath: "/home/shutter-img.jpg" // ← This is now the first image
  },
  {
    id: 2,
    title: "URBAN GEOMETRY",
    location: "DOWNTOWN LA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/8",
    shutterSpeed: "1/125",
    date: "FEBRUARY 2024",
    imagePath: "/gallery/photo-2.jpg"
  },
  {
    id: 3,
    title: "MORNING MIST",
    location: "MALIBU, CA",
    camera: "CANON AE-1",
    film: "EKTAR 100",
    aperture: "f/5.6",
    shutterSpeed: "1/500",
    date: "JANUARY 2024",
    imagePath: "/gallery/photo-3.jpg"
  },
  {
    id: 4,
    title: "STREET LIFE",
    location: "SILVER LAKE, CA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/4",
    shutterSpeed: "1/250",
    date: "APRIL 2024",
    imagePath: "/gallery/photo-4.jpg"
  },
  {
    id: 5,
    title: "COASTAL SERENITY",
    location: "BIG SUR, CA",
    camera: "CANON AE-1",
    film: "PORTRA 160",
    aperture: "f/11",
    shutterSpeed: "1/60",
    date: "MAY 2024",
    imagePath: "/gallery/photo-5.jpg"
  },
  {
    id: 6,
    title: "NEON NIGHTS",
    location: "KOREATOWN, LA",
    camera: "CANON AE-1",
    film: "CINESTILL 800T",
    aperture: "f/2",
    shutterSpeed: "1/125",
    date: "MARCH 2024",
    imagePath: "/gallery/photo-6.jpg"
  },
  {
    id: 7,
    title: "DESERT SOLITUDE",
    location: "JOSHUA TREE, CA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/16",
    shutterSpeed: "1/125",
    date: "FEBRUARY 2024",
    imagePath: "/gallery/photo-7.jpg"
  },
  {
    id: 8,
    title: "ARCHITECTURAL LINES",
    location: "PASADENA, CA",
    camera: "CANON AE-1",
    film: "EKTAR 100",
    aperture: "f/8",
    shutterSpeed: "1/250",
    date: "APRIL 2024",
    imagePath: "/gallery/photo-8.jpg"
  },
  {
    id: 9,
    title: "SUNSET BOULEVARD",
    location: "WEST HOLLYWOOD, CA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/5.6",
    shutterSpeed: "1/500",
    date: "JANUARY 2024",
    imagePath: "/gallery/photo-9.jpg"
  },
  {
    id: 10,
    title: "FARMERS MARKET",
    location: "SANTA MONICA, CA",
    camera: "CANON AE-1",
    film: "PORTRA 400",
    aperture: "f/2.8",
    shutterSpeed: "1/250",
    date: "MAY 2024",
    imagePath: "/gallery/photo-10.jpg"
  },
  {
    id: 11,
    title: "MOUNTAIN ESCAPE",
    location: "BIG BEAR, CA",
    camera: "CANON AE-1",
    film: "PORTRA 160",
    aperture: "f/11",
    shutterSpeed: "1/250",
    date: "MARCH 2024",
    imagePath: "/gallery/photo-11.jpg"
  },
  {
    id: 12,
    title: "PIER AT DUSK",
    location: "SANTA MONICA, CA",
    camera: "CANON AE-1",
    film: "CINESTILL 800T",
    aperture: "f/4",
    shutterSpeed: "1/60",
    date: "APRIL 2024",
    imagePath: "/gallery/photo-12.jpg"
  },
];