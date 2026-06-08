import { useMemo, useState } from "react";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonPage,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import { chevronForward, close, play } from "ionicons/icons";

import { Movie, movies, PAGE_SIZE } from "../data/movies";

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [newBatchFrom, setNewBatchFrom] = useState<number | null>(null);
  const featuredMovie = useMemo(() => movies[0], []);

  const visibleMovies = useMemo(
    () => movies.slice(0, visibleCount),
    [visibleCount],
  );
  const hasMore = visibleCount < movies.length;

  const handleLoadMore = () => {
    if (isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);

    window.setTimeout(() => {
      setNewBatchFrom(visibleCount);
      setVisibleCount((current) =>
        Math.min(current + PAGE_SIZE, movies.length),
      );
      setIsLoadingMore(false);
    }, 700);
  };

  return (
    <IonPage>
      <IonHeader translucent className="stream-header">
        <IonToolbar>
          <IonTitle>StreamFlix</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="stream-content">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <img
              className="hero-art"
              src={featuredMovie.heroImage}
              alt=""
            />
          </div>
          <div className="hero-overlay">
            <div className="page-shell">
              <IonText color="light">
                <p className="eyebrow">Em alta agora</p>
                <h1>{featuredMovie.title}</h1>
                <p className="hero-meta">
                  {featuredMovie.year} • {featuredMovie.genre} •{" "}
                  {featuredMovie.rating}
                </p>
                <p className="hero-copy">{featuredMovie.shortDescription}</p>
              </IonText>
              <IonButton
                className="hero-button"
                color="danger"
                shape="round"
                onClick={() => setSelectedMovie(featuredMovie)}
              >
                <IonIcon icon={play} slot="start" />
                Ver detalhes
              </IonButton>
            </div>
          </div>
        </section>

        <main className="catalog page-shell">
          <div className="section-heading">
            <h2>Catálogo de filmes</h2>
            <span>
              {visibleMovies.length} de {movies.length} títulos
            </span>
          </div>

          <IonList className="movie-list" lines="none">
            {visibleMovies.map((movie, index) => (
              <IonItem
                key={movie.id}
                button
                detail={false}
                className={`movie-item${newBatchFrom !== null && index >= newBatchFrom
                    ? " movie-item--enter"
                    : ""
                  }`}
                style={
                  newBatchFrom !== null && index >= newBatchFrom
                    ? {
                      animationDelay: `${(index - newBatchFrom) * 70}ms`,
                    }
                    : undefined
                }
                onClick={() => setSelectedMovie(movie)}
              >
                <img
                  className="poster"
                  src={movie.image}
                  alt={`Capa de ${movie.title}`}
                  slot="start"
                />
                <IonLabel>
                  <h3>{movie.title}</h3>
                  <p>
                    {movie.genre} • {movie.year}
                  </p>
                  <p className="description">{movie.shortDescription}</p>
                </IonLabel>
                <IonIcon icon={chevronForward} slot="end" className="arrow" />
              </IonItem>
            ))}
          </IonList>

          {hasMore && (
            <div className="load-more-wrap">
              <IonButton
                className={`load-more-button${isLoadingMore ? " is-loading" : ""
                  }`}
                color="danger"
                fill="outline"
                shape="round"
                expand="block"
                disabled={isLoadingMore}
                onClick={handleLoadMore}
              >
                {isLoadingMore ? (
                  <>
                    <IonSpinner className="load-more-spinner" name="crescent" />
                    Carregando...
                  </>
                ) : (
                  "Carregar mais"
                )}
              </IonButton>
            </div>
          )}
        </main>

        <IonModal
          className="movie-detail-modal"
          isOpen={Boolean(selectedMovie)}
          onDidDismiss={() => setSelectedMovie(null)}
        >
          {selectedMovie && (
            <div className="detail-modal-shell">
              <IonCard className="detail-card">
                <IonButton
                  fill="clear"
                  color="light"
                  className="close-button"
                  onClick={() => setSelectedMovie(null)}
                >
                  <IonIcon icon={close} slot="icon-only" />
                </IonButton>

                <IonImg
                  src={selectedMovie.image}
                  alt={`Capa de ${selectedMovie.title}`}
                />
                <IonCardHeader className="detail-card-header">
                  <IonCardSubtitle>
                    {selectedMovie.genre} • {selectedMovie.year}
                  </IonCardSubtitle>
                  <IonCardTitle>{selectedMovie.title}</IonCardTitle>
                  <div className="chips">
                    <IonChip color="danger">{selectedMovie.rating}</IonChip>
                    <IonChip>{selectedMovie.duration}</IonChip>
                  </div>
                </IonCardHeader>
                <IonCardContent className="detail-card-content">
                  <p>{selectedMovie.synopsis}</p>
                  <IonButton
                    expand="block"
                    color="danger"
                    onClick={() => setSelectedMovie(null)}
                  >
                    Voltar ao catálogo
                  </IonButton>
                </IonCardContent>
              </IonCard>
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
}
