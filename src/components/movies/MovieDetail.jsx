import { useState, useEffect } from 'react';
import { Trash2, Edit3, Check, Film } from 'lucide-react';
import Modal from '../shared/Modal';
import { CustomSelect } from '../shared/CustomSelect';
import RatingInput from '../shared/RatingInput';
import StatusBadge from '../shared/StatusBadge';
import GenreTag from '../shared/GenreTag';
import CoverImage from '../shared/CoverImage';
import { useFeedback } from '../../context/FeedbackContext';

export default function MovieDetail({ movie, isOpen, onClose, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const { confirm, toast } = useFeedback();

  useEffect(() => {
    setIsEditing(false);
    setEditForm(movie ? { ...movie } : null);
  }, [movie, isOpen]);

  if (!movie) return null;

  const handleEditClick = () => {
    setEditForm({
      ...movie,
      genresText: Array.isArray(movie.genres) ? movie.genres.join(', ') : '',
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    const { genresText, ...rest } = editForm;
    const cleaned = {
      ...rest,
      title: (rest.title || movie.title).trim(),
      director: (rest.director || '').trim(),
      releaseYear: rest.releaseYear ? Number(rest.releaseYear) || rest.releaseYear : '',
      runtime: rest.runtime ? Number(rest.runtime) || null : null,
      posterUrl: (rest.posterUrl || '').trim(),
      genres: (genresText || '')
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean),
    };
    await onUpdate(movie.id, cleaned);
    setIsEditing(false);
    toast('Movie updated!');
  };

  const handleDelete = async () => {
    const ok = await confirm({
      title: `Delete "${movie.title}"?`,
      message: 'This movie will be permanently removed from your archive.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    await onDelete(movie.id);
    toast(`Removed "${movie.title}".`, 'info');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Movie' : 'Movie Details'} maxWidth="max-w-4xl">
      <div className="relative -mx-6 -mt-6 mb-6 h-56 sm:h-64 overflow-hidden rounded-t-2xl bg-[var(--bg-elevated)]">
        {movie.backdropUrl ? (
          <>
            <img src={movie.backdropUrl} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover blur-sm opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] to-transparent" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-surface)]" />
        )}
        <div className="absolute bottom-0 left-6 flex gap-6 translate-y-1/4">
          <div className="w-28 h-42 sm:w-32 sm:h-48 rounded-lg overflow-hidden shadow-xl border-2 border-[var(--bg-surface)] bg-[var(--bg-surface)]">
            <CoverImage
              src={isEditing ? editForm?.posterUrl : movie.posterUrl}
              alt={movie.title}
              fallbackIcon={Film}
              fallbackText="No Poster"
              iconSize={28}
            />
          </div>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {!isEditing ? (
            <button
              type="button"
              onClick={handleEditClick}
              aria-label="Edit movie"
              className="p-2 bg-[var(--bg-surface)] rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] shadow-sm cursor-pointer"
            >
              <Edit3 size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              aria-label="Save movie"
              className="p-2 bg-[var(--accent-primary)] text-white rounded-full hover:opacity-90 shadow-sm cursor-pointer"
            >
              <Check size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={handleDelete}
            aria-label="Delete movie"
            className="p-2 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 rounded-full hover:bg-red-200 dark:hover:bg-red-900/60 shadow-sm cursor-pointer"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="mt-14 sm:mt-16 px-2">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[var(--text-primary)] mb-1">
              {movie.title}{' '}
              <span className="text-[var(--text-muted)] text-lg sm:text-xl font-sans">
                ({movie.releaseYear || 'N/A'})
              </span>
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Dir. {movie.director || 'Unknown'} • {movie.runtime ? `${movie.runtime} min` : 'Runtime unknown'}
            </p>
          </div>
        </div>

        {isEditing && editForm ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Title</label>
                <input
                  type="text"
                  value={editForm.title || ''}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Director</label>
                <input
                  type="text"
                  value={editForm.director || ''}
                  onChange={(e) => setEditForm({ ...editForm, director: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Release Year</label>
                <input
                  type="number"
                  value={editForm.releaseYear || ''}
                  onChange={(e) => setEditForm({ ...editForm, releaseYear: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Runtime (min)</label>
                <input
                  type="number"
                  min="0"
                  value={editForm.runtime || ''}
                  onChange={(e) => setEditForm({ ...editForm, runtime: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Status</label>
                <CustomSelect
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl"
                >
                  <option value="watching">Watching</option>
                  <option value="watched">Watched</option>
                  <option value="want_to_watch">Want to Watch</option>
                  <option value="rewatching">Rewatching</option>
                  <option value="dropped">Dropped</option>
                </CustomSelect>
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Watch Date</label>
                <input
                  type="date"
                  value={editForm.watchDate || ''}
                  onChange={(e) => setEditForm({ ...editForm, watchDate: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Genres (comma-separated)</label>
                <input
                  type="text"
                  value={editForm.genresText ?? ''}
                  onChange={(e) => setEditForm({ ...editForm, genresText: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                  placeholder="Drama, Sci-Fi"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Poster URL</label>
                <input
                  type="text"
                  value={editForm.posterUrl || ''}
                  onChange={(e) => setEditForm({ ...editForm, posterUrl: e.target.value })}
                  className="w-full p-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl outline-none focus:border-[var(--accent-primary)]"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Rating</label>
              <RatingInput value={editForm.rating} onChange={(val) => setEditForm({ ...editForm, rating: val })} />
            </div>

            <div>
              <label className="block text-xs text-[var(--text-secondary)] mb-1 font-serif italic">Review</label>
              <textarea
                value={editForm.review || ''}
                onChange={(e) => setEditForm({ ...editForm, review: e.target.value })}
                className="w-full p-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl min-h-[96px] outline-none focus:border-[var(--accent-primary)]"
                placeholder="Your thoughts..."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                data-sfx="close"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl border border-[var(--border-default)] text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={movie.status} type="movie" />
              {movie.rating > 0 && (
                <div className="flex items-center gap-1 font-mono text-base bg-[var(--bg-elevated)] px-3 py-1 rounded-xl border border-[var(--border-default)]">
                  <span className="text-[#C4A77D]">★</span> {movie.rating}/10
                </div>
              )}
              {movie.watchDate && (
                <span className="text-sm text-[var(--text-secondary)] font-serif italic">
                  Watched on {new Date(movie.watchDate).toLocaleDateString()}
                </span>
              )}
            </div>

            {movie.genres?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => <GenreTag key={genre} genre={genre} />)}
              </div>
            )}

            {movie.review && (
              <div>
                <h3 className="text-lg font-serif text-[var(--text-primary)] mb-2">Thoughts</h3>
                <div className="p-4 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-default)]">
                  <p className="text-[var(--text-secondary)] whitespace-pre-wrap italic leading-relaxed">
                    "{movie.review}"
                  </p>
                </div>
              </div>
            )}

            {movie.cast?.length > 0 && (
              <div>
                <h3 className="text-lg font-serif text-[var(--text-primary)] mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((c) => (
                    <span key={c} className="text-sm px-3 py-1 bg-[var(--bg-elevated)] rounded-lg text-[var(--text-secondary)]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
