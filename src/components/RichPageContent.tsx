import { ArrowUpRight, AlertTriangle, Info } from 'lucide-react';
import { ContentBlock, PageSection } from '../data/types';

interface RichPageContentProps {
  sections: PageSection[];
  onNavigate: (slug: string) => void;
}

function renderBlock(
  block: ContentBlock,
  idx: number,
  onNavigate: (slug: string) => void
) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="text-[15.5px] leading-[1.75] text-stone-700">
          {block.text}
        </p>
      );

    case 'subheading':
      return (
        <h3
          key={idx}
          className="pt-2 font-display text-base font-semibold text-[#111315]"
        >
          {block.text}
        </h3>
      );

    case 'list':
      return (
        <ul key={idx} className="space-y-3 pl-5 list-disc marker:text-stone-400">
          {block.items.map((item, i) => (
            <li key={i} className="text-[15.5px] leading-[1.7] text-stone-700 pl-1">
              {item.lead ? (
                <strong className="font-semibold text-[#111315]">
                  {item.lead}:{' '}
                </strong>
              ) : null}
              <span>{item.text}</span>
              {item.linkSlug ? (
                <>
                  {' '}
                  <a
                    href={item.linkSlug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.linkSlug!);
                    }}
                    className="inline-flex items-center gap-0.5 font-medium text-blue-700 underline decoration-blue-700/30 underline-offset-4 hover:decoration-blue-700"
                  >
                    <span>{item.linkLabel || 'Lihat detail'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      );

    case 'ordered-list':
      return (
        <ol
          key={idx}
          className="space-y-3 pl-5 list-decimal marker:font-mono marker:text-xs marker:font-medium marker:text-stone-500"
        >
          {block.items.map((item, i) => (
            <li key={i} className="text-[15.5px] leading-[1.7] text-stone-700 pl-1.5">
              {item.lead ? (
                <strong className="font-semibold text-[#111315]">
                  {item.lead}:{' '}
                </strong>
              ) : null}
              <span>{item.text}</span>
              {item.linkSlug ? (
                <>
                  {' '}
                  <a
                    href={item.linkSlug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.linkSlug!);
                    }}
                    className="inline-flex items-center gap-0.5 font-medium text-blue-700 underline decoration-blue-700/30 underline-offset-4 hover:decoration-blue-700"
                  >
                    <span>{item.linkLabel || 'Lihat detail'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              ) : null}
            </li>
          ))}
        </ol>
      );

    case 'callout': {
      const isWarning = block.tone === 'warning';
      return (
        <div
          key={idx}
          className={`rounded-xl border p-5 ${
            isWarning
              ? 'border-amber-300 bg-amber-50/70 text-stone-800'
              : 'border-stone-200 bg-stone-100/70 text-stone-800'
          }`}
        >
          <div className="flex items-start gap-3">
            {isWarning ? (
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
            ) : (
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-blue-700"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1.5">
              {block.title ? (
                <p className="font-display text-sm font-semibold text-[#111315]">
                  {block.title}
                </p>
              ) : null}
              <p className="text-sm leading-relaxed text-stone-700">{block.text}</p>
            </div>
          </div>
        </div>
      );
    }

    case 'key-value':
      return (
        <dl
          key={idx}
          className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white"
        >
          {block.rows.map((row, i) => (
            <div
              key={i}
              className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <dt className="text-sm font-medium text-stone-600">{row.label}</dt>
              <dd className="text-sm font-semibold text-[#111315] sm:text-right">
                <span>{row.value}</span>
                {row.note ? (
                  <span className="mt-0.5 block text-xs font-normal text-stone-500">
                    {row.note}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      );

    case 'link-grid':
      return (
        <div key={idx} className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <a
              key={i}
              href={item.slug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.slug);
              }}
              className="group flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 transition-colors duration-150 hover:border-blue-700/50 hover:bg-stone-50/80"
            >
              <div>
                <span className="block font-display text-sm font-semibold text-[#111315] group-hover:text-blue-700">
                  {item.label}
                </span>
                {item.description ? (
                  <span className="mt-1 block text-xs leading-relaxed text-stone-500">
                    {item.description}
                  </span>
                ) : null}
              </div>
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      );
  }
}

export function RichPageContent({ sections, onNavigate }: RichPageContentProps) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-24 space-y-4 border-b border-stone-200/80 pb-9 last:border-b-0 last:pb-0"
        >
          <h2 className="font-display text-xl font-bold tracking-tight text-[#111315] sm:text-2xl">
            {section.title}
          </h2>
          <div className="space-y-4">
            {section.blocks.map((block, idx) =>
              renderBlock(block, idx, onNavigate)
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
