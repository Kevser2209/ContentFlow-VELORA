import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavItem {
  to: string;
  label: string;
  short: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/marka-kimligi', label: 'Marka Kimliği', short: 'Kimlik' },
  { to: '/urun-koleksiyonu', label: 'Ürün Koleksiyonu', short: 'Koleksiyon' },
  { to: '/marka-stratejisi', label: 'Marka Stratejisi', short: 'Strateji' },
  { to: '/icerik-atolyesi', label: 'İçerik Atölyesi', short: 'Atölye' },
  { to: '/yayin-takvimi', label: 'Yayın Takvimi', short: 'Takvim' },
  { to: '/kampanya-galerisi', label: 'Kampanya Galerisi', short: 'Galeri' },
  { to: '/prompt-laboratuvari', label: 'Prompt Laboratuvarı', short: 'Laboratuvar' },
  { to: '/kalite-ve-etik', label: 'Kalite ve Etik', short: 'Kalite & Etik' },
  { to: '/proje-hikayesi', label: 'Proje Hikâyesi', short: 'Hikâye' },
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* ---------- Rota değişiminde kaydırma ve odak ---------- */
function RouteEffects({ mainRef }: { mainRef: RefObject<HTMLElement> }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: 'start' });
          if (id === 'icerik') el.focus({ preventScroll: true });
        }
      }, 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
    return undefined;
  }, [pathname, hash, mainRef]);

  return null;
}

/* ---------- Tam ekran mobil menü ---------- */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Ana menü"
          className="fixed inset-0 z-50 overflow-y-auto bg-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="container-ed flex min-h-full flex-col pb-10 pt-5">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.32em] text-olive">VELORA</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="btn btn-quiet"
                aria-label="Menüyü kapat"
              >
                <X size={16} aria-hidden="true" />
                <span>Kapat</span>
              </button>
            </div>
            <nav aria-label="Ana gezinme" className="mt-10 flex-1">
              <ol className="divide-y divide-charcoal/20 border-y border-charcoal/25">
                <li>
                  <NavLink
                    to="/"
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-baseline gap-5 py-4 ${isActive ? 'text-olive' : 'text-charcoal'}`
                    }
                  >
                    <span className="eyebrow w-8 shrink-0">00</span>
                    <span className="font-display text-[2rem] font-light leading-tight">Ana Sayfa</span>
                  </NavLink>
                </li>
                {NAV_ITEMS.map((item, i) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-baseline gap-5 py-4 ${isActive ? 'text-olive' : 'text-charcoal'}`
                      }
                    >
                      <span className="eyebrow w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[2rem] font-light leading-tight">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ol>
            </nav>
            <p className="mt-10 max-w-prose text-[0.9rem] text-muted">
              VELORA, eğitim amaçlı kurgusal bir markadır. Bu arayüz hiçbir içeriği yayımlamaz.
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ---------- Üst bilgi ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/20 bg-ivory">
      <div className="container-ed flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="flex items-baseline gap-3 whitespace-nowrap" aria-label="VELORA Creative Studio — Ana Sayfa">
          <span className="font-display text-[1.55rem] tracking-[0.32em] text-olive">VELORA</span>
          <span className="eyebrow hidden sm:inline">Creative Studio</span>
        </Link>

        <nav aria-label="Ana gezinme" className="hidden xl:block">
          <ul className="flex items-center gap-x-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `border-b py-1 font-sans text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-olive text-olive'
                        : 'border-transparent text-charcoal hover:border-charcoal/50'
                    }`
                  }
                >
                  {item.short}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="btn btn-quiet xl:hidden"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Menüyü aç"
        >
          <Menu size={16} aria-hidden="true" />
          <span>Menü</span>
        </button>
      </div>
      <MobileMenu open={open} onClose={close} />
    </header>
  );
}

/* ---------- Alt bilgi ---------- */
function Footer() {
  return (
    <footer className="on-dark bg-charcoal text-ivory">
      <div className="container-ed py-16 md:py-20">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="font-display text-3xl tracking-[0.32em]">VELORA</p>
            <p className="mt-6 font-display text-2xl font-light leading-snug">Güzellik, sadelikte saklı.</p>
            <p className="eyebrow mt-3">Sakin Lüks Cilt Bakımı</p>
          </div>
          <nav aria-label="Alt gezinme" className="col-span-12 md:col-span-4">
            <p className="eyebrow mb-4">Bölümler</p>
            <ul className="grid grid-cols-1 gap-y-2 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-ed text-[0.95rem]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-12 md:col-span-3">
            <p className="eyebrow mb-4">Bildirim</p>
            <p className="text-[0.9rem] leading-[1.7] text-ivory/90">
              VELORA eğitim amaçlı kurgusal bir markadır; ürünler yalnızca konsepttir ve satışta değildir. İçerikler
              yapay zekâ desteğiyle taslak olarak hazırlanmıştır ve insan incelemesi bekler. Hiçbir içerik
              yayımlanmamıştır.
            </p>
            <p className="mt-4 text-[0.9rem]">
              <Link to="/kalite-ve-etik#yerel-veri" className="link-ed">
                Yerel veriler ve yedek
              </Link>
            </p>
          </div>
        </div>
        <div className="rule mt-14 pt-6">
          <p className="text-[0.8rem] text-ivory/80">
            ContentFlow-VELORA · Eğitim projesi · Marka adı ve ürün konseptleri kurgusaldır.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Ana düzen ---------- */
export function Layout() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <>
      <a href="#icerik" className="skip-link">
        İçeriğe geç
      </a>
      <Header />
      <RouteEffects mainRef={mainRef} />
      <main id="icerik" ref={mainRef} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
