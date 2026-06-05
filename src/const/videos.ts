interface VideoData {
  videoUrl: string
  category: Category
  type?: VideoTypeMIME
  volume?: number
  tracks: Array<Track>
}

export const VIDEOS_COMIDA = [
  {
    videoUrl: '/assets/videos/comida/1.mp4',
    category: 'comida',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/comida/1.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/comida/1.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/comida/2.mp4',
    category: 'comida',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/comida/2.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/comida/2.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/comida/3.mp4',
    category: 'comida',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/comida/3.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/comida/3.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/comida/4.mp4',
    category: 'comida',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/comida/4.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/comida/4.vtt', label: 'english_captions' },
    ],
  },
] satisfies Array<VideoData>

export const VIDEOS_INDUMENTARIA = [
  {
    videoUrl: '/assets/videos/indumentaria/1.mp4',
    category: 'indumentaria',
    tracks: [],
  },
  {
    videoUrl: '/assets/videos/indumentaria/2.mp4',
    category: 'indumentaria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/2.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/2.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/indumentaria/3.mp4',
    category: 'indumentaria',
    tracks: [],
  },
  {
    videoUrl: '/assets/videos/indumentaria/4.mp4',
    category: 'indumentaria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/4.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/4.vtt', label: 'english_captions' },
    ],
  },
] satisfies Array<VideoData>

export const VIDEOS_ACCESORIOS = [
  {
    videoUrl: '/assets/videos/accesorios/1.mp4',
    category: 'accesorios',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/accesorios/1.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/accesorios/1.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/accesorios/2.mp4',
    category: 'accesorios',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/accesorios/2.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/accesorios/2.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/accesorios/3.mp4',
    category: 'accesorios',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/accesorios/3.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/accesorios/3.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/accesorios/4.mp4',
    category: 'accesorios',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/accesorios/4.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/accesorios/4.vtt', label: 'english_captions' },
    ],
  },
] satisfies Array<VideoData>

export const VIDEOS_PELUQUERIA = [
  {
    videoUrl: '/assets/videos/peluqueria/1.mp4',
    category: 'peluqueria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/1.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/1.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/peluqueria/2.mp4',
    category: 'peluqueria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/2.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/2.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/peluqueria/3.mp4',
    category: 'peluqueria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/3.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/3.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: '/assets/videos/peluqueria/4.mp4',
    category: 'peluqueria',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/indumentaria/4.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/indumentaria/4.vtt', label: 'english_captions' },
    ],
  },
] satisfies Array<VideoData>

export const VIDEOS_NAILS = [
  {
    videoUrl: 'assets/videos/nails/1.mp4',
    category: 'nails',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/nails/1.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/nails/1.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: 'assets/videos/nails/2.mp4',
    category: 'nails',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/nails/2.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/nails/2.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: 'assets/videos/nails/3.mp4',
    category: 'nails',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/nails/3.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/nails/3.vtt', label: 'english_captions' },
    ],
  },
  {
    videoUrl: 'assets/videos/nails/4.mp4',
    category: 'nails',
    tracks: [
      { srclang: 'es', src: '/assets/vtt_files/es/nails/4.vtt', label: 'spanish_captions' },
      { srclang: 'en', src: '/assets/vtt_files/en/nails/4.vtt', label: 'english_captions' },
    ],
  },
] satisfies Array<VideoData>
