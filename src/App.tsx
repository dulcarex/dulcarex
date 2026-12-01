import { useEffect, useMemo, useState, type FormEvent } from 'react'
import AtmosphereBackground from './components/AtmosphereBackground'
import './media.css'
import ProfessionalSite from './ProfessionalSite'

type MediaKind = 'movie' | 'tv'
type WatchStatus = 'watched' | 'watching' | 'watchlist' | 'dropped'
type TMDBItem = {
  id: number
  media_type?: MediaKind
  title?: string
  name?: string
  release_date?: string
  first_air_date?: string
  poster_path?: string | null
  overview?: string
  genre_ids?: number[]
}
type Entry = {
  id: string
  tmdb_id: number
  media_type: MediaKind
  title: string
  release_year: number | null
  poster_path: string | null
  overview: string | null
  status: WatchStatus
  enjoyment: number | null
  score: number | null
  comments: string
  created_at?: string
}
type FaceProps = { level: number; size?: number }
type YouTubeVideo = { id: string; title: string; published: string }
type HomepageQuote = { text: string; attribution: string }

const homepageQuotes: HomepageQuote[] = [
  { text: 'May those who accept their fate be granted happiness. May those who defy their fate be granted glory.', attribution: 'Fate/Grand Order' },
  { text: 'I do not suffer from insanity. I enjoy every moment of it.', attribution: 'Popular quotation' },
  { text: 'To me, my X-Men!', attribution: 'Marvel Comics' },
  { text: 'What is a man? A miserable little pile of secrets.', attribution: 'Castlevania: Symphony of the Night' },
  { text: 'Wake up, Samurai. We have a city to burn.', attribution: 'Cyberpunk 2077' },
  { text: 'The cake is a lie.', attribution: 'Portal' },
  { text: 'No cost too great.', attribution: 'Hollow Knight' },
  { text: 'I am thou, thou art I.', attribution: 'Persona 5' },
  { text: 'The world is not beautiful. Therefore, it is.', attribution: 'Kino’s Journey' },
  { text: 'The right man in the wrong place can make all the difference in the world.', attribution: 'Half-Life 2' },
  { text: 'Would you kindly?', attribution: 'BioShock' },
]


const faces = [
  { label: 'Hated it', face: '×﹏×', color: '#9a716d' },
  { label: 'Disliked', face: '•︵•', color: '#a17d69' },
  { label: 'Meh', face: '•_•', color: '#858585' },
  { label: 'Liked it', face: '•‿•', color: '#728c88' },
  { label: 'Enjoyed it', face: '◠ᴗ◠', color: '#8c8a65' },
  { label: 'Loved it', face: '◕‿◕', color: '#9b754a' },
  { label: 'Obsessed', face: '★ᴗ★', color: '#8a779d' },
]

function Face({ level, size = 34 }: FaceProps) {
  const item = faces[level] ?? faces[2]
  return <span className="face" style={{ color: '#fff', fontSize: size }} aria-label={item.label} title={item.label}>{item.face}</span>
}

function yearOf(item: TMDBItem) {
  const date = item.release_date || item.first_air_date || ''
  return date ? Number(date.slice(0, 4)) || null : null
}

function titleOf(item: TMDBItem) {
  return item.title || item.name || 'Untitled'
}

function posterUrl(path: string | null) {
  return path ? `https://image.tmdb.org/t/p/w342${path}` : ''
}

type SiteNavProps = { active?: string; showSignOut?: boolean; onSignOut?: () => void }

function SiteNav({ active = '', showSignOut = false, onSignOut }: SiteNavProps) {
  return (
    <nav className="global-nav" aria-label="Main navigation">
      <a className="global-nav-brand" href="/">DULCAMARA REX</a>
      <div className="global-nav-links">
        <a className={active === 'archive' ? 'active' : ''} href="/archive">MEDIA ARCHIVE</a>
        <a className={active === 'creative' || active === 'youtube' ? 'active' : ''} href="/creative">CREATIVE</a>
        <a className="domain-switch" href={(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? '/?site=portfolio' : 'https://dulcarex.com'}>PORTFOLIO ↗</a>
        {showSignOut && onSignOut && <button className="global-nav-signout" onClick={onSignOut}>SIGN OUT</button>}
      </div>
    </nav>
  )
}

function PersonalApp() {
  const [session, setSession] = useState<boolean>(false)
  const [entries, setEntries] = useState<Entry[]>([])
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<TMDBItem[]>([])
  const [searching, setSearching] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'movies' | 'tv'>('all')
  const [filter, setFilter] = useState<'all' | WatchStatus>('all')
  const [sort, setSort] = useState('recent')
  const [editing, setEditing] = useState<Entry | null>(null)
  const [message, setMessage] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [youtubeVideos, setYoutubeVideos] = useState<YouTubeVideo[]>([])
  const [featuredVideo, setFeaturedVideo] = useState<YouTubeVideo | null>(null)
  const [youtubeError, setYoutubeError] = useState('')
  const [youtubeLoading, setYoutubeLoading] = useState(false)
  const [homepageQuote, setHomepageQuote] = useState<HomepageQuote>(homepageQuotes[0])
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const atArchive = currentPath === '/archive'
  const atOwner = currentPath === '/owner'
  const atCreative = currentPath === '/creative'
  const atYoutube = currentPath === '/creative/youtube'

  useEffect(() => {
    fetch('/api/me').then(r => r.json()).then(data => setSession(Boolean(data.authenticated))).catch(() => setSession(false))
  }, [])

  useEffect(() => {
    if (window.location.pathname !== '/') return
    const storageKey = 'dulcarex-homepage-quote'
    const previous = window.localStorage.getItem(storageKey)
    const choices = homepageQuotes.filter(quote => quote.text !== previous)
    const next = choices[Math.floor(Math.random() * choices.length)] ?? homepageQuotes[0]
    setHomepageQuote(next)
    window.localStorage.setItem(storageKey, next.text)
  }, [])

  useEffect(() => {
    let alive = true
    fetch('/api/entries').then(async r => {
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'Could not load entries')
      return data.entries as Entry[]
    }).then(data => { if (alive) setEntries(data) }).catch(error => setMessage(error.message))
    return () => { alive = false }
  }, [session])

  useEffect(() => {
    if (!atYoutube) return
    let alive = true
    setYoutubeLoading(true)
    fetch('/api/youtube')
      .then(async response => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Could not load YouTube uploads')
        return data.videos as YouTubeVideo[]
      })
      .then(videos => {
        if (!alive) return
        setYoutubeVideos(videos)
        setFeaturedVideo(videos[0] ?? null)
        setYoutubeError(videos.length ? '' : 'No public uploads were found on this channel yet.')
      })
      .catch(error => {
        if (alive) setYoutubeError(error instanceof Error ? error.message : 'Could not load YouTube uploads.')
      })
      .finally(() => { if (alive) setYoutubeLoading(false) })
    return () => { alive = false }
  }, [atYoutube])

  const olderYoutubeVideos = useMemo(() => {
    const older = youtubeVideos.slice(1)
    return [...older].sort(() => Math.random() - 0.5)
  }, [youtubeVideos])

  useEffect(() => {
    if (!atOwner || !session || query.trim().length < 2) { setResults([]); return }
    const timer = window.setTimeout(async () => {
      setSearching(true)
      try {
        const response = await fetch(`/api/tmdb?q=${encodeURIComponent(query)}`)
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'TMDB search failed')
        setResults(data.results ?? [])
      } catch (error) { setMessage(error instanceof Error ? error.message : 'Search failed') }
      finally { setSearching(false) }
    }, 350)
    return () => window.clearTimeout(timer)
  }, [query, atOwner, session])

  const visibleEntries = useMemo(() => {
    const list = entries.filter(entry =>
      (!query.trim() || entry.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())) &&
      (activeTab === 'all' || entry.media_type === (activeTab === 'movies' ? 'movie' : 'tv')) &&
      (filter === 'all' || entry.status === filter))
    return list.sort((a, b) => {
      if (sort === 'score') return (b.score ?? -1) - (a.score ?? -1)
      if (sort === 'title') return a.title.localeCompare(b.title)
      return (b.created_at ?? '').localeCompare(a.created_at ?? '')
    })
  }, [entries, activeTab, filter, sort, query])

  const stats = useMemo(() => ({
    watched: entries.filter(item => item.status === 'watched').length,
    rated: entries.filter(item => item.score !== null).length,
    average: entries.filter(item => item.score !== null).reduce((sum, item) => sum + (item.score ?? 0), 0) /
      Math.max(1, entries.filter(item => item.score !== null).length),
  }), [entries])

  async function signIn(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    const response = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    const data = await response.json()
    setMessage(response.ok ? 'Signed in.' : (data.error || 'Sign-in failed'))
    if (response.ok) setSession(true)
    setLoading(false)
  }

  async function addItem(item: TMDBItem) {
    if (!session) { setMessage('Sign in to add titles.'); return }
    const mediaType = item.media_type ?? 'movie'
    const existing = entries.find(entry => entry.tmdb_id === item.id && entry.media_type === mediaType)
    if (existing) { setMessage(`${titleOf(item)} is already in your archive.`); return }
    const response = await fetch('/api/entries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      tmdb_id: item.id, media_type: mediaType, title: titleOf(item), release_year: yearOf(item),
      poster_path: item.poster_path ?? null, overview: item.overview ?? null,
    }) })
    const data = await response.json()
    if (!response.ok) setMessage(data.error || 'Could not add title')
    else {
      setEntries(current => current.some(entry => entry.tmdb_id === data.entry.tmdb_id && entry.media_type === data.entry.media_type)
        ? current.map(entry => entry.tmdb_id === data.entry.tmdb_id && entry.media_type === data.entry.media_type ? data.entry as Entry : entry)
        : [data.entry as Entry, ...current])
      setQuery(''); setResults([]); setMessage(data.already_exists ? 'That title is already in your archive.' : 'Added to your archive.')
    }
  }

  async function saveEntry() {
    if (!editing) return
    const response = await fetch(`/api/entries/${editing.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      status: editing.status, enjoyment: editing.enjoyment, score: editing.score, comments: editing.comments,
    }) })
    const data = await response.json()
    if (!response.ok) setMessage(data.error || 'Could not save entry')
    else { setEntries(current => current.map(item => item.id === editing.id ? data.entry as Entry : item)); setEditing(null) }
  }

  async function deleteEntry(id: string) {
    const response = await fetch(`/api/entries/${id}`, { method: 'DELETE' })
    if (!response.ok) { const data = await response.json(); setMessage(data.error || 'Could not remove entry') }
    else { setEntries(current => current.filter(item => item.id !== id)); setEditing(null) }
  }

  async function signOut() {
    await fetch('/api/logout', { method: 'POST' })
    setSession(false)
  }

  if (atOwner) {
    return (
      <main className="landing owner-page">
        <AtmosphereBackground />
        <SiteNav showSignOut={session} onSignOut={signOut} />
        <section className="owner-login">
          <p className="eyebrow">PRIVATE ACCESS</p>
          <h1>{session ? 'Manage archive' : 'Owner sign in'}</h1>
          <p>{session ? 'Search the catalogue and add titles to your public archive.' : 'Sign in to manage the public archive.'}</p>
          {!session ? <form onSubmit={signIn}>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Owner password" required />
            <button disabled={loading}>{loading ? 'Checking…' : 'Sign in'}</button>
          </form> : <>
            <div className="owner-search">
              <label htmlFor="owner-tmdb-search">Add titles from TMDB</label>
              <div className="search-wrap"><span>⌕</span><input id="owner-tmdb-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies and television…" /><kbd>TMDB</kbd></div>
              {searching && <p className="subtle">Searching catalogue…</p>}
              {results.length > 0 && <div className="search-results">{results.map(item => {
                const exists = entries.some(entry => entry.tmdb_id === item.id && entry.media_type === (item.media_type ?? 'movie'))
                return <button className="search-result" key={`${item.media_type}-${item.id}`} disabled={exists} onClick={() => addItem(item)}>
                  {item.poster_path ? <img src={posterUrl(item.poster_path)} alt="" /> : <div className="poster-placeholder"/>}
                  <span><strong>{titleOf(item)}</strong><small>{item.media_type === 'tv' ? 'TV' : 'Film'} · {yearOf(item) ?? 'Year unknown'}</small></span><b>{exists ? '✓ In archive' : '＋ Add'}</b>
                </button>
              })}</div>}
            </div>
            <div className="owner-summary"><strong>{entries.length}</strong><span> TITLES IN PUBLIC ARCHIVE</span><a href="/archive">View archive →</a></div>
          </>}
          {message && <p className="owner-message">{message}</p>}
        </section>
      </main>
    )
  }

  if (atCreative || atYoutube) {
    return (
      <main className="landing content-page">
        <AtmosphereBackground />
        <SiteNav active={atYoutube ? 'youtube' : 'creative'} />
        <section className="content-shell">
          <p className="eyebrow">DULCAMARA REX / CREATIVE</p>
          {atYoutube ? (
            <>
              <p className="breadcrumb"><a href="/creative">CREATIVE</a><span>/</span> YOUTUBE</p>
              <h1>AMVs &amp; edits</h1>
              <p className="content-lede">Anime music videos, edits, and video experiments. A collection of things made for the love of the medium.</p>
              <div className="youtube-feature">
                <div className="youtube-mark" aria-hidden="true">▶</div>
                <div className="youtube-channel-copy"><span className="eyebrow">YOUTUBE CHANNEL</span><h2>@dulcarex</h2><p>AMVs, edits, and whatever comes next.</p></div>
                <a className="outline-link" href="https://www.youtube.com/@dulcarex" target="_blank" rel="noreferrer">VISIT CHANNEL ↗</a>
              </div>
              <div className="content-section-heading"><div><p className="eyebrow">LATEST UPLOAD</p><h2>{featuredVideo?.title || 'Featured edit'}</h2></div></div>
              {youtubeLoading && <p className="content-note">Loading uploads…</p>}
              {youtubeError && <p className="content-note youtube-error">{youtubeError} <a href="https://www.youtube.com/@dulcarex/videos" target="_blank" rel="noreferrer">View uploads on YouTube ↗</a></p>}
              {featuredVideo && <div className="youtube-player youtube-player-featured">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${featuredVideo.id}?rel=0`}
                  title={featuredVideo.title}
                  loading="eager"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>}
              <div className="content-section-heading"><div><p className="eyebrow">VIDEO COLLECTION</p><h2>More from the channel</h2></div></div>
              {olderYoutubeVideos.length > 0 ? (
                <div className="youtube-gallery">
                  {olderYoutubeVideos.map(video => (
                    <button className="youtube-video-card" key={video.id} onClick={() => { setFeaturedVideo(video); document.querySelector('.youtube-player-featured')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}>
                      <span className="youtube-thumb"><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy"/><span className="youtube-thumb-play">▶</span></span>
                      <span className="youtube-video-title">{video.title}</span>
                    </button>
                  ))}
                </div>
              ) : !youtubeLoading && !youtubeError && <p className="content-note">Your other public uploads will appear here.</p>}
              <p className="content-note">The newest upload is featured automatically. The older edits are shuffled each time the page loads; select one to play it above. <a href="https://www.youtube.com/@dulcarex/videos" target="_blank" rel="noreferrer">Browse the full channel ↗</a></p>
            </>
          ) : (
            <>
              <h1>Creative</h1>
              <p className="content-lede">A home for things I make, experiment with, and put out into the world.</p>
              <div className="creative-grid">
                <a className="creative-card creative-card-featured" href="/creative/youtube">
                  <span className="creative-card-index">01 / VIDEO</span><span className="creative-card-symbol">▶</span><span className="creative-card-title">YouTube</span><span className="creative-card-description">AMVs, anime edits, and video experiments.</span><span className="creative-card-arrow">EXPLORE ↗</span>
                </a>
                <a className="creative-card" href="https://arcadia.net.gg/" target="_blank" rel="noreferrer">
                  <span className="creative-card-index">02 / WEB PROJECT</span><span className="creative-card-symbol">↗</span><span className="creative-card-title">Arcadia</span><span className="creative-card-description">A separate project, over at arcadia.net.gg.</span><span className="creative-card-arrow">VISIT ARCADIA ↗</span>
                </a>
                <div className="creative-card creative-card-future"><span className="creative-card-index">03 / IN PROGRESS</span><span className="creative-card-symbol">✳</span><span className="creative-card-title">Other projects</span><span className="creative-card-description">More creative work will find its place here.</span><span className="creative-card-arrow">COMING LATER</span></div>
              </div>
            </>
          )}
        </section>
        <footer className="content-footer">DULCAMARA REX <span>·</span> CREATIVE WORKS</footer>
      </main>
    )
  }

  if (!atArchive) {
    return (
      <main className="landing homepage">
        <AtmosphereBackground />
        <SiteNav />
        <div className="identity"><h1>Dulcamara Rex</h1><blockquote className="homepage-quote"><span>“{homepageQuote.text}”</span><cite>— {homepageQuote.attribution}</cite></blockquote><p>COMING SOON</p></div>
      </main>
    )
  }

  return (
    <main className="landing archive-page">
      <AtmosphereBackground />
      <SiteNav active="archive" />

      <section className="archive-shell">
        <div className="archive-intro">
          <p className="eyebrow">THE COLLECTION / 001</p>
          <h1>Media Archive</h1>
          <p className="intro-copy">Everything I've watched, loved, disliked, and everything in between.</p>
        </div>

        <div className="stats-row">
          <div><strong>{stats.watched}</strong><span>WATCHED</span></div>
          <div><strong>{entries.length}</strong><span>IN COLLECTION</span></div>
          <div><strong>{stats.rated ? stats.average.toFixed(1) : '—'}</strong><span>MY AVERAGE</span></div>
        </div>

        <section className="archive-search-section">
          <div className="search-wrap"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your archive…" aria-label="Search your archive" />{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search">×</button>}</div>
          <p className="subtle">Search titles in this archive.</p>
        </section>

        <section className="collection-section">
          <div className="section-heading"><div><p className="eyebrow">YOUR PERSONAL RATINGS</p><h2>My collection <span>{entries.length}</span></h2></div>
            <select value={sort} onChange={e => setSort(e.target.value)}><option value="recent">Recently added</option><option value="score">Highest score</option><option value="title">Title A–Z</option></select>
          </div>
          <div className="collection-controls">
            <div className="tab-list">{(['all','movies','tv'] as const).map(tab => <button className={activeTab === tab ? 'selected' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab === 'all' ? 'Everything' : tab === 'movies' ? 'Films' : 'TV'}</button>)}</div>
            <select value={filter} onChange={e => setFilter(e.target.value as typeof filter)}><option value="all">All statuses</option><option value="watched">Watched</option><option value="watching">Watching</option><option value="watchlist">Want to watch</option><option value="dropped">Dropped</option></select>
          </div>
          {visibleEntries.length === 0 ? <div className="empty-collection"><div className="empty-mark">✳</div><h3>Your collection starts here.</h3><p>Titles added to the archive will appear here. Browse or search the collection above.</p></div> :
            <div className="media-grid">{visibleEntries.map(entry => <button className="media-card" key={entry.id} onClick={() => setEditing(entry)}>
              <div className="card-poster">{entry.poster_path ? <img src={posterUrl(entry.poster_path)} alt={`${entry.title} poster`} /> : <div className="poster-placeholder"/>}
                {entry.score !== null && <span className="score-chip">{entry.score.toFixed(1)}</span>}
              </div>
              <div className="card-details"><strong>{entry.title}</strong><small>{entry.release_year ?? '—'} · {entry.media_type === 'movie' ? 'Film' : 'TV'}</small>
                <div className="card-rating">{entry.enjoyment !== null ? <Face level={entry.enjoyment} size={27}/> : <span className="unrated">NOT RATED</span>}<span>{entry.score !== null ? `${entry.score.toFixed(1)}/10` : '—/10'}</span></div>
              </div>
            </button>)}</div>}
        </section>
      </section>

      {message && <div className="toast" role="status"><span>{message}</span><button onClick={() => setMessage('')}>×</button></div>}

      {editing && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setEditing(null) }}>
        <section className="edit-modal">
          <button className="modal-close" onClick={() => setEditing(null)}>×</button>
          <div className="edit-title"><div className="edit-poster">{editing.poster_path && <img src={posterUrl(editing.poster_path)} alt=""/>}</div><div><p className="eyebrow">YOUR ENTRY</p><h2>{editing.title}</h2><p>{editing.release_year} · {editing.media_type === 'movie' ? 'Film' : 'TV'}</p></div></div>
          <label>Watch status<select disabled={!session} value={editing.status} onChange={e => setEditing({...editing,status:e.target.value as WatchStatus})}><option value="watchlist">Want to watch</option><option value="watching">Currently watching</option><option value="watched">Watched</option><option value="dropped">Dropped</option></select></label>
          <label>How much did you enjoy it?</label>
          <div className="face-picker">{faces.map((face,index) => <button type="button" disabled={!session} key={face.label} className={editing.enjoyment === index ? 'face-choice active' : 'face-choice'} onClick={() => setEditing({...editing,enjoyment:index})}><Face level={index} size={31}/><small>{face.label}</small></button>)}</div>
          <label>Your critic score <strong>{editing.score === null ? 'Not rated' : `${editing.score.toFixed(1)} / 10`}</strong><input disabled={!session} type="range" min="0" max="10" step=".1" value={editing.score ?? 5} onChange={e => setEditing({...editing,score:Number(e.target.value)})}/>{session && <button className="text-button" onClick={() => setEditing({...editing,score:null})}>Clear score</button>}</label>
          <label>Your comments<textarea disabled={!session} rows={4} value={editing.comments} onChange={e => setEditing({...editing,comments:e.target.value})} placeholder="What did you think?"/></label>
          <div className="modal-actions">{session ? <><button className="delete-button" onClick={() => deleteEntry(editing.id)}>Remove</button><button className="save-button" onClick={saveEntry}>Save entry</button></> : <span className="subtle">Public entry · owner sign-in required to edit</span>}</div>
        </section>
      </div>}

      <footer className="archive-footer">DULCAMARA REX <span>·</span> A PERSONAL ARCHIVE <span>·</span> METADATA PROVIDED BY TMDB</footer>
    </main>
  )
}


export default function App() {
  const host = window.location.hostname.toLowerCase()
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  const localPreview = isLocal && new URLSearchParams(window.location.search).get('site') === 'portfolio'
  const isPortfolio = host === 'dulcarex.com' || host === 'www.dulcarex.com' || localPreview
  return isPortfolio ? <ProfessionalSite /> : <PersonalApp />
}
