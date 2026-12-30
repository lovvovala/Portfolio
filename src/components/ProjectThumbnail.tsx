import { type ProjectVisualId } from '../data/portfolioData';

interface ProjectThumbnailProps {
  visualId: ProjectVisualId;
  compact?: boolean;
}

export function ProjectThumbnail({ visualId, compact = false }: ProjectThumbnailProps) {
  const paddingClass = compact ? 'p-4' : 'p-5 sm:p-6';

  if (visualId === 'aduin') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-deep-ocean via-primary to-bluebird text-cream flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-cream/85">
          <span>ADUIN · PBL</span>
          <span>PostgreSQL</span>
        </div>

        <div className="bg-surface-card text-deep-ocean rounded-xl p-3 shadow-lg flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-clay pb-1.5">
            <span className="text-[11px] font-bold">Alur 4 Peran Pengguna</span>
            <span className="text-[10px] font-semibold text-primary">Export .docx</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-semibold">
            <div className="rounded-lg bg-secondary/45 px-2 py-1.5">1. Pelapor</div>
            <div className="rounded-lg bg-clear-sky/45 px-2 py-1.5">2. Verifikator</div>
            <div className="rounded-lg bg-tertiary/55 px-2 py-1.5">3. Teknisi</div>
            <div className="rounded-lg bg-primary/15 px-2 py-1.5 text-primary">4. Super Admin</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-cream/80 tabular-nums">
          <span>Tim 5 orang</span>
          <span>Sep – Des 2026</span>
        </div>
      </div>
    );
  }

  if (visualId === 'celengin') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-secondary/75 via-surface to-tertiary/45 text-deep-ocean flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold text-deep-ocean/75">
          <span>Celengin</span>
          <span>Tabungku</span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="bg-surface-card rounded-xl p-3 border border-clay/80 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold text-deep-ocean/60">Rekening Utama</p>
              <p className="text-xs font-bold text-deep-ocean">Tabungan Kuliah</p>
            </div>
            <span className="text-[11px] font-bold text-primary">Aktif</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-surface-card rounded-xl p-2.5 border border-clay/80">
              <p className="text-[10px] text-deep-ocean/60">Multi-Rekening</p>
              <p className="text-[11px] font-bold text-deep-ocean mt-0.5">Terpadu</p>
            </div>
            <div className="bg-surface-card rounded-xl p-2.5 border border-clay/80">
              <p className="text-[10px] text-deep-ocean/60">Roadmap</p>
              <p className="text-[11px] font-bold text-primary mt-0.5">Arus Kas</p>
            </div>
          </div>
        </div>

        <div className="text-[11px] font-medium text-deep-ocean/70">
          Catatan tabungan pribadi · 2026
        </div>
      </div>
    );
  }

  if (visualId === 'beasiswa') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-primary/15 via-surface to-clear-sky/40 text-deep-ocean flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold text-deep-ocean/75">
          <span>Pengajuan Beasiswa</span>
          <span className="text-primary">Mandiri · RPL</span>
        </div>

        <div className="bg-surface-card rounded-xl p-3 border border-clay/80 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-clay/60 pb-1.5">
            <span className="text-[11px] font-bold">FR-08 · Validasi IPK</span>
            <span className="text-[10px] font-semibold text-leaf">Real-time</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="h-2.5 w-full rounded bg-clear-sky/35" />
            <div className="h-2.5 w-4/5 rounded bg-secondary/45" />
            <div className="flex justify-end pt-1">
              <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary text-[9px] font-semibold">
                Cek IPK Minimum
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-medium text-deep-ocean/70">
          <span>Tugas Rekayasa Perangkat Lunak</span>
          <span className="tabular-nums">2026</span>
        </div>
      </div>
    );
  }

  if (visualId === 'jokitech') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-clear-sky/60 via-bluebird/30 to-deep-ocean/90 text-cream flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span className="text-deep-ocean">JokiTech</span>
          <span className="text-deep-ocean/80">PHP · MySQL</span>
        </div>

        <div className="bg-deep-ocean text-cream rounded-xl p-3.5 shadow-lg font-mono text-[10px] leading-relaxed overflow-hidden">
          <p className="text-clear-sky">SELECT</p>
          <p className="pl-2">t.nama_tugas, GROUP_CONCAT(u.nama),</p>
          <p className="pl-2">SUM(t.bobot) AS total_bobot</p>
          <p className="text-clear-sky">FROM tugas t</p>
          <p className="text-secondary">JOIN anggota u ON t.id = u.tugas_id</p>
          <p className="text-tertiary">GROUP BY t.id;</p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-cream/90">
          <span>Relasi Tabel Terdokumentasi</span>
          <span className="tabular-nums">Mei 2026</span>
        </div>
      </div>
    );
  }

  if (visualId === 'ecopalm') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-tertiary/80 via-surface to-clear-sky/40 text-deep-ocean flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span>EcoPalm Insight</span>
          <span className="text-leaf">ISPO / RSPO</span>
        </div>

        <div className="bg-surface-card rounded-xl p-3 border border-clay/70 shadow-sm flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold">Sustainability Scoreboard</span>
            <span className="text-[10px] font-semibold text-primary">AI · IoT</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 items-end h-12">
            <div className="bg-tertiary rounded-t-md h-8" />
            <div className="bg-primary rounded-t-md h-12" />
            <div className="bg-clear-sky rounded-t-md h-10" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-semibold text-deep-ocean/75 border-t border-clay/60 pt-1.5">
            <span>Early Warning System</span>
            <span>Terpantau</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold text-deep-ocean/80">
          <span>4 Besar dari 11 karya</span>
          <span className="tabular-nums">Mei 2026</span>
        </div>
      </div>
    );
  }

  if (visualId === 'smartshrimp') {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-primary/90 via-deep-ocean to-deep-ocean text-cream flex flex-col justify-between ${paddingClass}`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold text-clear-sky">
          <span>SmartShrimpWaste</span>
          <span>Kebumen</span>
        </div>

        <div className="bg-white/10 border border-cream/20 rounded-xl p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[10px] font-semibold text-cream/90">
            <span>Sensor Air</span>
            <span aria-hidden="true">→</span>
            <span>Deteksi NH₃ / NO₂</span>
          </div>
          <div className="h-px bg-cream/20" />
          <div className="flex items-center justify-between text-[10px] font-semibold text-tertiary">
            <span>Pengolahan Limbah</span>
            <span aria-hidden="true">↺</span>
            <span>Closed-Loop</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-cream/85">
          <span>6 Besar dari 18 karya</span>
          <span className="tabular-nums">Nov 2025</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-surface via-tertiary/45 to-secondary/45 text-deep-ocean flex flex-col justify-between ${paddingClass}`}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-deep-ocean/75">
        <span>Karya Tulis & Riset</span>
        <span>HKEA · EMU</span>
      </div>

      <div className="bg-surface-card rounded-xl p-3.5 border border-clay shadow-sm flex flex-col gap-2">
        <p className="text-xs font-bold leading-snug text-deep-ocean">
          Hierarki Konservasi Energi Adaptif
        </p>
        <div className="flex flex-col gap-1">
          <div className="h-2 w-full rounded-full bg-primary/80" />
          <div className="h-2 w-4/5 rounded-full bg-clear-sky" />
          <div className="h-2 w-3/5 rounded-full bg-tertiary" />
        </div>
        <p className="text-[10px] font-semibold text-deep-ocean/70 pt-0.5">
          Audit Efisiensi · Potensi Lokal
        </p>
      </div>

      <div className="flex items-center justify-between text-[11px] font-semibold text-deep-ocean/80">
        <span>Kampus Energi Adaptif</span>
        <span className="tabular-nums">Agu 2026</span>
      </div>
    </div>
  );
}
