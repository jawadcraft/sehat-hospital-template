import { Link, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Copy,
  Info,
  Mail,
  Printer,
  UserRound,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import { TableOfContents } from '../components/common/TableOfContents';
import { ArticleCard } from '../components/articles/ArticleCard';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { useToast } from '../context/ToastContext';
import { getArticle, getRelatedArticles } from '../data/articles';
import { hospital } from '../data/site';
import { formatDate } from '../utils/date';
import NotFound from './NotFound';

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;
  const { toast } = useToast();

  if (!article) {
    return <NotFound />;
  }

  const related = getRelatedArticles(article.slug, 3);
  const tocItems = article.sections.map((section) => ({
    id: section.id,
    label: section.heading,
  }));
  const articleUrl = `${hospital.url}/health-library/${article.slug}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      toast({
        tone: 'success',
        title: 'Article link copied',
        message: 'The canonical article URL is on your clipboard.',
      });
    } catch {
      toast({
        tone: 'info',
        title: 'Copy unavailable',
        message: articleUrl,
      });
    }
  };

  const emailLink = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(
    `I thought you might find this Aurelia Care health article useful:\n\n${articleUrl}\n\nThis is educational content from a fictional hospital demonstration.`,
  )}`;

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/health-library/${article.slug}`}
        image={article.image}
        type="article"
        breadcrumbs={[
          { name: 'Health Library', path: '/health-library' },
          { name: article.title, path: `/health-library/${article.slug}` },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          image: `${hospital.url}${article.image}`,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt ?? article.publishedAt,
          articleSection: article.category,
          author: {
            '@type': 'Person',
            name: article.author.name,
            description: `${article.author.role}. Fictional author profile for a website demonstration.`,
          },
          publisher: {
            '@type': 'Organization',
            name: hospital.name,
            url: hospital.url,
            logo: { '@type': 'ImageObject', url: `${hospital.url}/favicon/favicon.svg` },
          },
          mainEntityOfPage: `${hospital.url}/health-library/${article.slug}`,
          isAccessibleForFree: true,
          disambiguatingDescription:
            'Educational content from a fictional hospital demonstration. Not medical advice.',
        }}
      />

      <article className="article-page">
        <header className="article-header">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: 'Health Library', path: '/health-library' },
                { name: article.category, path: `/health-library?category=${encodeURIComponent(article.category)}` },
                { name: article.title, path: `/health-library/${article.slug}` },
              ]}
            />
            <div className="article-header__grid">
              <div className="article-header__copy">
                <p className="article-header__category">{article.category}</p>
                <h1>{article.title}</h1>
                <p className="article-header__excerpt">{article.excerpt}</p>
                <div className="article-header__meta">
                  <span className="article-author-inline">
                    <span className="article-author-inline__avatar" aria-hidden="true">
                      {article.author.initials}
                    </span>
                    <span>
                      <strong>{article.author.name}</strong>
                      <small>{article.author.role}</small>
                    </span>
                  </span>
                  <span className="article-header__meta-item">
                    <CalendarDays size={14} aria-hidden="true" />
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt, { day: 'numeric', month: 'long', year: 'numeric' })}
                    </time>
                  </span>
                  <span className="article-header__meta-item">
                    <Clock size={14} aria-hidden="true" />
                    {article.readingTime} min read
                  </span>
                </div>
              </div>
              <div className="article-header__media plate">
                <ResponsiveImage
                  src={article.image}
                  alt={article.imageAlt}
                  priority
                  sizes="(min-width: 1100px) 42vw, 100vw"
                  className="article-header__image"
                />
                <p className="plate__caption">Illustrative editorial image · not a real patient scene</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container article-layout">
          <aside className="article-aside">
            <div className="article-aside__sticky">
              <TableOfContents items={tocItems} />
              <div className="article-share">
                <p className="toc__title">Share this article</p>
                <div className="article-share__buttons">
                  <button type="button" className="article-share__button" onClick={copyLink}>
                    <Copy size={15} aria-hidden="true" />
                    Copy link
                  </button>
                  <a href={emailLink} className="article-share__button">
                    <Mail size={15} aria-hidden="true" />
                    Email
                  </a>
                  <button type="button" className="article-share__button" onClick={() => window.print()}>
                    <Printer size={15} aria-hidden="true" />
                    Print
                  </button>
                </div>
              </div>
              <div className="article-aside__disclaimer">
                <Info size={15} aria-hidden="true" />
                <p>
                  Educational content only. Not a substitute for professional diagnosis or
                  treatment.
                </p>
              </div>
            </div>
          </aside>

          <div className="article-content">
            <div className="article-keypoints">
              <p className="article-keypoints__title">Key points</p>
              <ul>
                {article.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </div>

            {article.sections.map((section) => (
              <section className="article-section" id={section.id} key={section.id}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="list-checks list-checks--single">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="article-disclaimer">
              <Info size={18} aria-hidden="true" />
              <div>
                <strong>Educational content, not medical advice.</strong>
                <p>
                  This article is general information from a fictional hospital demonstration. It
                  does not account for your personal history and must not be used to diagnose or
                  treat a health problem. If you have concerns, speak with a qualified clinician. If
                  you are seriously unwell, seek urgent help.
                </p>
              </div>
            </div>

            <div className="article-author-card">
              <span className="article-author-card__avatar" aria-hidden="true">
                {article.author.initials || <UserRound size={20} />}
              </span>
              <div>
                <p className="article-author-card__label">About the author</p>
                <h2>{article.author.name}</h2>
                <p>{article.author.role}. This author profile is fictional and illustrative.</p>
              </div>
            </div>

            <Link to="/health-library" className="text-link article-back">
              Back to the health library
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <section className="inner-section inner-section--grey" aria-labelledby="related-articles-title">
          <div className="container">
            <div className="library-section-head">
              <div>
                <p className="about-context">Continue reading</p>
                <h2 id="related-articles-title">Related health guides</h2>
              </div>
              <Link to="/health-library" className="btn btn--secondary btn--small">
                All articles
              </Link>
            </div>
            <div className="article-grid">
              {related.map((item) => (
                <ArticleCard article={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      </article>

      <AppointmentCTA
        title="Want to discuss something you read?"
        description="Book a demonstration appointment with a fictional clinician, or speak with patient support about finding the right starting point."
      />
    </>
  );
}
