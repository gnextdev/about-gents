import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { careerFields } from '../data/pagesPart3';

export function CareerView() {
  const [selectedField, setSelectedField] = useState(careerFields[0].title);
  const [applicantName, setApplicantName] = useState('');
  const [copiedSubject, setCopiedSubject] = useState(false);

  const formattedSubject = `[KARIR - ${selectedField}] ${
    applicantName.trim() || 'Nama Lengkap'
  }`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSubject);
      setCopiedSubject(true);
      setTimeout(() => setCopiedSubject(false), 2000);
    } catch {
      setCopiedSubject(false);
    }
  };

  return (
    <div className="space-y-10">
      <section id="misi-tim" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#111315] sm:text-2xl">
          Membangun Ekosistem Digital untuk Generasi Z
        </h2>
        <p className="text-[15.5px] leading-[1.75] text-stone-700">
          Kami di <strong className="font-semibold text-[#111315]">GBI Corp</strong>{' '}
          membangun <strong className="font-semibold text-[#111315]">gents</strong> (
          <span className="font-mono text-sm">gents.my.id</span>) sebagai ekosistem
          informasi positif, ruang interaksi komunitas, dan kolaborasi kreator untuk
          Indonesia—terutama Generasi Z. Jika Anda memiliki semangat bertumbuh,
          ketelitian kerja, serta ketertarikan pada industri media digital dan produk
          teknologi, mari bergabung bersama kami.
        </p>
      </section>

      <section id="bidang-peluang" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#111315] sm:text-2xl">
          Bidang &amp; Peluang Kontribusi
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {careerFields.map((field) => {
            const isSelected = selectedField === field.title;
            return (
              <button
                key={field.title}
                type="button"
                onClick={() => setSelectedField(field.title)}
                className={`rounded-xl border p-5 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <span className="block font-display text-base font-bold text-[#111315]">
                  {field.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-stone-600">
                  {field.description}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section id="cara-melamar" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#111315] sm:text-2xl">
          Cara Melamar
        </h2>
        <p className="text-[15.5px] leading-[1.75] text-stone-700">
          Kirimkan CV, ringkasan pengalaman, serta tautan portofolio atau contoh karya
          terbaik Anda ke{' '}
          <strong className="font-semibold text-[#111315]">halo@gents.my.id</strong>{' '}
          dengan format subjek email:
        </p>

        <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="career-field"
                className="block text-xs font-semibold text-stone-700"
              >
                Bidang yang Diminati
              </label>
              <select
                id="career-field"
                value={selectedField}
                onChange={(e) => setSelectedField(e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
              >
                {careerFields.map((f) => (
                  <option key={f.title} value={f.title}>
                    {f.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="career-name"
                className="block text-xs font-semibold text-stone-700"
              >
                Nama Lengkap Anda
              </label>
              <input
                id="career-name"
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-stone-50 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <code className="font-mono text-xs font-medium text-[#111315] break-all">
              {formattedSubject}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 self-start rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 shrink-0"
            >
              {copiedSubject ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Subjek Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salin Subjek</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={`mailto:halo@gents.my.id?subject=${encodeURIComponent(
                formattedSubject
              )}&body=${encodeURIComponent(
                `Halo Tim Rekrutmen GBI Corp / gents,\n\nSaya ingin melamar untuk bidang ${selectedField}. Terlampir CV dan tautan portofolio saya.\n\nTerima kasih.`
              )}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kirim Lamaran ke halo@gents.my.id</span>
            </a>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-stone-600">
          Tim rekrutmen kami akan meninjau setiap aplikasi yang masuk dan menghubungi
          kandidat yang sesuai dengan kebutuhan posisi yang sedang dibuka.
        </p>
      </section>
    </div>
  );
}
