import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.warning}>⚠️ Do not go outside after dark</p>

        <img src="/img/characters/town.webp" width="300"/>

        <Heading as="h1" className={styles.title}>
          {siteConfig.title}
        </Heading>

        <p className={styles.subtitle}>{siteConfig.tagline}</p>

        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            Enter Fromville →
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/characters">
            Meet the Residents
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomeCards() {
  return (
    <section className={styles.cardsSection}>
      <div className="container">
        <div className={styles.cardGrid}>
          <div className={styles.card}>
            <h2>🏠 Choose Your Side</h2>
            <p>Compare life in the Town and Colony House before deciding where you belong.</p>
            <Link to="/docs/residence">View residence guide →</Link>
          </div>

          <div className={styles.card}>
            <h2>🌙 Survival Rules</h2>
            <p>Learn the most important rules every newcomer must follow to survive the night.</p>
            <Link to="/docs/rules">Read survival rules →</Link>
          </div>

          <div className={styles.card}>
            <h2>👥 Characters</h2>
            <p>Meet Boyd, Tabitha, Victor, Jade, Kenny, and the other trapped residents.</p>
            <Link to="/docs/characters">Meet characters →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="A Guide to Fromville"
      description="A mini documentation website about Fromville, its residents, and survival rules.">
      <HomepageHeader />
      <main>
        <HomeCards />
      </main>
    </Layout>
  );
}