import { Link } from 'react-router-dom';
import { Clock, Quote } from 'lucide-react';
import type { Article, Testimonial } from '../../types';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { formatDateShort } from '../../utils/date';

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`article-card${featured ? ' article-card--featured' : ''}`}>
      <Link to={`/health-library/${article.slug}`} className="article-card__media" tabIndex={-1} aria-hidden="true">
        <ResponsiveImage
          src={article.image}
          alt={article.imageAlt}
          sizes={featured ? '(min-width: 1024px) 46vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'}
          className="article-card__image"
        />
      </Link>
      <div className="article-card__body">
        <p className="article-card__category">{article.category}</p>
        <h3 className="article-card__title">
          <Link to={`/health-library/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="article-card__excerpt">{article.excerpt}</p>
        <div className="article-card__meta">
          <span>{article.author.name}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatDateShort(article.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <span className="article-card__reading">
            <Clock size={13} aria-hidden="true" />
            {article.readingTime} min read
          </span>
        </div>
      </div>
    </article>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="testimonial-card">
      <Quote className="testimonial-card__quote" size={26} strokeWidth={1.2} aria-hidden="true" />
      <blockquote>
        <p>{testimonial.quote}</p>
      </blockquote>
      <footer>
        <p className="testimonial-card__name">{testimonial.name}</p>
        <p className="testimonial-card__context">{testimonial.context}</p>
        <span className="tag tag--demo">Sample story</span>
      </footer>
    </article>
  );
}
