import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/hooks';
import { PageHero } from '../components/ui';

export default function NotFound() {
  useDocumentTitle('Sayfa bulunamadı');
  return (
    <PageHero number="404" eyebrow="Bulunamadı" title="Bu sayfa burada değil" intro="Aradığınız sayfa yok ya da taşınmış olabilir.">
      <div className="flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Ana sayfaya dön
        </Link>
        <Link to="/icerik-atolyesi" className="btn btn-quiet">
          İçerik Atölyesi
        </Link>
      </div>
    </PageHero>
  );
}
