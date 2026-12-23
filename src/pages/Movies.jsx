import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Film, Plus, AlertCircle, Filter } from 'lucide-react';
import { useMovies } from '../hooks/useMovies';
import { useFeedback } from '../context/FeedbackContext';
import MovieCard from '../components/movies/MovieCard';
import AddMovieModal from '../components/movies/AddMovieModal';
import MovieDetail from '../components/movies/MovieDetail';
import MovieStats from '../components/movies/MovieStats';
import FilterPills from '../components/shared/FilterPills';
import SearchBar from '../components/shared/SearchBar';
import EmptyState from '../components/shared/EmptyState';
import { CustomSelect } from '../components/shared/CustomSelect';

const STATUS_FILTERS = [
  { value: 'all', label: 'All Movies' },
  { value: 'watching', label: 'Watching' },
  { value: 'watched', label: 'Watched' },
  { value: 'want_to_watch', label: 'Want to Watch' },
  { value: 'rewatching', label: 'Rewatching' },
  { value: 'dropped', label: 'Dropped' }
];

export default function Movies() {
  const { movies, loading, addMovie, updateMovie, deleteMovie, isOwner, activateOwnerMode } = useMovies();
  const { toast } = useFeedback();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showOwnerForm, setShowOwnerForm] = useState(false);
  const [ownerPass, setOwnerPass] = useState('');

  // Deep-link support: /movies?add=1 or /movies?open=<id>
  useEffect(() => {
    if (searchParams.get('add') === '1') {
      setIsAddOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete('add');
      setSearchParams(next, { replace: true });
    }
    const openId = searchParams.get('open');
    if (openId && movies.length > 0) {
      const found = movies.find((m) => m.id === openId);
      if (found) {
        setSelectedMovie(found);
        const next = new URLSearchParams(searchParams);
        next.delete('open');
        setSearchParams(next, { replace: true });
      }
    }
  }, [searchParams, setSearchParams, movies]);

  const filteredMovies = useMemo(() => {
    const list = movies.filter((movie) => {
      const matchesFilter = filter === 'all' || movie.status === filter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        movie.title.toLowerCase().includes(q) ||
        (movie.director && movie.director.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'title_asc': return a.title.localeCompare(b.title);
        case 'rating_desc': return (b.rating || 0) - (a.rating || 0);
        case 'year_desc': return (Number(b.releaseYear) || 0) - (Number(a.releaseYear) || 0);
        case 'runtime_desc': return (Number(b.runtime) || 0) - (Number(a.runtime) || 0);
        case 'date_asc': return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        case 'date_desc':
        default: return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });
  }, [movies, filter, search, sortBy]);

  const handleOwnerSubmit = (e) => {
    e.preventDefault();
    const pass = ownerPass.trim();
    if (pass && (pass.toLowerCase() === 'jaasim' || pass.toLowerCase() === 'owner' || pass === '1')) {
      activateOwnerMode();
      setShowOwnerForm(false);
      setOwnerPass('');
    } else if (pass) {
      toast('Incorrect owner key.', 'error');
    }
  };

  const tmdbKey = (localStorage.getItem('tmdb_api_key') || '').trim();

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-[var(--text-secondary)] font-serif italic">
        Loading stories...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-1 sm:px-4 pb-24">
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--text-primary)] flex items-center gap-3 mb-2">
            <Film className="text-[var(--accent-primary)]" size={38} />
            Movies
          </h1>
          <p className="font-cursive text-2xl text-[var(--text-accent)] pl-12 opacity-90">
            stories witnessed
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="hidden md:flex items-center gap-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm cursor-pointer"
        >
          <Plus size={18} /> Add Movie
        </button>
      </header>

      {!tmdbKey && (
        <div className="mb-6 p-4 bg-[#C4A77D]/10 border border-[#C4A77D]/30 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="text-[#C4A77D] shrink-0 mt-0.5" size={18} />
            <span>TMDB key missing — online movie search is paused (manual entry still works).</span>
          </div>
          <Link
            to="/settings"
            data-sfx="open"
            className="text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
          >
            Add key in Settings →
          </Link>
        </div>
      )}

      <MovieStats movies={movies} />

      <div className="flex flex-col lg:flex-row gap-3 justify-between items-stretch lg:items-center mb-8 bg-[var(--bg-surface)] p-2 rounded-2xl border border-[var(--border-default)] shadow-sm">
        <div className="flex-grow overflow-x-auto scrollbar-none p-1">
          <FilterPills options={STATUS_FILTERS} selected={filter} onChange={setFilter} />
        </div>
        <div className="flex items-center gap-2.5 px-1 lg:px-0">
          <div className="flex-1 lg:w-52">
            <SearchBar value={search} onChange={setSearch} placeholder="Search movies..." />
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Filter size={14} className="text-[var(--text-muted)] hidden sm:block" />
            <CustomSelect
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[var(--bg-base)] text-sm border border-[var(--border-default)] rounded-full py-1.5 px-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
            >
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="title_asc">Title A-Z</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="year_desc">Release Year</option>
              <option value="runtime_desc">Longest Runtime</option>
            </CustomSelect>
          </div>
        </div>
      </div>

      {filteredMovies.length === 0 ? (
        <div className="space-y-4">
          <EmptyState
            icon={Film}
            title={search || filter !== 'all' ? 'No movies found' : 'No movies yet'}
            description={search || filter !== 'all' ? 'Try adjusting your search or filters.' : 'Start tracking the movies you want to watch or have watched.'}
            actionLabel={!search && filter === 'all' ? 'Add Movie' : null}
            onAction={() => setIsAddOpen(true)}
          />
          {!search && !isOwner && (
            <div className="text-center pt-1">
              {!showOwnerForm ? (
                <button
                  type="button"
                  onClick={() => setShowOwnerForm(true)}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors underline cursor-pointer"
                >
                  Owner? Load personal archive
                </button>
              ) : (
                <form onSubmit={handleOwnerSubmit} className="inline-flex items-center gap-2">
                  <input
                    type="password"
                    value={ownerPass}
                    onChange={(e) => setOwnerPass(e.target.value)}
                    placeholder="Owner key"
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-xs outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button type="submit" className="px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer">
                    Load
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={setSelectedMovie} />
          ))}
        </div>
      )}

      {/* Mobile FAB (cleared above fixed bottom nav) */}
      <button
        type="button"
        onClick={() => setIsAddOpen(true)}
        aria-label="Add Movie"
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-[var(--accent-primary)] text-white rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-40 cursor-pointer"
      >
        <Plus size={24} />
      </button>

      <AddMovieModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={addMovie} />

      <MovieDetail
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
        onUpdate={async (id, updates) => {
          const updated = await updateMovie(id, updates);
          if (updated) setSelectedMovie(updated);
        }}
        onDelete={deleteMovie}
      />
    </div>
  );
}
