/**
 * @fileoverview Main page for the Rick and Morty API Explorer module (`/api`).
 * Coordinates debounced character search, abortable data fetching, responsive grid
 * rendering, loading/empty/error UI states, and the character detail modal.
 */

import { useCallback, useEffect, useState } from 'react';
import { CharacterDetailModal } from '../components/CharacterDetailModal';
import { PageHeader } from '../components/PageHeader';
import { useDebounce } from '../hooks/useDebounce';
import { fetchCharacters } from '../services/rickAndMortyApi';
import { getStatusConfig } from '../utils/statusStyles';

const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

/**
 * Rick and Morty character explorer view.
 *
 * Responsibilities:
 * - Provides a sticky header with a "Volver al Menú" navigation button and a
 *   debounced search input (3000ms delay) with a quick-clear (`X`) button.
 * - Cancels superseded API requests using `AbortController` to prevent race conditions.
 * - Renders skeleton placeholders during loading, a friendly empty state on zero
 *   matches, an error alert with a retry action on network failures, and a responsive
 *   1-to-4 column character card grid.
 * - Opens `CharacterDetailModal` when a character card is clicked or activated via keyboard.
 *
 * @param {{ onBack?: () => void }} props Optional callback used by the "Volver al Menú" button.
 * @returns {JSX.Element} The rendered API Explorer page.
 */
export function ApiExplorerPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedQuery = useDebounce(searchTerm, 500);

  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const isDebouncing = searchTerm.trim() !== debouncedQuery.trim();

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);

      try {
        const results = await fetchCharacters(debouncedQuery, controller.signal);
        setCharacters(results);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(
          err.message || 'No se pudo conectar con la API de Rick and Morty. Inténtalo de nuevo.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery, retryToken]);

  /** Clears the search input value. */
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  /** Increments the retry token to re-trigger the current character fetch. */
  const handleRetry = () => {
    setRetryToken((prev) => prev + 1);
  };

  /** Closes the character detail modal. Memoized to keep effect dependencies stable. */
  const handleCloseModal = useCallback(() => {
    setSelectedCharacter(null);
  }, []);

  const searchSlot = (
    <div className="w-full lg:w-96">
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>

        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Buscar personaje por nombre (ej. Rick, Morty)..."
          aria-label="Buscar personaje por nombre"
          className="input-control py-2.5 pr-10 pl-10 text-sm"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="Limpiar búsqueda"
            className="absolute inset-y-0 right-2.5 my-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-500/15 hover:text-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="mt-1.5 flex min-h-4 items-center gap-2 text-xs text-slate-400">
        {isDebouncing && (
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            Esperando 500ms para buscar...
          </span>
        )}
        {!isDebouncing && isLoading && (
          <span className="inline-flex items-center gap-1.5 text-blue-400">
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-400 border-t-transparent" />
            Cargando personajes...
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <PageHeader
        title="Rick & Morty Explorer"
        subtitle="Módulo API REST"
        rightSlot={searchSlot}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error ? (
          <div
            role="alert"
            className="mx-auto max-w-lg rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-center"
          >
            <p className="text-base font-semibold text-rose-500">
              Ocurrió un error al cargar los personajes
            </p>
            <p className="mt-2 text-sm" style={{ color: 'var(--error-text)' }}>{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              Reintentar
            </button>
          </div>
        ) : isLoading ? (
          <div
            aria-label="Cargando personajes"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {SKELETON_ITEMS.map((item) => (
              <div
                key={item}
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                className="overflow-hidden rounded-2xl border p-4"
              >
                <div className="aspect-square w-full animate-pulse rounded-xl bg-slate-500/20" />
                <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-slate-500/20" />
                <div className="mt-3 flex items-center justify-between">
                  <div className="h-5 w-20 animate-pulse rounded-full bg-slate-500/20" />
                  <div className="h-4 w-16 animate-pulse rounded bg-slate-500/20" />
                </div>
              </div>
            ))}
          </div>
        ) : characters.length === 0 ? (
          <div
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
            className="mx-auto max-w-md rounded-2xl border p-8 text-center"
          >
            <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              No se encontraron personajes
            </p>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              No hay coincidencias para{' '}
              <span className="font-medium" style={{ color: 'var(--text-primary)' }}>&ldquo;{debouncedQuery}&rdquo;</span>.
              Prueba con otro nombre.
            </p>
            {searchTerm && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="btn btn-secondary mt-5"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {characters.map((character) => {
              const statusConfig = getStatusConfig(character.status);

              return (
                <article
                  key={character.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedCharacter(character)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedCharacter(character);
                    }
                  }}
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                  className="group cursor-pointer overflow-hidden rounded-2xl border p-4 shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="aspect-square overflow-hidden rounded-xl bg-slate-800/40">
                    <img
                      src={character.image}
                      alt={character.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <h2
                      className="truncate text-base font-bold group-hover:text-blue-500"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {character.name}
                    </h2>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusConfig.badgeClass}`}
                      >
                        <span className={`h-2 w-2 rounded-full ${statusConfig.dotClass}`} />
                        {statusConfig.label}
                      </span>

                      <span className="truncate text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {character.species}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <CharacterDetailModal character={selectedCharacter} onClose={handleCloseModal} />
    </div>
  );
}
