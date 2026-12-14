import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText, tokenizeInline } from '../lib/utils';
import { statusLabels } from '../data';
import { Reveal } from './Reveal';

/* ---------- Satır içi biçim (**kalın**, *italik*) ---------- */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {tokenizeInline(text).map((t, i) => {
        if (t.type === 'strong') return <strong key={i}>{t.text}</strong>;
        if (t.type === 'em') return <em key={i}>{t.text}</em>;
        return <span key={i}>{t.text}</span>;
      })}
    </>
  );
}

/* ---------- Bölüm başlığı ---------- */
interface SectionHeadingProps {
  number?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
}

export function SectionHeading({ number, eyebrow, title, intro, id }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="grid grid-cols-12 gap-x-6 gap-y-4">
        <div className="col-span-12 md:col-span-3">
          {number ? <p className="numeral">{number}</p> : null}
          {eyebrow ? <p className="eyebrow mt-3">{eyebrow}</p> : null}
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 id={id} className="display-lg">
            {title}
          </h2>
          {intro ? <div className="mt-6 max-w-prose text-[1.05rem] leading-[1.8]">{intro}</div> : null}
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Sayfa kapağı ---------- */
interface PageHeroProps {
  number: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ number, eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <header className="container-ed pb-14 pt-12 md:pb-20 md:pt-20">
      <div className="grid grid-cols-12 gap-x-6 gap-y-6">
        <div className="col-span-12 flex items-end justify-between md:col-span-2 md:block">
          <p className="numeral">{number}</p>
          <p className="eyebrow mt-3">{eyebrow}</p>
        </div>
        <div className="col-span-12 md:col-span-10">
          <h1 className="display-xl">{title}</h1>
          {intro ? <div className="lede mt-8 max-w-[44rem]">{intro}</div> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
      <div className="rule mt-14" />
    </header>
  );
}

/* ---------- Bölüm kabı ---------- */
interface SectionProps {
  children: ReactNode;
  dark?: 'olive' | 'charcoal';
  sand?: boolean;
  id?: string;
  className?: string;
  label?: string;
}

export function Section({ children, dark, sand, id, className = '', label }: SectionProps) {
  const tone = dark === 'olive' ? 'on-dark bg-olive text-ivory' : dark === 'charcoal' ? 'on-dark bg-charcoal text-ivory' : sand ? 'bg-sand/45' : '';
  return (
    <section id={id} aria-label={label} className={`py-16 md:py-24 ${tone} ${className}`}>
      <div className="container-ed">{children}</div>
    </section>
  );
}

/* ---------- Durum etiketi ---------- */
const STATUS_CLASS: Record<string, string> = {
  verified: 'tag-solid',
  corrected: 'tag-solid',
  partial: 'tag-sand',
  unverified: 'tag-warn',
  decision: 'tag-solid',
  transferred: 'tag-sand',
  interpretation: '',
  hypothesis: '',
  assumption: '',
  pending: 'tag-warn',
  draft: 'tag-sand',
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  const text = label ?? statusLabels[status] ?? status;
  return <span className={`tag ${STATUS_CLASS[status] ?? ''}`}>{text}</span>;
}

/* ---------- Bildirim bandı ---------- */
export function Notice({ title, children, tone = 'sand' }: { title?: string; children: ReactNode; tone?: 'sand' | 'outline' }) {
  const base = tone === 'sand' ? 'bg-sand text-charcoal' : 'border border-charcoal/40 text-charcoal';
  return (
    <aside className={`${base} px-5 py-4 text-[0.95rem] leading-[1.7]`} role="note">
      {title ? <p className="eyebrow !text-charcoal mb-1">{title}</p> : null}
      <div>{children}</div>
    </aside>
  );
}

/* ---------- Boş durum ---------- */
interface EmptyStateProps {
  title: string;
  text: ReactNode;
  aspect?: string;
  meta?: ReactNode;
  children?: ReactNode;
}

export function EmptyState({ title, text, aspect, meta, children }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col justify-between border border-charcoal/35 p-6 md:p-8"
      style={aspect ? { aspectRatio: aspect.replace(':', ' / ') } : undefined}
    >
      <div>
        <span className="tag">Henüz yok</span>
        <h3 className="display-sm mt-5">{title}</h3>
        <div className="mt-3 max-w-prose text-[0.95rem] leading-[1.7]">{text}</div>
      </div>
      {meta ? <div className="mt-6 text-[0.85rem]">{meta}</div> : null}
      {children}
    </div>
  );
}

/* ---------- Kopyala düğmesi ---------- */
interface CopyButtonProps {
  text: string | (() => string);
  label?: string;
  copiedLabel?: string;
  className?: string;
  ariaLabel?: string;
}

export function CopyButton({ text, label = 'Kopyala', copiedLabel = 'Kopyalandı', className = '', ariaLabel }: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async () => {
    const value = typeof text === 'function' ? text() : text;
    const ok = await copyText(value);
    setState(ok ? 'ok' : 'fail');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2200);
  };

  const shown = state === 'ok' ? copiedLabel : state === 'fail' ? 'Kopyalanamadı' : label;

  return (
    <>
      <button type="button" onClick={onClick} className={`btn btn-quiet ${className}`} aria-label={ariaLabel}>
        {state === 'ok' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{shown}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'ok' ? 'Panoya kopyalandı' : state === 'fail' ? 'Kopyalama başarısız' : ''}
      </span>
    </>
  );
}

/* ---------- Anahtar-değer tablosu ---------- */
export function KeyValueList({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-charcoal/20 border-y border-charcoal/25">
      {items.map((it) => (
        <div key={it.label} className="grid grid-cols-12 gap-x-4 gap-y-1 py-3">
          <dt className="eyebrow col-span-12 !text-charcoal sm:col-span-4">{it.label}</dt>
          <dd className="col-span-12 sm:col-span-8">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Madde işaretli sade liste ---------- */
export function DashList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="relative pl-6">
          <span aria-hidden="true" className="absolute left-0 top-[0.85em] h-px w-3 bg-current opacity-70" />
          {it}
        </li>
      ))}
    </ul>
  );
}
