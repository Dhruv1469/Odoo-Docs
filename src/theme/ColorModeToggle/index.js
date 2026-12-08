/**
 * Swizzled from @docusaurus/theme-classic.
 *
 * Three states, shown as the knob position: light (sun, left), system (half sun / half
 * moon, centre) and dark (moon, right). Clicking cycles light -> system -> dark -> light, so
 * every click changes what you see. Rendered as a small animated scene: a sun-over-hills knob by
 * day, a crescent moon over twinkling stars by night, and a day/night split in system mode.
 * All motion is pure CSS, driven off the `data-theme` attribute Docusaurus
 * already sets on <html>, so it needs no extra JS and respects
 * prefers-reduced-motion globally (see src/css/custom.css).
 */
import React from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

function getNextColorMode(colorMode, respectPrefersColorScheme) {
  if (respectPrefersColorScheme) {
    // System mode cycling: null -> light -> dark -> null
    switch (colorMode) {
      case null:
        return 'light';
      case 'light':
        return 'dark';
      case 'dark':
        return null;
      default:
        throw new Error(`unexpected color mode ${colorMode}`);
    }
  }
  // respectPrefersColorScheme is false: direct light <-> dark toggle
  return colorMode === 'dark' ? 'light' : 'dark';
}

function getColorModeLabel(colorMode) {
  switch (colorMode) {
    case null:
      return translate({
        message: 'system mode',
        id: 'theme.colorToggle.ariaLabel.mode.system',
        description: 'The name for the system color mode',
      });
    case 'light':
      return translate({
        message: 'light mode',
        id: 'theme.colorToggle.ariaLabel.mode.light',
        description: 'The name for the light color mode',
      });
    case 'dark':
      return translate({
        message: 'dark mode',
        id: 'theme.colorToggle.ariaLabel.mode.dark',
        description: 'The name for the dark color mode',
      });
    default:
      throw new Error(`unexpected color mode ${colorMode}`);
  }
}

function getColorModeAriaLabel(colorMode) {
  return translate(
    {
      message: 'Switch between dark and light mode (currently {mode})',
      id: 'theme.colorToggle.ariaLabel',
      description: 'The ARIA label for the color mode toggle',
    },
    { mode: getColorModeLabel(colorMode) }
  );
}

function ColorModeToggle({
  className,
  buttonClassName,
  respectPrefersColorScheme,
  value,
  onChange,
}) {
  const isBrowser = useIsBrowser();
  return (
    <div className={clsx(styles.toggle, className)}>
      <button
        className={clsx(
          'clean-btn',
          styles.toggleButton,
          !isBrowser && styles.toggleButtonDisabled,
          value === null && styles.systemMode,
          buttonClassName
        )}
        type="button"
        onClick={() => onChange(getNextColorMode(value, respectPrefersColorScheme))}
        disabled={!isBrowser}
        title={getColorModeLabel(value)}
        aria-label={getColorModeAriaLabel(value)}
      >
        <span className={styles.scene} aria-hidden="true">
          <span className={styles.cloud} />
          <span className={clsx(styles.hill, styles.hillOne)} />
          <span className={clsx(styles.hill, styles.hillTwo)} />
          <span className={styles.stars}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className={styles.knob} />
        </span>
      </button>
    </div>
  );
}

export default React.memo(ColorModeToggle);
