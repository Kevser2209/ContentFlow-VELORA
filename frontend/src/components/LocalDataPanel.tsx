import { useRef, useState } from 'react';
import { applyBackup, buildBackup, clearAllStored, STORAGE_KEYS, storageAvailable } from '../lib/storage';
import { downloadFile } from '../lib/utils';

const LABELS: Record<string, string> = {
  [STORAGE_KEYS.calendar]: 'Takvim durum işaretleri',
  [STORAGE_KEYS.checklist]: 'Sorumlu yapay zekâ kontrol listesi',
  [STORAGE_KEYS.scores]: 'Marka Uyum İndeksi puanları',
  [STORAGE_KEYS.promptlab]: 'Prompt Laboratuvarı sürümleri',
  [STORAGE_KEYS.meta]: 'Uygulama üst verisi',
};

export function LocalDataPanel() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const available = storageAvailable();

  const present = (Object.values(STORAGE_KEYS) as string[]).filter((k) => {
    try {
      return window.localStorage.getItem(k) !== null;
    } catch {
      return false;
    }
  });

  const exportBackup = () => {
    const backup = buildBackup();
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`velora-yedek-${stamp}.json`, JSON.stringify(backup, null, 2), 'application/json');
    setMessage('Yedek dosyası indirildi.');
  };

  const importBackup = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2_000_000) {
      setMessage('Dosya çok büyük (en fazla 2 MB).');
      return;
    }
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      const result = applyBackup(parsed);
      setMessage(result.message);
      if (result.ok) window.setTimeout(() => window.location.reload(), 900);
    } catch {
      setMessage('Dosya okunamadı veya geçerli bir JSON değil.');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const wipe = () => {
    if (!window.confirm('Bu tarayıcıdaki tüm VELORA yerel verileri silinsin mi? Bu işlem geri alınamaz.')) return;
    clearAllStored();
    setMessage('Yerel veriler silindi. Sayfa yenileniyor.');
    window.setTimeout(() => window.location.reload(), 700);
  };

  return (
    <div>
      {!available ? (
        <p role="alert" className="mb-6 border-l-2 border-charcoal pl-3 font-semibold">
          Tarayıcınız yerel depolamaya izin vermiyor. Yaptığınız değişiklikler sayfa yenilenince kaybolur; yedek dosyası indirerek saklayabilirsiniz.
        </p>
      ) : null}
      <p className="max-w-prose">
        Takvim işaretleri, kontrol listesi, puanlar ve prompt sürümleri yalnızca bu tarayıcıda saklanır. Hiçbir veri bir sunucuya gönderilmez.
      </p>
      <ul className="mt-5 divide-y divide-charcoal/20 border-y border-charcoal/25 text-[0.92rem]">
        {(Object.values(STORAGE_KEYS) as string[]).map((k) => (
          <li key={k} className="flex items-center justify-between gap-4 py-2">
            <span>{LABELS[k] ?? k}</span>
            <span className="tag">{present.includes(k) ? 'Kayıtlı' : 'Boş'}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={exportBackup}>
          Yedeği indir (JSON)
        </button>
        <label className="btn btn-quiet cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-olive">
          Yedeği içe aktar
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => void importBackup(e.target.files?.[0])}
          />
        </label>
        <button type="button" className="btn btn-quiet" onClick={wipe}>
          Tüm yerel verileri sil
        </button>
      </div>
      <p className="mt-4 min-h-[1.5rem] text-[0.92rem]" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
