import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle, Send } from 'lucide-react';
import { emailSubjectGuides } from '../data/pagesPart3';

export function ContactView() {
  const [selectedTag, setSelectedTag] = useState(emailSubjectGuides[0].tag);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subjectDetail, setSubjectDetail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const composedSubject = `${selectedTag} ${
    subjectDetail.trim() || 'Korespondensi Resmi gents'
  }`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('halo@gents.my.id');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedNotice(false);

    if (!senderName.trim()) {
      setFormError('Mohon isi nama lengkap Anda terlebih dahulu.');
      return;
    }
    if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      setFormError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (!messageBody.trim()) {
      setFormError('Mohon tuliskan isi pesan atau keperluan Anda.');
      return;
    }

    const fullBody = `Nama: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nKategori: ${selectedTag}\n\n${messageBody.trim()}`;
    const mailtoUrl = `mailto:halo@gents.my.id?subject=${encodeURIComponent(
      composedSubject
    )}&body=${encodeURIComponent(fullBody)}`;

    setSubmittedNotice(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div className="space-y-10">
      {/* Saluran Resmi */}
      <section id="saluran-resmi" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#111315] sm:text-2xl">
          Saluran Resmi
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-stone-500">Email Utama</p>
              <p className="font-display text-base font-bold text-[#111315]">
                halo@gents.my.id
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={`mailto:halo@gents.my.id?subject=${encodeURIComponent(selectedTag)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kirim Email</span>
              </a>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-[#111315]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-stone-500">WhatsApp Resmi</p>
              <p className="font-display text-base font-bold tabular-nums text-[#111315]">
                0858 5248 8293
              </p>
            </div>
            <div className="mt-4">
              <a
                href="https://wa.me/6285852488293"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chat via WhatsApp</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-stone-500">Situs Platform</p>
              <p className="font-display text-base font-bold text-[#111315]">
                https://gents.my.id
              </p>
            </div>
            <div className="mt-4">
              <a
                href="https://gents.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>Kunjungi Platform</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Panduan Subjek Email */}
      <section id="panduan-subjek-email" className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#111315] sm:text-2xl">
            Panduan Subjek Email
          </h2>
          <p className="text-sm leading-relaxed text-stone-600">
            Agar pesan Anda segera diteruskan ke tim yang tepat, pilih salah satu
            kategori subjek di bawah ini untuk memformat pesan Anda secara otomatis:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {emailSubjectGuides.map((guide) => {
            const isSelected = selectedTag === guide.tag;
            return (
              <button
                key={guide.tag}
                type="button"
                onClick={() => setSelectedTag(guide.tag)}
                className={`rounded-xl border p-4 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <span className="block font-mono text-xs font-semibold text-blue-700">
                  {guide.tag}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-stone-700">
                  {guide.description}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Mailto Composer */}
      <section id="formulir-pesan" className="space-y-4">
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#111315]">
            Siapkan Email ke Tim gents
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Formulir ini memformat subjek resmi dan membuka aplikasi email Anda menuju{' '}
            <span className="font-medium text-[#111315]">halo@gents.my.id</span>.
          </p>

          <form onSubmit={handleComposeSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-stone-700"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Nama Anda atau instansi"
                  className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-stone-700"
                >
                  Alamat Email Anda
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-tag"
                  className="block text-xs font-semibold text-stone-700"
                >
                  Kategori Subjek Resmi
                </label>
                <select
                  id="contact-tag"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 font-mono text-xs text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
                >
                  {emailSubjectGuides.map((g) => (
                    <option key={g.tag} value={g.tag}>
                      {g.tag}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-stone-700"
                >
                  Ringkasan Perihal
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subjectDetail}
                  onChange={(e) => setSubjectDetail(e.target.value)}
                  placeholder="Contoh: Klarifikasi artikel / Kendala top-up gentsPay"
                  className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-stone-700"
              >
                Isi Pesan
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Sertakan kronologi singkat, tautan konten, atau nomor referensi transaksi jika ada..."
                className="w-full rounded-lg border border-stone-300 bg-[#FAFAF9] px-3.5 py-2.5 text-sm text-[#111315] focus:border-blue-700 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs text-stone-600">
              <span>Format subjek email: </span>
              <span className="font-mono font-medium text-[#111315]">
                {composedSubject}
              </span>
            </div>

            {formError ? (
              <p role="alert" className="text-xs font-medium text-red-700">
                {formError}
              </p>
            ) : null}

            {submittedNotice ? (
              <p role="status" className="text-xs font-medium text-emerald-700">
                Aplikasi email Anda telah dipicu untuk mengirim pesan ke halo@gents.my.id
                dengan subjek {composedSubject}.
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Buka Aplikasi Email</span>
              </button>
              <a
                href={`https://wa.me/6285852488293?text=${encodeURIComponent(
                  `Halo tim gents (${selectedTag}), saya ${
                    senderName.trim() || 'pengguna'
                  }: ${messageBody.trim() || subjectDetail.trim()}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#111315] transition-colors hover:bg-stone-50"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kirim via WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
