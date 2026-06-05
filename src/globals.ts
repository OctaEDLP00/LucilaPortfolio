declare global {
  const MIME_VIDEO_TYPE: {
    mp4: 'video/mp4'
    webm: 'video/webm'
    ogg: 'video/ogg'
  }

  export type VideoTypeMIME = (typeof MIME_VIDEO_TYPE)[keyof typeof MIME_VIDEO_TYPE]

  export type Category = 'comida' | 'indumentaria' | 'accesorios' | 'peluqueria' | 'nails'

  export type Lang = 'es' | 'en'

  interface Track {
    srclang: Lang
    src: string
    label: `${string}_captions`
  }
}

export {}
