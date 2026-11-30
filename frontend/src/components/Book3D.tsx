import type { Book } from '../types/books';
import { COVER_GRADIENTS } from '../types/books';
import styles from './Book3D.module.css';

export interface Book3DProps {
  book: Pick<Book, 'title' | 'author' | 'category' | 'coverImagePath'>;
  variant?: 'compact' | 'catalog' | 'featured' | 'detail';
  className?: string;
}

export default function Book3D({ book, variant = 'catalog', className = '' }: Book3DProps) {
  const gradient = COVER_GRADIENTS[book.category] || COVER_GRADIENTS.OTHER;

  return (
    <div className={`${styles.coverContainer} ${styles[variant]} ${className}`}>
      <div
        className={styles.book3DWrapper}
        style={{ background: gradient }}
        aria-label={`Copertina del libro ${book.title}`}
      >
        {/* Book spine lighting */}
        <div className={styles.bookSpineHighlight} />

        {/* Silk Ribbon Bookmark */}
        <div className={styles.silkBookmark} />

        {/* Decorative radial pattern */}
        <div className={styles.coverPattern} />

        {book.coverImagePath ? (
          <img
            className={styles.bookCoverArtwork}
            src={book.coverImagePath}
            alt={`Copertina di ${book.title}`}
          />
        ) : (
          <>
            {/* Header tag on cover */}
            <div className={styles.coverHeaderDecor}>
              <span className={styles.coverBrandTag}>Hubiblio<br></br>Editions</span>
            </div>

            {/* Title & Author on Cover */}
            <div className={styles.coverBodyContent}>
              <h3 className={styles.coverTitle}>{book.title}</h3>
              <p className={styles.coverAuthor}>{book.author}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
