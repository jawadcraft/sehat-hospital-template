import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import { Modal } from '../components/common/Modal';
import { DemoNotice } from '../components/common/DemoNotice';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { galleryImages } from '../data/site';
import { assetUrl } from '../utils/assets';

const categories = ['All images', 'Architecture', 'Clinical spaces', 'Healing gardens', 'Hospital life'] as const;

export default function Gallery() {
  const [category, setCategory] = useState<string>('All images');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === 'All images'
        ? galleryImages
        : galleryImages.filter((image) => image.category === category),
    [category],
  );

  const activeImage = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null ? null : (current - 1 + filtered.length) % filtered.length,
        );
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % filtered.length,
        );
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered.length]);

  const go = (direction: number) => {
    setActiveIndex((current) =>
      current === null ? null : (current + direction + filtered.length) % filtered.length,
    );
  };

  return (
    <>
      <Seo
        title="Hospital gallery"
        description="An illustrative photo gallery of the fictional Aurelia Care Hospital: architecture, clinical spaces, healing gardens and hospital life."
        path="/gallery"
        image="/assets/images/hospital/exterior-hero-1200.webp"
        breadcrumbs={[{ name: 'Gallery', path: '/gallery' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: 'Aurelia Care Hospital — illustrative gallery',
          description:
            'AI-generated illustrative images of a fictional hospital facility. Not photographs of a real hospital.',
          disambiguatingDescription:
            'All images are illustrations of a fictional hospital. They do not depict real people or a real facility.',
        }}
      />
      <PageHero
        title="A hospital, imagined in light and quiet."
        lead="Explore the illustrative spaces of Aurelia Care through architectural, clinical and everyday moments. Every image is AI-generated for this fictional facility."
        breadcrumbs={[{ name: 'Gallery', path: '/gallery' }]}
        context="Gallery"
        meta={[
          { label: 'Images', value: `${galleryImages.length} illustrations` },
          { label: 'Categories', value: '4' },
          { label: 'Project', value: 'Fictional demonstration' },
        ]}
        image="/assets/images/hospital/exterior-hero-1200.webp"
        imageAlt="The illustrative exterior of Aurelia Care Hospital with olive trees"
        actions={
          <>
            <Link to="/facilities" className="btn btn--primary">
              Facilities guide
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/about" className="btn btn--secondary">
              About the hospital
            </Link>
          </>
        }
      />

      <section className="inner-section" aria-labelledby="gallery-title">
        <div className="container">
          <div className="gallery-toolbar">
            <div>
              <p className="about-context">Selected views</p>
              <h2 id="gallery-title">Step inside the fiction.</h2>
            </div>
            <div className="gallery-filters" role="group" aria-label="Filter gallery images">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`filter-chip${category === item ? ' is-active' : ''}`}
                  onClick={() => {
                    setCategory(item);
                    setActiveIndex(null);
                  }}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-summary">
            <p className="result-count" aria-live="polite">
              <strong>{filtered.length}</strong> {filtered.length === 1 ? 'image' : 'images'}
              {category !== 'All images' ? ` in ${category}` : ''}
            </p>
            <span className="gallery-hint">
              <Images size={14} aria-hidden="true" />
              Select an image to view it larger
            </span>
          </div>
          <div className="gallery-grid">
            {filtered.map((image, index) => (
              <figure className="gallery-item" key={image.src}>
                <button
                  type="button"
                  className="gallery-item__button"
                  onClick={() => setActiveIndex(index)}
                >
                  <ResponsiveImage
                    src={image.src}
                    alt={image.alt}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
                    className="gallery-item__image"
                  />
                  <span className="gallery-item__overlay">
                    <span className="gallery-item__category">{image.category}</span>
                    <span className="gallery-item__caption">{image.caption}</span>
                  </span>
                </button>
              </figure>
            ))}
          </div>
          <DemoNotice>
            These images were generated for a fictional hospital. They may not represent real
            clinical environments, equipment or people, and should not be used to evaluate a real
            provider.
          </DemoNotice>
        </div>
      </section>

      <AppointmentCTA
        title="A calmer experience, from the first step."
        description="Explore the demonstration booking flow or return to the facilities guide to learn more about the imagined spaces."
      />

      <Modal
        open={activeImage !== null}
        onClose={() => setActiveIndex(null)}
        title="Gallery image"
        hideTitle
        className="lightbox-modal"
      >
        {activeImage ? (
          <div className="lightbox">
            <div className="lightbox__image-wrap">
              <img src={assetUrl(activeImage.src)} alt={activeImage.alt} className="lightbox__image" />
            </div>
            <div className="lightbox__controls">
              <button
                type="button"
                className="icon-button"
                onClick={() => go(-1)}
                aria-label="Previous image"
              >
                <ChevronLeft size={19} aria-hidden="true" />
              </button>
              <div className="lightbox__caption">
                <span>{activeImage.category}</span>
                <p>{activeImage.caption}</p>
                <small>
                  Image {(activeIndex ?? 0) + 1} of {filtered.length} · illustrative only
                </small>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => go(1)}
                aria-label="Next image"
              >
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
