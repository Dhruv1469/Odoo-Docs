import { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

// Click-to-zoom for screenshots in doc pages. Doc images are capped at 75vh (see custom.css),
// which makes UI screenshots hard to read; this opens the full-size image in a lightbox.
//
// One document-level click listener (event delegation) means it keeps working across
// client-side route changes without re-attaching anything, and needs no extra dependency.
export default function ImageZoom() {
  const [image, setImage] = useState(null);
  const closeButton = useRef(null);

  useEffect(() => {
    function handleClick(event) {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (!target.closest('.theme-doc-markdown')) return;
      // A linked image should follow its link, not open the lightbox.
      if (target.closest('a')) return;
      setImage({ src: target.currentSrc || target.src, alt: target.alt });
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if (!image) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setImage(null);
      } else if (event.key === 'Tab') {
        // The close button is the only focusable element; keep focus inside the dialog.
        event.preventDefault();
        closeButton.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [image]);

  if (!image) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || 'Enlarged screenshot'}
      onClick={() => setImage(null)}
    >
      <button
        ref={closeButton}
        type="button"
        className={styles.close}
        aria-label="Close enlarged image"
        onClick={() => setImage(null)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <img className={styles.image} src={image.src} alt={image.alt} />
      {image.alt && <p className={styles.caption}>{image.alt}</p>}
    </div>
  );
}
