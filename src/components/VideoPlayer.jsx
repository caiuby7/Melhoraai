import { useMemo, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { VIDEO_URL } from '../config'
import DashboardMockup from '../mockups/DashboardMockup'

function toEmbedUrl(url) {
  if (!url) return ''
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${parsed.pathname.replace('/', '')}?autoplay=1`
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v')
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1`
      if (parsed.pathname.startsWith('/embed/')) return url
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop()
      return `https://player.vimeo.com/video/${id}?autoplay=1`
    }
  } catch {
    return ''
  }
  return url
}

function isDirectVideo(url) {
  if (!url) return false
  return (
    url.startsWith('/') ||
    url.startsWith('./') ||
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(url)
  )
}

export default function VideoPlayer() {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef(null)
  const fileUrl = isDirectVideo(VIDEO_URL) ? VIDEO_URL : ''
  const embedUrl = useMemo(() => (fileUrl ? '' : toEmbedUrl(VIDEO_URL)), [fileUrl])
  const hasVideo = Boolean(fileUrl || embedUrl)

  const startPlayback = () => {
    if (!hasVideo) return
    setPlaying(true)
    const video = videoRef.current
    if (!video) return
    video.muted = false
    video.controls = true
    const playAttempt = video.play()
    if (playAttempt?.catch) playAttempt.catch(() => {})
  }

  return (
    <div
      id="video"
      className="section-anchor overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-float"
    >
      <div className="relative aspect-video bg-slate-900">
        {fileUrl ? (
          <video
            ref={videoRef}
            className={`h-full w-full object-cover ${playing ? '' : 'absolute inset-0 opacity-70'}`}
            src={fileUrl}
            controls={playing}
            muted={!playing}
            playsInline
            preload="metadata"
            title="Comercial MelhoraAi para prefeitos"
            aria-hidden={!playing}
          >
            Seu navegador não reproduz vídeo HTML5.
          </video>
        ) : null}
        {playing && embedUrl ? (
          <iframe
            title="Vídeo explicativo MelhoraAi"
            src={embedUrl}
            className="h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : !playing ? (
          <>
            {!fileUrl ? (
              <div className="absolute inset-0 origin-top scale-[0.92] opacity-80">
                <DashboardMockup compact />
              </div>
            ) : null}
            {hasVideo ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-navy/10" />
                <button
                  type="button"
                  onClick={startPlayback}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white"
                  aria-label="Assistir o vídeo"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-action shadow-float transition hover:scale-105 hover:bg-action-hover">
                    <Play className="ml-1 h-7 w-7 fill-white" />
                  </span>
                  <span className="text-sm font-medium tracking-wide">Assistir o vídeo</span>
                </button>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  )
}
