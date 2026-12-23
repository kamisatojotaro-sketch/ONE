import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tv, Plus, Search, Filter } from 'lucide-react';
import { useAnime } from '../hooks/useAnime';
import { useFeedback } from '../context/FeedbackContext';
import AnimeCard from '../components/anime/AnimeCard';
import AddAnimeModal from '../components/anime/AddAnimeModal';
import AnimeDetail from '../components/anime/AnimeDetail';
import AnimeStats from '../components/anime/AnimeStats';
import { CustomSelect } from '../components/shared/CustomSelect';

const FILTER_TABS = ['All', 'Watching', 'Completed', 'Plan to Watch', 'On Hold', 'Dropped'];

export default function Anime() {
  const { animeList, loading, addAnime, updateAnime, deleteAnime } = useAnime();
  const { toast } = useFeedback();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('updated_desc');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAnime, setSelectedAnime] = useState(null);

  // Deep-link support: /anime?add=1 or /anime?open=<id>
  useEffect(() => {
    if (searchParams.get('add') === '1') {
      setIsAddModalOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete('add');
      setSearchParams(next, { replace: true });
    }
    const openId = searchParams.get('open');
    if (openId && animeList.length > 0) {
      const found = animeList.find((a) => a.id === openId);
      if (found) {
        setSelectedAnime(found);
        const next = new URLSearchParams(searchParams);
        next.delete('open');
        setSearchParams(next, { replace: true });
      }
    }
  }, [searchParams, setSearchParams, animeList]);

  const filteredAnime = useMemo(() => {
    const list = animeList.filter((anime) => {
      const tabMatch =
        activeTab === 'All' ||
        (activeTab === 'Plan to Watch' && anime.status === 'plan_to_watch') ||
        (activeTab === 'On Hold' && anime.status === 'on_hold') ||
        activeTab.toLowerCase() === (anime.status || '').toLowerCase();

      const q = searchQuery.toLowerCase();
      const searchMatch =
        !q ||
        anime.title.toLowerCase().includes(q) ||
        (anime.titleJapanese && anime.titleJapanese.toLowerCase().includes(q));

      return tabMatch && searchMatch;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'title_asc': return a.title.localeCompare(b.title);
        case 'rating_desc': return (b.rating || 0) - (a.rating || 0);
        case 'eps_desc': return (b.episodesWatched || 0) - (a.episodesWatched || 0);
        case 'date_desc': return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        case 'updated_desc':
        default: return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
    });
  }, [animeList, activeTab, searchQuery, sortBy]);

  const handleIncrementEp = async (anime) => {
    const nextEp = (Number(anime.episodesWatched) || 0) + 1;
    const total = Number(anime.totalEpisodes) || 0;
    const cappedEp = total > 0 ? Math.min(total, nextEp) : nextEp;
    const nextStatus = total > 0 && cappedEp >= total ? 'completed' : anime.status;
    await updateAnime(anime.id, { episodesWatched: cappedEp, status: nextStatus });
    if (total > 0 && cappedEp >= total) {
      toast(`Completed "${anime.title}"!`);
    } else {
      toast(`${anime.title}: Ep ${cappedEp}${total ? `/${total}` : ''}`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-[var(--text-muted)] font-serif italic">
        Loading your collection softly...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-24">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--text-primary)] flex items-center gap-3 mb-2">
            <Tv className="text-[var(--accent-primary)]" size={38} />
            Anime
          </h1>
          <p className="font-cursive text-2xl text-[var(--text-accent)] pl-12 opacity-90">
            softly watched
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="hidden md:flex items-center gap-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm cursor-pointer"
        >
          <Plus size={18} /> Add Anime
        </button>
      </header>

      <AnimeStats animeList={animeList} />

      {/* Unified Controls Bar */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-8 bg-[var(--bg-surface)] p-2 rounded-2xl border border-[var(--border-default)] shadow-sm">
        <div className="flex overflow-x-auto w-full lg:w-auto gap-1 scrollbar-none p-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto px-2 lg:px-0">
          <div className="relative flex-1 lg:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--bg-base)] text-sm border border-[var(--border-default)] rounded-full py-1.5 pl-9 pr-4 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Filter size={14} className="text-[var(--text-muted)] hidden sm:block" />
            <CustomSelect
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[var(--bg-base)] text-sm border border-[var(--border-default)] rounded-full py-1.5 px-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
            >
              <option value="updated_desc">Recently Updated</option>
              <option value="date_desc">Newest Added</option>
              <option value="title_asc">Title A-Z</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="eps_desc">Most Episodes</option>
            </CustomSelect>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredAnime.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAnime.map((anime) => (
            <AnimeCard
              key={anime.id}
              anime={anime}
              onClick={() => setSelectedAnime(anime)}
              onIncrementEp={handleIncrementEp}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl border-dashed">
          <Tv size={48} className="text-[var(--text-muted)] mb-4 opacity-50" />
          <h3 className="font-serif text-xl text-[var(--text-primary)] mb-2">No anime found</h3>
          <p className="text-[var(--text-secondary)] mb-6">
            {searchQuery || activeTab !== 'All'
              ? 'Try adjusting your filters or search terms.'
              : 'Your anime list is empty. Let’s add your first series.'}
          </p>
          {searchQuery || activeTab !== 'All' ? (
            <button
              type="button"
              onClick={() => { setActiveTab('All'); setSearchQuery(''); }}
              className="text-[var(--accent-primary)] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[var(--accent-primary)] text-white px-6 py-2 rounded-full shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              Add your first anime
            </button>
          )}
        </div>
      )}

      {/* Mobile FAB (cleared above fixed bottom nav) */}
      <button
        type="button"
        onClick={() => setIsAddModalOpen(true)}
        aria-label="Add Anime"
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-[var(--accent-primary)] text-white rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-all z-40 cursor-pointer"
      >
        <Plus size={24} />
      </button>

      {/* Modals */}
      <AddAnimeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={addAnime} />

      <AnimeDetail
        anime={selectedAnime}
        onClose={() => setSelectedAnime(null)}
        onUpdate={async (id, data) => {
          const updated = await updateAnime(id, data);
          setSelectedAnime(updated);
        }}
        onDelete={async (id) => {
          await deleteAnime(id);
          setSelectedAnime(null);
        }}
      />
    </div>
  );
}
