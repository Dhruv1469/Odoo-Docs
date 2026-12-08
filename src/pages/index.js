import { useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { useAllDocsData, useDocsPreferredVersion } from '@docusaurus/plugin-content-docs/client';
import Categories, { StartHere } from '@site/src/data/categories';
import NetworkBackground from '@site/src/components/NetworkBackground';
import styles from './index.module.css';

// The visitor's chosen docs (Nebero or Client, picked in the navbar) decide where every link
// on this page goes and which guides are counted. Falls back to the default (Nebero) docs.
// Generated category index pages (ids starting with "/") are not guides.
function useDocsVersion() {
  const all = useAllDocsData();
  const { preferredVersion } = useDocsPreferredVersion();
  const versions = all.default?.versions ?? [];
  const version =
    versions.find((v) => v.name === preferredVersion?.name) ??
    versions.find((v) => v.isLast) ??
    versions[0];
  const ids = (version?.docs ?? []).map((doc) => doc.id).filter((id) => !id.startsWith('/'));
  // Data files and the homepage write links as /docs/...; re-root them under the chosen version.
  const link = (href) => href.replace(/^\/docs/, version?.path ?? '/docs');
  // A guide is listed only if it exists in the selected docs (the two sets can differ).
  const has = (href) => ids.includes(href.replace(/^\/docs\//, ''));
  return { ids, link, has };
}

function focusSiteSearch() {
  // The real (local, offline) search lives in the navbar on large screens and in the side
  // panel on phones; this bar just hands off to whichever one is available.
  const inputs = Array.from(document.querySelectorAll('.navbar__search-input'));
  const visible = inputs.find((el) => el.offsetParent !== null);
  if (visible) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    visible.focus();
    return;
  }
  const menuButton = document.querySelector('.navbar__toggle');
  if (menuButton) {
    menuButton.click();
    window.setTimeout(() => {
      document.querySelector('.navbar-sidebar .navbar__search-input')?.focus();
    }, 350);
  }
}

function GuideTabs({ countFor, link, has }) {
  const [active, setActive] = useState(0);
  const category = Categories[active];
  return (
    <div className={styles.docCard} aria-label="Guides by module">
      <div className={styles.docBar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={styles.docInner}>
        <div className={styles.crumb}>Browse the guides</div>
        <div className={styles.tabs} role="tablist">
          {Categories.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? styles.tabOn : undefined}
              style={{ '--c': c.accent }}
              onClick={() => setActive(i)}
            >
              {c.tab}
            </button>
          ))}
        </div>
        <ul className={styles.guideList}>
          {category.featured
            .filter((guide) => has(guide.href))
            .slice(0, 5)
            .map((guide) => (
              <li key={guide.href}>
                <Link to={link(guide.href)}>
                  <span>{guide.label}</span>
                  <em aria-hidden="true">›</em>
                </Link>
              </li>
            ))}
        </ul>
        <Link to={link(category.href)} className={styles.more}>
          View all {countFor(category)} {category.title} guides
        </Link>
      </div>
    </div>
  );
}

function ModuleCard({ category, count, link }) {
  const { title, href, description, items, icon: Icon, accent } = category;
  return (
    <article className={styles.card} style={{ '--c': accent }}>
      <Link to={link(href)} className={styles.cover} aria-label={title} />
      <div className={styles.cardTop}>
        <span className={styles.icon}>
          <Icon />
        </span>
        <Heading as="h2" className={styles.cardTitle}>
          {title}
        </Heading>
        <span className={styles.count}>{count} guides</span>
      </div>
      <p>{description}</p>
      {items?.length > 0 && (
        <ul className={styles.topics} aria-label={`${title} topics`}>
          {items.map((item) => (
            <li key={item.href}>
              <Link to={link(item.href)}>{item.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

const STEPS = [
  ['Navigation path', 'Which menus to open.'],
  ['Screenshot', 'What the screen looks like.'],
  ['User action', 'What you do.'],
  ['Expected result', 'What should happen.'],
  ['Business rules', 'Validations that apply.'],
];

function HomeContent() {
  const { ids, link, has } = useDocsVersion();
  const countFor = (category) => ids.filter((id) => id.startsWith(`${category.slug}/`)).length;
  const total = Categories.reduce((sum, c) => sum + countFor(c), 0);

  return (
    <main className={styles.stage}>
      <NetworkBackground />
      <div className={styles.wrap}>
        <div className={styles.hero}>
          <div>
            <span className={styles.pill}>
              <i />
              Nebero Systems&nbsp;· Odoo 19
            </span>
            <Heading as="h1" className={styles.title}>
              Odoo Docs
            </Heading>
            <p className={styles.lead}>
              Clear steps and screenshots for everything you do in our Odoo ERP: payroll,
              attendance, expenses, sales, helpdesk and user access.
            </p>
            <button type="button" className={styles.search} onClick={focusSiteSearch}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M20 20l-3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Search guides, e.g. “payroll”, “quotation”, “PBX”</span>
              <span className={styles.searchBtn}>Search</span>
            </button>
            <div className={styles.try}>
              Popular:
              <Link to={link('/docs/hrms/payroll')}>Payroll</Link>
              <Link to={link('/docs/hrms/attendance')}>Attendance</Link>
              <Link to={link('/docs/helpdesk-support/pbx')}>PBX calls</Link>
              <Link to={link('/docs/administration/access-rights')}>Access rights</Link>
            </div>
          </div>
          <GuideTabs countFor={countFor} link={link} has={has} />
        </div>

        <section className={styles.section} id="modules">
          <div className={styles.sectionHead}>
            <Heading as="h2">Choose a module</Heading>
            <p>
              {total} guides across {Categories.length} modules.
            </p>
          </div>
          <div className={styles.grid}>
            {Categories.map((category) => (
              <ModuleCard
                key={category.href}
                category={category}
                count={countFor(category)}
                link={link}
              />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <Heading as="h2">Start here</Heading>
            <p>One good first guide from each module.</p>
          </div>
          <div className={styles.start}>
            {StartHere.map((guide) => (
              <Link
                key={guide.href}
                to={link(guide.href)}
                className={styles.startCard}
                style={{ '--c': guide.accent }}
              >
                <small>{guide.module}</small>
                <b>{guide.label}</b>
                <span>{guide.text}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <Heading as="h2">Every guide follows the same pattern</Heading>
            <p>So you always know where to look.</p>
          </div>
          <div className={styles.how}>
            {STEPS.map(([label, text]) => (
              <div key={label}>
                <b>{label}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Layout
      title="Odoo Docs"
      description="Step-by-step guides for every module in our Odoo ERP."
      wrapperClassName={styles.homeWrapper}
    >
      <HomeContent />
    </Layout>
  );
}
