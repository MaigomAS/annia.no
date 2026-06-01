const CHANNEL_HANDLE_URL = 'https://www.youtube.com/@ANNiA-Hub'
const FALLBACK_CHANNEL_ID = 'UCQ4hR0xXP4OX9h4QRGVIX7Q'

function getTagValue(entry, tagName) {
  const match = entry.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`))
  return match?.[1]?.trim() ?? ''
}

function decodeXml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function parseYoutubeFeed(xml) {
  return xml
    .split('<entry>')
    .slice(1)
    .map((entry) => {
      const id = getTagValue(entry, 'yt:videoId')
      const title = decodeXml(getTagValue(entry, 'title'))
      const published = getTagValue(entry, 'published')

      return {
        id,
        title,
        published,
        link: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      }
    })
    .filter((episode) => episode.id && episode.title)
}

function resolveChannelId(pageHtml) {
  return pageHtml.match(/"externalId":"(UC[^"\\]+)"/)?.[1] ?? pageHtml.match(/"channelId":"(UC[^"\\]+)"/)?.[1]
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      'accept-language': 'en-US,en;q=0.9',
      'user-agent': 'Mozilla/5.0 (compatible; ANNiA Podcast Feed Bot; +https://annia.no)',
    },
  })

  if (!response.ok) throw new Error(`Unable to fetch ${url}: ${response.status}`)
  return response.text()
}

export default async function handler(_request, response) {
  try {
    const channelHtml = await fetchText(CHANNEL_HANDLE_URL)
    const channelId = resolveChannelId(channelHtml) ?? FALLBACK_CHANNEL_ID
    const feedXml = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`)
    const episodes = parseYoutubeFeed(feedXml).slice(0, 20)

    response.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=86400')
    response.status(200).json({ episodes })
  } catch (error) {
    response.status(502).json({ error: error instanceof Error ? error.message : 'Unable to load podcast feed' })
  }
}
