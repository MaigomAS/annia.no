import { useEffect, useMemo, useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import { copy } from '../i18n/translations'

type PodcastEpisode = {
  id: string
  title: string
  link: string
  thumbnail: string
  published: string
}

const PODCAST_CHANNEL_URL = 'https://www.youtube.com/@ANNiA-Hub'
const PODCAST_RSS_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCQ4hR0xXP4OX9h4QRGVIX7Q'
const SAME_ORIGIN_FEED_URL = '/api/youtube-feed'
const RSS_PROXY_URLS = [
  `https://api.allorigins.win/raw?url=${encodeURIComponent(PODCAST_RSS_URL)}`,
  `https://r.jina.ai/http://www.youtube.com/feeds/videos.xml?channel_id=UCQ4hR0xXP4OX9h4QRGVIX7Q`,
]
const STATIC_FALLBACK_EPISODES: PodcastEpisode[] = [
  {
    id: '9E36vFx4bYk',
    title: 'Ep. 3: Strategic Crisis Management in LATAM: Industry, Culture, and Decision-Making',
    published: '2026-06-01',
    link: 'https://www.youtube.com/watch?v=9E36vFx4bYk',
    thumbnail: 'https://i.ytimg.com/vi/9E36vFx4bYk/hqdefault.jpg',
  },
  {
    id: 'g2LVhXqfBO0',
    title: 'Ep. 2 – Leading in Complexity: Insights from Systemic Practice',
    published: '2026-05-01',
    link: 'https://www.youtube.com/watch?v=g2LVhXqfBO0',
    thumbnail: 'https://i.ytimg.com/vi/g2LVhXqfBO0/hqdefault.jpg',
  },
]

function extractTagValue(entry: string, tagName: string): string {
  const match = entry.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`))
  return match?.[1]?.trim() ?? ''
}

function decodeXml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function parseYoutubeFeed(xml: string): PodcastEpisode[] {
  return xml
    .split('<entry>')
    .slice(1)
    .map((entry) => {
      const videoId = extractTagValue(entry, 'yt:videoId')
      return {
        id: videoId,
        title: decodeXml(extractTagValue(entry, 'title')),
        published: extractTagValue(entry, 'published'),
        link: `https://www.youtube.com/watch?v=${videoId}`,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      }
    })
    .filter((episode) => episode.id && episode.title)
}

function isPodcastEpisode(value: unknown): value is PodcastEpisode {
  if (!value || typeof value !== 'object') return false
  const episode = value as Record<string, unknown>
  return typeof episode.id === 'string' && typeof episode.title === 'string' && typeof episode.link === 'string' && typeof episode.thumbnail === 'string' && typeof episode.published === 'string'
}

async function loadPodcastEpisodes(): Promise<PodcastEpisode[]> {
  try {
    const response = await fetch(SAME_ORIGIN_FEED_URL)
    if (response.ok) {
      const data: unknown = await response.json()
      if (data && typeof data === 'object' && Array.isArray((data as { episodes?: unknown }).episodes)) {
        const episodes = (data as { episodes: unknown[] }).episodes.filter(isPodcastEpisode)
        if (episodes.length > 0) return episodes
      }
    }
  } catch {
    // Vite dev does not serve Vercel functions; continue with browser fallbacks.
  }

  for (const url of RSS_PROXY_URLS) {
    try {
      const response = await fetch(url)
      if (!response.ok) continue
      const xml = await response.text()
      if (!xml.includes('<entry>')) continue

      const episodes = parseYoutubeFeed(xml)
      if (episodes.length > 0) return episodes
    } catch {
      continue
    }
  }

  return STATIC_FALLBACK_EPISODES
}

export function Insights() {
  const { locale, t } = useI18n()
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>([])
  const [selectedEpisode, setSelectedEpisode] = useState<PodcastEpisode | null>(null)
  const [isLoadingPodcasts, setIsLoadingPodcasts] = useState(true)
  const [podcastError, setPodcastError] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadEpisodes = async () => {
      try {
        const items = (await loadPodcastEpisodes()).slice(0, 20)

        if (isMounted) {
          setEpisodes(items)
          setSelectedEpisode(items[0] ?? null)
          setPodcastError(items.length === 0)
        }
      } catch {
        if (isMounted) {
          setEpisodes(STATIC_FALLBACK_EPISODES)
          setSelectedEpisode(STATIC_FALLBACK_EPISODES[0] ?? null)
          setPodcastError(false)
        }
      } finally {
        if (isMounted) setIsLoadingPodcasts(false)
      }
    }

    void loadEpisodes()

    return () => {
      isMounted = false
    }
  }, [])

  const text = useMemo(
    () =>
      locale === 'es'
        ? {
            latest: 'Más recientes',
            seeAll: 'Ir al canal',
            loading: 'Cargando episodios…',
            empty: 'No pudimos sincronizar el listado automático. Te dejamos los episodios disponibles y el acceso al canal.',
            playOnYoutube: 'Reproducir en YouTube',
            chooseEpisode: 'Selecciona un episodio para previsualizarlo.',
          }
        : {
            latest: 'Latest episodes',
            seeAll: 'Open channel',
            loading: 'Loading episodes…',
            empty: 'We could not sync the automatic feed. Here are the available episodes and the channel link.',
            playOnYoutube: 'Play on YouTube',
            chooseEpisode: 'Select an episode to preview it.',
          },
    [locale]
  )

  const visibleEpisodes = episodes.slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeader eyebrow={t(copy.insightsPage.eyebrow)} title={t(copy.insightsPage.title)} description={t(copy.insightsPage.description)} />

      <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 md:p-8">
        {isLoadingPodcasts && <p className="text-sm text-steel">{text.loading}</p>}
        {!isLoadingPodcasts && podcastError && (
          <div className="grid gap-4">
            <p className="text-sm text-steel">{text.empty}</p>
            <a href={PODCAST_CHANNEL_URL} target="_blank" rel="noreferrer" className="inline-flex w-fit rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-bone hover:border-auroraViolet/70">
              {text.seeAll}
            </a>
          </div>
        )}

        {!isLoadingPodcasts && !podcastError && selectedEpisode && (
          <>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
              <div>
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-black">
                  <iframe
                    title={selectedEpisode.title}
                    src={`https://www.youtube.com/embed/${selectedEpisode.id}`}
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-bone">{selectedEpisode.title}</h2>
                <a href={selectedEpisode.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-medium text-arctic underline decoration-arctic/40 underline-offset-4">
                  {text.playOnYoutube}
                </a>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyanMist">{text.latest}</p>
                  <a href={PODCAST_CHANNEL_URL} target="_blank" rel="noreferrer" className="text-sm font-medium text-bone hover:text-auroraViolet">
                    {text.seeAll}
                  </a>
                </div>
                <div className="grid gap-3">
                  {visibleEpisodes.map((episode) => (
                    <button
                      key={episode.id}
                      type="button"
                      onClick={() => setSelectedEpisode(episode)}
                      className={`grid w-full grid-cols-[96px_1fr] gap-3 rounded-2xl border p-2 text-left transition ${
                        selectedEpisode.id === episode.id ? 'border-auroraViolet/70 bg-auroraViolet/12' : 'border-white/10 bg-midnight/60 hover:border-auroraViolet/35'
                      }`}
                    >
                      <img src={episode.thumbnail} alt={episode.title} className="h-16 w-24 rounded-xl object-cover" loading="lazy" />
                      <div>
                        <p className="line-clamp-2 text-sm font-medium text-bone">{episode.title}</p>
                        <p className="mt-1 text-xs text-steel">
                          {new Date(episode.published).toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                {episodes.length > 4 && (
                  <p className="mt-4 text-xs text-steel">{locale === 'es' ? 'Mostrando los 4 más recientes. En el canal puedes navegar todos.' : 'Showing the latest 4. Browse all episodes in the channel.'}</p>
                )}
              </div>
            </div>
          </>
        )}

        {!isLoadingPodcasts && !podcastError && !selectedEpisode && <p className="text-sm text-steel">{text.chooseEpisode}</p>}
      </div>
    </div>
  )
}
