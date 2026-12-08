import OriginalPrimaryMenu from '@theme-original/Navbar/MobileSidebar/PrimaryMenu';
import SearchBar from '@theme/SearchBar';
import styles from './styles.module.css';

// On phones the top bar is kept clean (logo + menu button) and everything else lives in the
// side panel: search first, then the navbar items (Docs, the Nebero | Client picker). The
// light/dark toggle is in the panel's header. This wraps the stock menu instead of replacing it,
// so new navbar items added in docusaurus.config.js appear here automatically.
export default function PrimaryMenu(props) {
  return (
    <>
      <div className={styles.search}>
        <SearchBar />
      </div>
      <OriginalPrimaryMenu {...props} />
    </>
  );
}
