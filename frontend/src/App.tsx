import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Brand from './pages/Brand';
import Products from './pages/Products';
import Strategy from './pages/Strategy';
import Workshop from './pages/Workshop';
import Article from './pages/Article';
import Calendar from './pages/Calendar';
import Gallery from './pages/Gallery';
import PromptLab from './pages/PromptLab';
import Quality from './pages/Quality';
import Story from './pages/Story';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="marka-kimligi" element={<Brand />} />
        <Route path="urun-koleksiyonu" element={<Products />} />
        <Route path="marka-stratejisi" element={<Strategy />} />
        <Route path="icerik-atolyesi" element={<Workshop />} />
        <Route path="icerik-atolyesi/:slug" element={<Article />} />
        <Route path="yayin-takvimi" element={<Calendar />} />
        <Route path="kampanya-galerisi" element={<Gallery />} />
        <Route path="prompt-laboratuvari" element={<PromptLab />} />
        <Route path="kalite-ve-etik" element={<Quality />} />
        <Route path="proje-hikayesi" element={<Story />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
