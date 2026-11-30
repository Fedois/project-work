import { Star, BookOpen } from 'lucide-react';
import { Link } from "react-router-dom";
import type { Book } from '../../types/books';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '../../types/books';
import Book3D from '../../components/Book3D';
import styles from './BookCard.module.css';

interface BookCardProps {
  book: Book;
  variant?: 'featured' | 'catalog';
}

export default function BookCard({ book, variant = 'catalog' }: BookCardProps) {
  const catColor = CATEGORY_COLORS[book.category] || CATEGORY_COLORS.OTHER;

  return (
    <Link to={`/books/${book.id}`} className={styles.cardLink}>
      <article
        className={`${styles.card} ${styles[variant]}`}
        aria-label={`${book.title} di ${book.author}`}
      >
        {/* ── Realistic 3D Book Cover Stage ────────────────── */}
        <div className={styles.coverWrapper}>
          <Book3D book={book} variant={variant} />

          {/* Availability badge */}
          <div className={`${styles.availBadge} ${book.quantity > 0 ? styles.availYes : styles.availNo}`}>
            {book.quantity > 0 ? 'Disponibile' : 'Non disponibile'}
          </div>
        </div>

        {/* ── Info ─────────────────── */}
        <div className={styles.info}>
          {/* Category chip */}
          <span
            className={styles.categoryChip}
            style={{
              background: catColor.bg,
              color: catColor.text,
              border: `1px solid ${catColor.border}`,
            }}
          >
            {CATEGORY_LABELS[book.category]}
          </span>

          <h3 className={styles.title}>{book.title}</h3>
          <p className={styles.author}>{book.author}</p>

          {/* Rating */}
          <div className={styles.rating} aria-label={`Valutazione: ${book.rating} su 5`}>
            <Star size={12} fill="currentColor" />
            <span>{book.rating ? book.rating.toFixed(1) : '5.0'}</span>
            <span className={styles.ratingDot}>·</span>
            {book.pages && <span className={styles.pages}>{book.pages} pag.</span>}
          </div>

          {/* CTA */}
          <button className={styles.ctaBtn} aria-label={`Prenota ${book.title}`}>
            <BookOpen size={14} />
            <span>Prenota ora</span>
          </button>
        </div>
      </article>
    </Link>
  );
}
