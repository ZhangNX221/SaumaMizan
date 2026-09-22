'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Users,
  Settings,
  ShieldCheck,
  Bell,
  Download,
  Upload,
  RotateCcw,
  Trash2,
  Plus,
  CheckCircle2,
  ArrowLeft,
  Coins,
  KeyRound,
  Eye,
  EyeOff,
  Sliders,
  Check,
  Sparkles,
  AlertTriangle,
  UserCheck,
  Building,
  Smartphone,
  Mail,
  ShieldAlert,
  HelpCircle,
  Sun,
  Moon,
  Laptop,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';


function PengaturanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<'profil' | 'akun'>(
    activeTabParam === 'akun' ? 'akun' : 'profil'
  );

  useEffect(() => {
    if (activeTabParam === 'akun' || activeTabParam === 'profil') {
      setActiveTab(activeTabParam);
    }
  }, [activeTabParam]);

  const handleTabChange = (tab: 'profil' | 'akun') => {
    setActiveTab(tab);
    router.replace(`/pengaturan?tab=${tab}`, { scroll: false });
  };

  const {
    familyName,
    city,
    province,
    members,
    settings,
    account,
    updateFamilyProfile,
    addMember,
    removeMember,
    updateSettings,
    updateAccount,
    updateNotificationSettings,
    resetToSampleData,
    clearAllData,
    importAllData,
    getZakatableAssetsTotal,
  } = useFamilyStore();

  // === PROFIL STATE ===
  const [editName, setEditName] = useState(familyName);
  const [editCity, setEditCity] = useState(city);
  const [editProvince, setEditProvince] = useState(province);
  const [profileSaved, setProfileSaved] = useState(false);

  // Add Member Modal
  const [showAddMember, setShowAddMember] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberRel, setMemberRel] = useState<'HEAD' | 'SPOUSE' | 'CHILD' | 'DEPENDENT'>('CHILD');
  const [memberJob, setMemberJob] = useState('');
  const [memberIncome, setMemberIncome] = useState('');

  // === AKUN STATE ===
  const [accountName, setAccountName] = useState(account?.name || 'Ahmad Fauzi');
  const [accountEmail, setAccountEmail] = useState(account?.email || 'ahmad.fauzi@saumafin.id');
  const [accountPhone, setAccountPhone] = useState(account?.phone || '+62 812-3456-7890');
  const [accountRole, setAccountRole] = useState(account?.role || 'Kepala Finansial Keluarga');
  const [accountSaved, setAccountSaved] = useState(false);

  // Password & PIN
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pin, setPin] = useState('123456');
  const [twoFactor, setTwoFactor] = useState(account?.twoFactorEnabled ?? true);
  const [securitySaved, setSecuritySaved] = useState(false);

  // Notifications
  const notifs = account?.notifications || {
    zakatHaul: true,
    deficitWarning: true,
    dailyHadith: true,
    hajjReminder: true,
  };

  // Financial & Display
  const [goldPrice, setGoldPrice] = useState(settings.goldPricePerGram.toString());
  const [inflation, setInflation] = useState((settings.inflationAssumption * 100).toFixed(1));
  const [currency, setCurrency] = useState(settings.currency || 'IDR');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(settings.theme || 'light');
  const [prefsSaved, setPrefsSaved] = useState(false);

  // Confirmation Modals
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  // Handle Save Profile
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateFamilyProfile(editName, editCity, editProvince);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  // Handle Add Member
  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (memberName.trim()) {
      addMember({
        name: memberName.trim(),
        relationship: memberRel,
        occupation: memberJob.trim() || 'Tanggungan',
        monthlyIncome: parseFloat(memberIncome) || 0,
      });
      setMemberName('');
      setMemberJob('');
      setMemberIncome('');
      setShowAddMember(false);
    }
  };

  // Handle Save Account Info
  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    updateAccount({
      name: accountName,
      email: accountEmail,
      phone: accountPhone,
      role: accountRole,
    });
    setAccountSaved(true);
    setTimeout(() => setAccountSaved(false), 3000);
  };

  // Handle Save Security
  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      alert('Konfirmasi kata sandi baru tidak cocok!');
      return;
    }
    updateAccount({
      twoFactorEnabled: twoFactor,
    });
    setSecuritySaved(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setSecuritySaved(false), 3000);
  };

  // Handle Save Preferences
  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedGold = parseInt(goldPrice, 10);
    const parsedInflation = parseFloat(inflation) / 100;

    updateSettings({
      goldPricePerGram: !isNaN(parsedGold) && parsedGold > 0 ? parsedGold : settings.goldPricePerGram,
      inflationAssumption: !isNaN(parsedInflation) && parsedInflation > 0 ? parsedInflation : settings.inflationAssumption,
      currency,
      theme,
    });
    setPrefsSaved(true);
    setTimeout(() => setPrefsSaved(false), 3000);
  };

  // Handle Notification Toggle
  const handleToggleNotif = (key: keyof typeof notifs) => {
    updateNotificationSettings({
      [key]: !notifs[key],
    });
  };

  // Handle Export Data
  const handleExportData = () => {
    const fullState = useFamilyStore.getState();
    const dataStr = JSON.stringify(fullState, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `saumafin-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Handle Import File
  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const success = importAllData(text);
        if (success) {
          setImportStatus('Data berhasil diimpor!');
          setTimeout(() => setImportStatus(null), 4000);
        } else {
          setImportStatus('Gagal: Format JSON tidak valid.');
        }
      } catch {
        setImportStatus('Gagal membaca file JSON.');
      }
    };
    reader.readAsText(file);
  };

  // Syariah Status calculations
  const zakatFitrahPerPerson = 45000;
  const totalZakatFitrahEst = members.length * zakatFitrahPerPerson;
  const nisab85g = 85 * settings.goldPricePerGram;
  const totalZakatable = getZakatableAssetsTotal();
  const isWajibZakatMal = totalZakatable >= nisab85g;

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
      {/* Top Header */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Dashboard</span>
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Pengaturan
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-gray-500">
              Kelola identitas keluarga, susunan tanggungan, keamanan akun, dan preferensi syariah Anda.
            </p>
          </div>
        </div>
      </div>

      {/* Main Tab Bar Navigation */}
      <div className="flex rounded-xl bg-gray-200 p-1.5 shadow-inner">
        <button
          type="button"
          onClick={() => handleTabChange('profil')}
          className={`flex flex-1 items-center justify-center gap-2.5 rounded-lg py-3 text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'profil'
              ? 'bg-white text-emerald-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Users className={`h-4 w-4 ${activeTab === 'profil' ? 'text-emerald-700' : 'text-gray-500'}`} />
          <span>Pengaturan Profil</span>
          <span
            className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              activeTab === 'profil'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-gray-300 text-gray-600'
            }`}
          >
            {members.length} Anggota
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('akun')}
          className={`flex flex-1 items-center justify-center gap-2.5 rounded-lg py-3 text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'akun'
              ? 'bg-white text-emerald-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <ShieldCheck className={`h-4 w-4 ${activeTab === 'akun' ? 'text-emerald-700' : 'text-gray-500'}`} />
          <span>Pengaturan Akun</span>
          <span
            className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              activeTab === 'akun'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-gray-300 text-gray-600'
            }`}
          >
            Keamanan & Data
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: PENGATURAN PROFIL */}
      {/* ========================================================================= */}
      {activeTab === 'profil' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Card 1: Identitas Keluarga */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Building className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Identitas Keluarga</h3>
                  <p className="text-xs text-gray-500">Nama entitas keluarga dan domisili tempat tinggal.</p>
                </div>
              </div>
              {profileSaved && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" /> Profil Tersimpan!
                </span>
              )}
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-semibold text-gray-700">
              <div>
                <label className="block mb-1.5">Nama Keluarga / Kepala Keluarga</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Contoh: Keluarga Ahmad & Fatimah"
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5">Kota / Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    placeholder="Contoh: Jakarta Selatan"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1.5">Provinsi</label>
                  <input
                    type="text"
                    required
                    value={editProvince}
                    onChange={(e) => setEditProvince(e.target.value)}
                    placeholder="Contoh: DKI Jakarta"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition"
                >
                  Simpan Perubahan Profil
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Daftar Anggota Keluarga & Tanggungan */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-700" />
                  Daftar Anggota Keluarga ({members.length})
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Mempengaruhi kalkulasi zakat fitrah, faraid waris, dan proyeksi dana pendidikan anak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddMember(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 shadow-sm transition"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah Anggota</span>
              </button>
            </div>

            <div className="space-y-3">
              {members.map((m) => {
                const getRoleBadge = (rel: string) => {
                  switch (rel) {
                    case 'HEAD':
                      return <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">Kepala Keluarga</span>;
                    case 'SPOUSE':
                      return <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800">Pasangan</span>;
                    case 'CHILD':
                      return <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">Anak</span>;
                    default:
                      return <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">Tanggungan</span>;
                  }
                };

                return (
                  <div
                    key={m.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-gray-200/80 bg-gray-50/70 p-4 transition hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-700 font-bold text-white text-sm">
                        {m.name.charAt(0) || 'A'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-gray-900 text-sm">{m.name}</p>
                          {getRoleBadge(m.relationship)}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {m.occupation || 'Tanggungan'} • Kewajiban Zakat Fitrah: Wajib
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-0 pt-2 sm:pt-0 border-gray-200">
                      <div className="text-left sm:text-right">
                        <span className="block text-[10px] uppercase font-bold text-gray-400">Penghasilan</span>
                        <span className="text-xs font-bold text-emerald-700">
                          {m.monthlyIncome > 0 ? formatRupiah(m.monthlyIncome) + '/bln' : 'Rp 0 (Tanggungan)'}
                        </span>
                      </div>
                      {members.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMember(m.id)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-rose-50 hover:text-rose-600 transition"
                          title="Hapus Anggota"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 3: Ringkasan Status Syariah Rumah Tangga */}
          <div className="rounded-lg border border-emerald-100 bg-gradient-to-br from-emerald-50/80 via-teal-50/40 to-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              Ringkasan Status Syariah Rumah Tangga
            </h3>
            <p className="text-xs text-emerald-800/80 mt-1">
              Berdasarkan susunan profil keluarga saat ini.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-4 shadow-sm">
                <span className="text-[11px] font-semibold text-gray-500">Jiwa Wajib Zakat Fitrah</span>
                <p className="text-xl font-black text-emerald-900 mt-1">{members.length} Orang</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Est. {formatRupiah(totalZakatFitrahEst)}/thn</p>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-4 shadow-sm">
                <span className="text-[11px] font-semibold text-gray-500">Status Kewajiban Zakat Mal</span>
                <p className={`text-base font-black mt-1 ${isWajibZakatMal ? 'text-amber-700' : 'text-gray-700'}`}>
                  {isWajibZakatMal ? 'Wajib Muzakki' : 'Belum Capai Nisab'}
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">Nisab Emas 85g: {formatRupiah(nisab85g)}</p>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-4 shadow-sm">
                <span className="text-[11px] font-semibold text-gray-500">Total Aset Wajib Zakat</span>
                <p className="text-xl font-black text-emerald-900 mt-1">{formatRupiah(totalZakatable)}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Kas, tabungan, emas, & investasi</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PENGATURAN AKUN */}
      {/* ========================================================================= */}
      {activeTab === 'akun' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Card 1: Informasi Akun Pengguna */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Informasi Akun Utama</h3>
                  <p className="text-xs text-gray-500">Kelola informasi kontak dan identitas akun pengguna utama.</p>
                </div>
              </div>
              {accountSaved && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" /> Informasi Akun Tersimpan!
                </span>
              )}
            </div>

            <form onSubmit={handleSaveAccount} className="space-y-4 text-xs font-semibold text-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5">Nama Lengkap Pengguna</label>
                  <input
                    type="text"
                    required
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1.5">Peran / Kedudukan Akun</label>
                  <input
                    type="text"
                    required
                    value={accountRole}
                    onChange={(e) => setAccountRole(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-gray-400" /> Alamat Email
                  </label>
                  <input
                    type="email"
                    required
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-gray-400" /> Nomor Handphone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={accountPhone}
                    onChange={(e) => setAccountPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition"
                >
                  Simpan Informasi Akun
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Keamanan, Kata Sandi & PIN */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Keamanan & Otentikasi</h3>
                  <p className="text-xs text-gray-500">Atur kata sandi, PIN transaksi keuangan, dan proteksi 2 langkah.</p>
                </div>
              </div>
              {securitySaved && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" /> Keamanan Diperbarui!
                </span>
              )}
            </div>

            <form onSubmit={handleSaveSecurity} className="space-y-4 text-xs font-semibold text-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1.5">Kata Sandi Saat Ini</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1.5">Kata Sandi Baru</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimal 8 karakter"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1.5">Konfirmasi Sandi Baru</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Ulangi sandi baru"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1.5"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  <span>{showPassword ? 'Sembunyikan' : 'Tampilkan'} kata sandi</span>
                </button>
              </div>

              {/* PIN & 2FA */}
              <div className="mt-4 rounded-xl border border-gray-200/80 bg-gray-50/70 p-4 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-gray-900 text-sm">PIN Transaksi Finansial (6 Digit)</span>
                    <p className="text-xs text-gray-500">Digunakan untuk otorisasi perubahan aset penting dan perhitungan syariah.</p>
                  </div>
                  <div className="w-36">
                    <input
                      type="password"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-center text-sm font-bold tracking-widest text-gray-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-200/70 pt-3">
                  <div>
                    <span className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-emerald-700" />
                      Verifikasi 2-Langkah (2FA)
                    </span>
                    <p className="text-xs text-gray-500">Konfirmasi via kode OTP WhatsApp / Authenticator saat login baru.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTwoFactor(!twoFactor)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      twoFactor ? 'bg-emerald-700' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        twoFactor ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition"
                >
                  Simpan Pengaturan Keamanan
                </button>
              </div>
            </form>
          </div>

          {/* Card 3: Preferensi Notifikasi Syariah */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Preferensi Notifikasi Syariah</h3>
                <p className="text-xs text-gray-500">Sesuaikan peringatan dan pengingat ibadah finansial otomatis.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 bg-gray-50/60">
                <div>
                  <p className="text-sm font-bold text-gray-900">Pengingat Haul & Jatuh Tempo Zakat</p>
                  <p className="text-xs text-gray-500 mt-0.5">Notifikasi saat harta simpanan telah genap tersimpan 1 tahun Hijriyah/Masehi.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotif('zakatHaul')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifs.zakatHaul ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      notifs.zakatHaul ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 bg-gray-50/60">
                <div>
                  <p className="text-sm font-bold text-gray-900">Peringatan Defisit Cashflow Bulanan</p>
                  <p className="text-xs text-gray-500 mt-0.5">Peringatan dini saat rasio cicilan atau pengeluaran keluarga melewati ambang batas aman.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotif('deficitWarning')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifs.deficitWarning ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      notifs.deficitWarning ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 bg-gray-50/60">
                <div>
                  <p className="text-sm font-bold text-gray-900">Mutiara Hadits & Doa Finansial Harian</p>
                  <p className="text-xs text-gray-500 mt-0.5">Kutipan hadits dan doa keberkahan rezeki halal di beranda dashboard.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotif('dailyHadith')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifs.dailyHadith ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      notifs.dailyHadith ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 bg-gray-50/60">
                <div>
                  <p className="text-sm font-bold text-gray-900">Pengingat Tabungan Haji & Qurban</p>
                  <p className="text-xs text-gray-500 mt-0.5">Pengingat alokasi bulanan target porsi haji dan tabungan hewan qurban Idul Adha.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotif('hajjReminder')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifs.hajjReminder ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      notifs.hajjReminder ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Card 4: Parameter Finansial & Standar Syariah */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Parameter Finansial & Acuan Syariah</h3>
                  <p className="text-xs text-gray-500">Harga emas nisab zakat, asumsi inflasi dasar, dan mata uang.</p>
                </div>
              </div>
              {prefsSaved && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" /> Parameter Tersimpan!
                </span>
              )}
            </div>

            {/* Theme Selector */}
            <div className="space-y-3 pb-5 border-b border-gray-100">
              <div>
                <label className="block text-xs font-bold text-gray-900">
                  Tema Tampilan Aplikasi
                </label>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Pilih gaya visual yang paling nyaman untuk mata Anda saat mengelola keuangan keluarga.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Mode Terang */}
                <button
                  type="button"
                  onClick={() => {
                    setTheme('light');
                    updateSettings({ theme: 'light' });
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    (settings.theme || 'light') === 'light'
                      ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600 dark:border-emerald-500'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Sun className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-gray-900 text-sm">Mode Terang</span>
                      {(settings.theme || 'light') === 'light' && (
                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">Aktif</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-gray-500 leading-snug">
                      Cerah, bersih, dan kontras tajam untuk penggunaan siang hari.
                    </p>
                  </div>
                </button>

                {/* Mode Gelap */}
                <button
                  type="button"
                  onClick={() => {
                    setTheme('dark');
                    updateSettings({ theme: 'dark' });
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    settings.theme === 'dark'
                      ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                    <Moon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-gray-900 text-sm">Mode Gelap</span>
                      {settings.theme === 'dark' && (
                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">Aktif</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-gray-500 leading-snug">
                      Nuansa obsidian & slate yang teduh, nyaman di mata saat minim cahaya.
                    </p>
                  </div>
                </button>

                {/* Ikuti Sistem */}
                <button
                  type="button"
                  onClick={() => {
                    setTheme('system');
                    updateSettings({ theme: 'system' });
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    settings.theme === 'system'
                      ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Laptop className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-gray-900 text-sm">Ikuti Sistem</span>
                      {settings.theme === 'system' && (
                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">Aktif</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-gray-500 leading-snug">
                      Otomatis berganti terang/gelap mengikuti setelan sistem perangkat Anda.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <form onSubmit={handleSavePreferences} className="space-y-4 text-xs font-semibold text-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1.5">Harga Emas Acuan Nisab (Rp/gr)</label>
                  <input
                    type="number"
                    min="500000"
                    step="10000"
                    required
                    value={goldPrice}
                    onChange={(e) => setGoldPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-gray-500">
                    Nisab 85g: {formatRupiah(parseInt(goldPrice || '0', 10) * 85)}
                  </p>
                </div>

                <div>
                  <label className="block mb-1.5">Asumsi Inflasi Tahunan (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.1"
                    required
                    value={inflation}
                    onChange={(e) => setInflation(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-gray-500">Acuan rata-rata BPS: 3.5% - 5.0%</p>
                </div>

                <div>
                  <label className="block mb-1.5">Mata Uang Acuan</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="IDR">IDR (Rupiah Indonesia)</option>
                    <option value="SAR">SAR (Saudi Riyal)</option>
                    <option value="USD">USD (United States Dollar)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition"
                >
                  Simpan Parameter Acuan
                </button>
              </div>
            </form>
          </div>

          {/* Card 5: Manajemen Data, Backup & Privasi */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
                <Download className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Manajemen Data & Privasi Lokal</h3>
                <p className="text-xs text-gray-500">Seluruh data tersimpan secara lokal dan aman di perangkat browser Anda (Offline-First).</p>
              </div>
            </div>

            {importStatus && (
              <div
                className={`p-3 rounded-lg text-xs font-bold ${
                  importStatus.startsWith('Data')
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {importStatus}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Export Button */}
              <div className="rounded-xl border border-gray-200/80 bg-gray-50/70 p-4 space-y-3">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                    <Download className="h-4 w-4 text-emerald-700" />
                    Ekspor Cadangan Data (.JSON)
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Unduh file JSON lengkap berisi identitas profil, arus kas, aset, target, dan riwayat kalkulasi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportData}
                  className="w-full rounded-lg bg-white border border-gray-300 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-100 transition shadow-sm"
                >
                  Unduh Backup Sekarang
                </button>
              </div>

              {/* Import Button */}
              <div className="rounded-xl border border-gray-200/80 bg-gray-50/70 p-4 space-y-3">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                    <Upload className="h-4 w-4 text-teal-600" />
                    Pulihkan Data Cadangan
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Pilih file backup .JSON yang sebelumnya telah Anda simpan untuk memulihkan seluruh data.
                  </p>
                </div>
                <label className="block w-full text-center rounded-lg bg-white border border-gray-300 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer transition shadow-sm">
                  Pilih File JSON
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Reset / Clear Zone */}
            <div className="rounded-xl border border-rose-100 bg-rose-50/40 p-5 space-y-3 mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-rose-600" />
                Zona Berbahaya & Reset
              </h4>
              <p className="text-xs text-rose-700/80">
                Gunakan fitur ini jika Anda ingin mengembalikan data ke simulasi standar atau mengosongkan seluruh riwayat finansial lokal.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(true)}
                  className="rounded-lg border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5 inline mr-1.5" />
                  Reset ke Data Simulasi Standar
                </button>

                <button
                  type="button"
                  onClick={() => setShowClearConfirm(true)}
                  className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition"
                >
                  <Trash2 className="h-3.5 w-3.5 inline mr-1.5" />
                  Hapus Seluruh Data Lokal
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* MODALS */}
      {/* ========================================================================= */}

      {/* Modal Tambah Anggota */}
      <Modal
        isOpen={showAddMember}
        onClose={() => setShowAddMember(false)}
        title={
          <span className="flex items-center gap-2">
            <Users className="h-5 w-5 text-emerald-700" />
            Tambah Anggota Keluarga
          </span>
        }
        description="Data anggota akan memperbarui kalkulasi zakat fitrah & proyeksi biaya hidup."
      >
        <form onSubmit={handleAddMember} className="space-y-4 text-xs font-semibold text-gray-700">
          <div>
            <label className="block mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              placeholder="Contoh: Maryam"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              autoFocus
            />
          </div>

          <div>
            <label className="block mb-1">Hubungan Keluarga</label>
            <select
              value={memberRel}
              onChange={(e) => setMemberRel(e.target.value as any)}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
            >
              <option value="HEAD">Kepala Keluarga</option>
              <option value="SPOUSE">Pasangan (Istri / Suami)</option>
              <option value="CHILD">Anak Kandung</option>
              <option value="DEPENDENT">Orang Tua / Tanggungan Lain</option>
            </select>
          </div>

          <div>
            <label className="block mb-1">Pekerjaan / Aktivitas</label>
            <input
              type="text"
              placeholder="Contoh: Pelajar / Balita / Karyawan"
              value={memberJob}
              onChange={(e) => setMemberJob(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
            >
            </input>
          </div>

          <div>
            <label className="block mb-1">Penghasilan Bulanan (Rp)</label>
            <input
              type="number"
              min="0"
              placeholder="0 jika masih tanggungan"
              value={memberIncome}
              onChange={(e) => setMemberIncome(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowAddMember(false)}
              className="rounded-lg px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 shadow-sm transition"
            >
              Simpan Anggota
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Konfirmasi Reset Data */}
      <Modal
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        title={
          <span className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-emerald-700" />
            Reset ke Data Simulasi?
          </span>
        }
        description="Tindakan ini akan mengembalikan profil, arus kas, aset, target, dan riwayat ke data simulasi default (Keluarga Ahmad & Fatimah)."
      >
        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowResetConfirm(false)}
            className="rounded-lg px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              resetToSampleData();
              setShowResetConfirm(false);
            }}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-800 transition"
          >
            Ya, Reset Data
          </button>
        </div>
      </Modal>

      {/* Modal Konfirmasi Hapus Bersih Data */}
      <Modal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        title={
          <span className="flex items-center gap-2 text-rose-900">
            <Trash2 className="h-5 w-5 text-rose-600" />
            Hapus Seluruh Data Lokal?
          </span>
        }
        description="PERINGATAN: Seluruh data keluarga, anggota, catatan keuangan, dan riwayat kalkulasi akan dikosongkan secara permanen dari browser ini."
      >
        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowClearConfirm(false)}
            className="rounded-lg px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              clearAllData();
              setShowClearConfirm(false);
            }}
            className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-700 transition"
          >
            Hapus Sekarang
          </button>
        </div>
      </Modal>


    </div>
  );
}

export default function PengaturanPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="p-8 text-center text-xs text-gray-400">Memuat pengaturan...</div>}>
        <PengaturanContent />
      </Suspense>
    </AppShell>
  );
}
