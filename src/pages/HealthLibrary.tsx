import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, SearchX } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SearchBar } from '../components/common/SearchBar';
import { ArticleCard } from '../components/articles/ArticleCard';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { NewsletterForm } from '../components/common/NewsletterForm';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import {
  articleCategories,
  articles,
  featuredArticles,
  latestArticles,
} from '../data/articles';
import { formatDateShort } from '../utils/date';

const PAGE_SIZE = 6;
const popularTopics = [
  'blood pressure',
  'sleep',
  'menopause',
  'childhood fever',
  'nutrition',
  'anxiety',
];

export default function HealthLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? 'All topics');
  const [page, setPage] = useState(Number(searchParams.get('page') ?? '1') || 1);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category !== 'All topics') next.set('category', category);
    if (page > 1) next.set('page', String(page));
    setSearchParams(next, { replace: true });
  }, [query, category, page, setSearchParams]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return latestArticles.filter((article) => {
      if (category !== 'All topics' && article.category !== category) return false;
      if (!q) return true;
      return [
        article.title,
        article.excerpt,
        article.category,
        article.author.name,
        ...article.sections.map((section) => section.heading),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, deferredQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const featured = featuredArticles.slice(0, 3);
  const spotlight = featured[0];
  const sideFeatures = featured.slice(1);
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    articles.forEach((article) => {
      map.set(article.category, (map.get(article.category) ?? 0) + 1);
    });
    return map;
  }, []);

  const clear = () => {
    setQuery('');
    setCategory('All topics');
    setPage(1);
  };

  const chooseTopic = (topic: string) => {
    setQuery(topic);
    setCategory('All topics');
    setPage(1);
    document.getElementById('library-directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title="Health library"
        description="Plain-language health education from the fictional Aurelia Care team: heart health, mental health, nutrition, women's and children's health, fitness and preventive care."
        path="/health-library"
        image="/assets/images/health-library/general-wellness-1200.webp"
        breadcrumbs={[{ name: 'Health Library', path: '/health-library' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Aurelia Care Health Library',
          description:
            'Illustrative health education articles from a fictional hospital team, created for a website demonstration.',
          disambiguatingDescription:
            'Fictional and educational content only. Not individual medical advice.',
        }}
      />
      <PageHero
        title="Health information, worth your time."
        lead="Plain-language guides on the questions people actually ask — written for the fictional Aurelia team, reviewed for clarity, and never a substitute for individual medical advice."
        breadcrumbs={[{ name: 'Health Library', path: '/health-library' }]}
        context="Health library"
        meta={[
          { label: 'Articles', value: `${articles.length} educational guides` },
          { label: 'Topics', value: String(articleCategories.length) },
          { label: 'Reading time', value: '6–7 minutes' },
        ]}
        image="/assets/images/health-library/general-wellness-1200.webp"
        imageAlt="A calm morning scene with water, fruit and walking shoes by a sunlit window"
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              Book an appointment
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/patient-guide" className="btn btn--secondary">
              Patient guide
            </Link>
          </>
        }
      />

      <section className="inner-section" aria-labelledby="featured-articles-title">
        <div className="container">
          <div className="library-section-head">
            <div>
              <p className="about-context">Featured this month</p>
              <h2 id="featured-articles-title">Start with the questions that matter.</h2>
            </div>
            <p>
              Each article is clearly labelled educational content. It does not diagnose, treat or
              replace a conversation with a qualified clinician.
            </p>
          </div>
          {spotlight ? (
            <div className="library-featured">
              <article className="library-spotlight">
                <Link to={`/health-library/${spotlight.slug}`} className="library-spotlight__media">
                  <ResponsiveImage
                    src={spotlight.image}
                    alt={spotlight.imageAlt}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="library-spotlight__image"
                  />
                </Link>
                <div className="library-spotlight__body">
                  <p className="library-spotlight__category">{spotlight.category}</p>
                  <h3>
                    <Link to={`/health-library/${spotlight.slug}`}>{spotlight.title}</Link>
                  </h3>
                  <p className="library-spotlight__excerpt">{spotlight.excerpt}</p>
                  <div className="library-spotlight__meta">
                    <span>{spotlight.author.name}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={spotlight.publishedAt}>
                      {formatDateShort(spotlight.publishedAt)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <Clock size={13} aria-hidden="true" />
                    {spotlight.readingTime} min read
                  </div>
                  <Link to={`/health-library/${spotlight.slug}`} className="btn btn--secondary btn--small">
                    Read the guide
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
              <div className="library-side-features">
                {sideFeatures.map((article) => (
                  <article key={article.slug} className="library-side-feature">
                    <Link to={`/health-library/${article.slug}`} className="library-side-feature__media">
                      <ResponsiveImage
                        src={article.image}
                        alt={article.imageAlt}
                        sizes="150px"
                        className="library-side-feature__image"
                        width={150}
                        height={100}
                      />
                    </Link>
                    <div>
                      <p className="library-side-feature__category">{article.category}</p>
                      <h3>
                        <Link to={`/health-library/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="library-side-feature__meta">
                        {article.readingTime} min read · {article.author.name}
                      </p>
                    </div>
                  </article>
                ))}
                <div className="library-topics">
                  <p className="library-topics__title">Popular topics</p>
                  <div className="filter-chips">
                    {popularTopics.map((topic) => (
                      <button
                        type="button"
                        key={topic}
                        className="filter-chip"
                        onClick={() => chooseTopic(topic)}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="inner-section inner-section--grey" id="library-directory" aria-labelledby="library-directory-title">
        <div className="container">
          <div className="library-filter">
            <SearchBar
              id="library-search"
              value={query}
              onChange={(value) => {
                setQuery(value);
                setPage(1);
              }}
              placeholder="Search articles, topics or authors"
              label="Search the health library"
            />
            <div className="library-categories" role="group" aria-label="Filter articles by topic">
              <button
                type="button"
                className={`filter-chip${category === 'All topics' ? ' is-active' : ''}`}
                onClick={() => {
                  setCategory('All topics');
                  setPage(1);
                }}
                aria-pressed={category === 'All topics'}
              >
                All topics <span className="filter-chip__count">{articles.length}</span>
              </button>
              {articleCategories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`filter-chip${category === item ? ' is-active' : ''}`}
                  onClick={() => {
                    setCategory(item);
                    setPage(1);
                  }}
                  aria-pressed={category === item}
                >
                  {item}
                  <span className="filter-chip__count">{counts.get(item) ?? 0}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-summary">
            <p className="result-count" id="library-directory-title" aria-live="polite">
              <strong>{filtered.length}</strong> of {articles.length} articles
              {category !== 'All topics' ? ` in ${category}` : ''}
              {query.trim() ? ` matching “${query.trim()}”` : ''}
            </p>
            {query || category !== 'All topics' ? (
              <button type="button" className="text-button" onClick={clear}>
                Clear filters
              </button>
            ) : null}
          </div>
          {pageItems.length > 0 ? (
            <>
              <div className="article-grid">
                {pageItems.map((article) => (
                  <ArticleCard article={article} key={article.slug} />
                ))}
              </div>
              <Pagination
                page={currentPage}
                totalPages={totalPages}
                onChange={(nextPage) => {
                  setPage(nextPage);
                  document
                    .getElementById('library-directory')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                label="Health library pagination"
              />
            </>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No articles match that search"
              description="Try a broader health topic, check the spelling, or clear the topic filter to browse all guides."
              actionLabel="Clear filters"
              onAction={clear}
            />
          )}
          <p className="section-fineprint">
            All health content is general education for a fictional hospital. It is not reviewed or
            endorsed by a real medical body and should not replace professional diagnosis or
            treatment.
          </p>
        </div>
      </section>

      <section className="library-newsletter">
        <div className="container library-newsletter__inner">
          <div>
            <p className="about-context">Stay curious, not anxious</p>
            <h2>Health notes, without the noise.</h2>
            <p>
              An occasional demonstration email with new articles. No real emails are sent, and no
              address leaves this browser.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <section className="inner-section inner-section--mint library-about">
        <div className="container library-about__inner">
          <div>
            <p className="about-context">About this library</p>
            <h2>Written to inform, never to diagnose.</h2>
          </div>
          <div>
            <p>
              Articles are written in plain language and focus on what is known, what is uncertain
              and when to seek help. They are reviewed for readability against fictional editorial
              standards.
            </p>
            <p>
              If a topic raises a concern about your own health, speak with a qualified clinician.
              If you are seriously unwell, seek urgent help rather than reading further.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
