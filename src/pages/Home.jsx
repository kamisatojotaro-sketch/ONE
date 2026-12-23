import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Film, Tv, NotebookPen, Music, Plus, Play, Clock } from 'lucide-react';
import { useGames } from '../hooks/useGames';
import { useMovies } from '../hooks/useMovies';
import { useAnime } from '../hooks/useAnime';
import { useNotes } from '../hooks/useNotes';
import { useMusic } from '../hooks/useMusic';
import { NCERT_SYLLABUS, getSubjectSyllabus } from '../data/ncertSyllabus';
import { getSectionTopicIds, isTopicCompleted } from '../utils/studyTopicTicks';
import StatusBadge from '../components/shared/StatusBadge';
import CoverImage from '../components/shared/CoverImage';

function readStudyProgress() {
  let completedSections = [];
  let isCleanMode = false;
  let lastSubject = null;

  try {
    const rawVersion = localStorage.getItem('one_notes_version_preference');
    if (rawVersion === 'D') isCleanMode = true;
    const rawSession = localStorage.getItem('one_study_session_v1');
    if (rawSession) {
      const parsed = JSON.parse(rawSession);
      if (parsed?.notesVersion === 'D') isCleanMode = true;
      else if (parsed?.notesVersion === 'NON_D') isCleanMode = false;
      if (Array.isArray(parsed?.completedSections)) {
        completedSections = parsed.completedSections;
      }
      if (parsed?.selectedSubject) lastSubject = parsed.selectedSubject;
    }
  } catch {
    // Ignore storage read errors.
  }

  const completedSet = new Set(completedSections);
  let total = 0;
  let completed = 0;
  let activeSubjects = 0;

  Object.keys(NCERT_SYLLABUS).forEach((key) => {
    const subject = getSubjectSyllabus(key, isCleanMode);
    if (!subject) return;
    let subjCompleted = 0;
    subject.volumes?.forEach((vol) => {
      vol.chapters?.forEach((ch) => {
        ch.subchapters?.forEach((sub) => {
          sub.sections?.forEach((sec) => {
            const topicIds = getSectionTopicIds(sec, sub.id, ch.id, subject.id, isCleanMode);
            topicIds.forEach((tId) => {
              total++;
              if (isTopicCompleted(tId, sec.id, completedSet)) {
                completed++;
                subjCompleted++;
              }
            });
          });
        });
      });
    });
    if (subjCompleted > 0) activeSubjects++;
  });

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { pct, completed, total, activeSubjects, lastSubject };
}

export default function Home() {
  const navigate = useNavigate();
  const { games = [] } = useGames();
  const { movies = [] } = useMovies();
  const { animeList = [] } = useAnime();
  const { notes = [] } = useNotes();
  const { tracks = [] } = useMusic();

  const safeGames = Array.isArray(games) ? games : [];
  const safeMovies = Array.isArray(movies) ? movies : [];
  const safeAnime = Array.isArray(animeList) ? animeList : [];
  const safeNotes = Array.isArray(notes) ? notes : [];
  const safeTracks = Array.isArray(tracks) ? tracks : [];

  const playingGames = safeGames.filter((g) => g?.status === 'playing');
  const watchedMovies = safeMovies.filter((m) => m?.status === 'watched').length;
  const watchingMovies = safeMovies.filter((m) => m?.status === 'watching');
  const watchingAnime = safeAnime.filter((a) => a?.status === 'watching');
  const activeMusic = safeTracks.filter((t) => t?.status === 'on_repeat' || t?.status === 'listening');
  const studyProgress = useMemo(() => readStudyProgress(), []);

  const currentlyActive = [
    ...playingGames.slice(0, 2).map((g) => ({
      id: g.id,
      type: 'game',
      title: g.title,
      cover: g.coverUrl,
      sub: `${g.hoursPlayed || 0}h logged`,
      route: `/games?open=${encodeURIComponent(g.id)}`,
      icon: Gamepad2,
      status: g.status,
    })),
    ...watchingMovies.slice(0, 2).map((m) => ({
      id: m.id,
      type: 'movie',
      title: m.title,
      cover: m.posterUrl,
      sub: m.director ? `Dir. ${m.director}` : (m.releaseYear || 'Movie'),
      route: `/movies?open=${encodeURIComponent(m.id)}`,
      icon: Film,
      status: m.status,
    })),
    ...watchingAnime.slice(0, 2).map((a) => ({
      id: a.id,
      type: 'anime',
      title: a.title,
      cover: a.coverUrl,
      sub: `${a.episodesWatched || 0}/${a.totalEpisodes || '?'} eps`,
      route: `/anime?open=${encodeURIComponent(a.id)}`,
      icon: Tv,
      status: a.status,
    })),
    ...activeMusic.slice(0, 2).map((t) => ({
      id: t.id,
      type: 'music',
      title: t.title,
      cover: t.coverUrl,
      sub: `${t.artist || 'Unknown'} · ${t.playCount || 0} plays`,
      route: `/music?open=${encodeURIComponent(t.id)}`,
      icon: Music,
      status: t.status,
    })),
  ].slice(0, 6);

  const allItems = [
    ...safeGames.map((g) => ({ ...g, itemType: 'game', icon: Gamepad2, route: `/games?open=${encodeURIComponent(g.id)}` })),
    ...safeMovies.map((m) => ({ ...m, itemType: 'movie', icon: Film, route: `/movies?open=${encodeURIComponent(m.id)}` })),
    ...safeAnime.map((a) => ({ ...a, itemType: 'anime', icon: Tv, route: `/anime?open=${encodeURIComponent(a.id)}` })),
    ...safeTracks.map((t) => ({ ...t, itemType: 'music', icon: Music, route: `/music?open=${encodeURIComponent(t.id)}` })),
    ...safeNotes.map((n) => ({ ...n, itemType: 'note', icon: NotebookPen, route: '/notes', status: n.isPinned ? 'pinned' : 'unpinned' })),
  ]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 10);

  const statCards = [
    { label: 'Games', count: safeGames.length, subText: `${playingGames.length} playing`, icon: Gamepad2, color: 'text-[#8B9F7E]', bg: 'bg-[#8B9F7E]/10', route: '/games' },
    {
      label: 'Movies',
      count: safeMovies.length,
      subText: watchingMovies.length > 0 ? `${watchedMovies} watched · ${watchingMovies.length} watching` : `${watchedMovies} watched`,
      icon: Film,
      color: 'text-[#C4A77D]',
      bg: 'bg-[#C4A77D]/10',
      route: '/movies',
    },
    { label: 'Anime', count: safeAnime.length, subText: `${watchingAnime.length} watching`, icon: Tv, color: 'text-[#C75B3B]', bg: 'bg-[#C75B3B]/10', route: '/anime' },
    { label: 'Music', count: safeTracks.length, subText: `${activeMusic.length} on rotation`, icon: Music, color: 'text-[#6B7F5E]', bg: 'bg-[#6B7F5E]/10', route: '/music' },
    {
      label: 'Notes',
      count: `${studyProgress.pct}%`,
      subText: `${studyProgress.completed}/${studyProgress.total} topics`,
      progressPct: studyProgress.pct,
      icon: NotebookPen,
      color: 'text-[#8A735E]',
      bg: 'bg-[#8A735E]/10',
      route: '/notes',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-6 sm:py-8 pb-24 space-y-10 sm:space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--bg-base)] via-[var(--bg-elevated)] to-[var(--bg-surface)] border border-[var(--border-default)] p-8 sm:p-10 md:p-16 text-center">
        <div className="relative z-10 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/50 backdrop-blur-sm text-xs sm:text-sm text-[var(--text-secondary)] mb-2">
            a cozy collection, 2024–present
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-[var(--text-primary)] tracking-tight">
            Your Archive, <span className="font-cursive text-[var(--accent-primary)] font-normal tracking-normal italic">softly</span>
          </h1>
          <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto mt-4">
            Every game, movie, anime, music track, and study note — tracked in one quiet place.
          </p>
        </div>
      </section>

      {/* Quick Add Buttons (open target page's Add modal directly!) */}
      <section className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
        {[
          { label: 'Game', icon: Gamepad2, route: '/games?add=1' },
          { label: 'Movie', icon: Film, route: '/movies?add=1' },
          { label: 'Anime', icon: Tv, route: '/anime?add=1' },
          { label: 'Music', icon: Music, route: '/music?add=1' },
          { label: 'Note', icon: NotebookPen, route: '/notes' },
        ].map((item) => (
          <button
            key={item.label}
            data-sfx="open"
            onClick={() => navigate(item.route)}
            className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-full hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shadow-sm group cursor-pointer"
          >
            <Plus size={16} className="text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </section>

      {/* Quick Stats Row (All 5 archives) */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => navigate(stat.route)}
              className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-5 flex flex-col items-center text-center hover:-translate-y-1 hover:border-[var(--accent-primary)]/50 transition-all duration-300 shadow-sm cursor-pointer"
            >
              <div className={`p-3.5 rounded-xl ${stat.bg} ${stat.color} mb-3`}>
                <Icon size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-[var(--text-primary)] mb-0.5">{stat.count}</h3>
              <p className="text-sm font-medium text-[var(--text-secondary)] mb-0.5">{stat.label}</p>
              <p className="text-[11px] text-[var(--text-muted)] italic font-serif">{stat.subText}</p>
              {typeof stat.progressPct === 'number' && (
                <div className="w-full max-w-[110px] h-1 rounded-full bg-[var(--border-default)] overflow-hidden mt-2">
                  <div
                    className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-500"
                    style={{ width: `${stat.progressPct}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </section>

      {/* Currently Active Shelf */}
      {currentlyActive.length > 0 && (
        <section>
          <h2 className="text-2xl font-serif text-[var(--text-primary)] mb-5 flex items-center gap-3">
            <span className="text-[var(--accent-primary)] text-sm flex items-center"><Play size={14} /></span> Currently Active
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentlyActive.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                onClick={() => navigate(item.route)}
                data-sfx="open"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--accent-primary)]/60 hover:-translate-y-0.5 transition-all cursor-pointer shadow-sm"
              >
                <div className="w-14 h-16 shrink-0 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <CoverImage src={item.cover} alt={item.title} fallbackIcon={item.icon} fallbackText="" iconSize={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-base text-[var(--text-primary)] truncate">{item.title}</h4>
                  <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">{item.sub}</p>
                  <div className="mt-1.5">
                    <StatusBadge status={item.status} type={item.type} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Activity Section */}
      <section>
        <h2 className="text-2xl font-serif text-[var(--text-primary)] mb-5 flex items-center gap-3">
          <span className="text-[var(--accent-primary)] text-sm"><Clock size={14} /></span> Recently Added
        </h2>

        {allItems.length === 0 ? (
          <div className="text-center py-12 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl text-[var(--text-secondary)] italic font-serif">
            Your archive is empty. Start adding memories!
          </div>
        ) : (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl overflow-hidden shadow-sm">
            {allItems.map((item, idx) => {
              const Icon = item.icon;
              const date = item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '';

              return (
                <div
                  key={`${item.itemType}-${item.id || idx}`}
                  onClick={() => navigate(item.route)}
                  data-sfx="open"
                  className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 hover:bg-[var(--bg-elevated)] cursor-pointer transition-colors ${
                    idx !== allItems.length - 1 ? 'border-b border-[var(--border-default)]' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5 flex-grow min-w-0">
                    <div className="p-2 bg-[var(--bg-elevated)] rounded-lg text-[var(--text-muted)] shrink-0">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-[var(--text-primary)] truncate">{item.title || item.name || 'Untitled'}</h4>
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{item.itemType}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-1/3 shrink-0">
                    <StatusBadge status={item.status || 'unknown'} type={item.itemType} />
                    <span className="text-xs text-[var(--text-secondary)] italic font-serif whitespace-nowrap">{date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
