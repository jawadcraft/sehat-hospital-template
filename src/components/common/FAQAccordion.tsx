import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { FAQ } from '../../types';

interface FAQAccordionProps {
  items: FAQ[];
  idPrefix?: string;
  defaultOpen?: number | null;
  allowMultiple?: boolean;
}

export function FAQAccordion({
  items,
  idPrefix = 'faq',
  defaultOpen = 0,
  allowMultiple = false,
}: FAQAccordionProps) {
  const reducedMotion = useReducedMotion();
  const [openItems, setOpenItems] = useState<string[]>(
    defaultOpen !== null && items[defaultOpen] ? [`${idPrefix}-${defaultOpen}`] : [],
  );

  const toggle = (id: string) => {
    setOpenItems((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const id = `${idPrefix}-${index}`;
        const open = openItems.includes(id);
        return (
          <div className={`faq-item${open ? ' is-open' : ''}`} key={id}>
            <h3 className="faq-item__heading">
              <button
                type="button"
                className="faq-item__trigger"
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                id={`${id}-trigger`}
                onClick={() => toggle(id)}
              >
                <span>{item.question}</span>
                <span className="faq-item__icon" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-trigger`}
                  initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="faq-item__panel"
                >
                  <p>{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
