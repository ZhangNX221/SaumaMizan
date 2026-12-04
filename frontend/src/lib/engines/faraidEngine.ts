export interface FaraidInput {
  totalEstateValue: number; // Total harta warisan kotor
  funeralCost: number; // Biaya pengurusan jenazah
  debts: number; // Pelunasan hutang pewaris
  wills: number; // Wasiat (maksimal 1/3 sisa setelah hutang/jenazah)
  deceasedGender: 'MALE' | 'FEMALE';
  hasSpouse: boolean; // Istri jika pewaris pria, atau Suami jika pewaris wanita
  sonsCount: number;
  daughtersCount: number;
  fatherAlive: boolean;
  motherAlive: boolean;
}

export interface HeirShare {
  relationship: string;
  count: number;
  fractionLabel: string;
  sharePercentage: number;
  totalAmount: number;
  amountPerPerson: number;
  dalilNote: string;
}

export interface FaraidResult {
  grossEstate: number;
  totalDeductions: number;
  netEstateForDistribution: number;
  heirs: HeirShare[];
  undistributedAmount: number; // Sisa untuk ashabah di luar kalkulator ini (saudara, paman) atau radd
  shariaNotes: string[];
}

export function calculateFaraid(input: FaraidInput): FaraidResult {
  const {
    totalEstateValue,
    funeralCost,
    debts,
    wills,
    deceasedGender,
    hasSpouse,
    sonsCount,
    daughtersCount,
    fatherAlive,
    motherAlive,
  } = input;

  const preDeductions = Math.max(0, funeralCost) + Math.max(0, debts);
  const estateAfterDebts = Math.max(0, totalEstateValue - preDeductions);

  // Wasiat maksimal 1/3 dari sisa
  const maxWills = estateAfterDebts / 3;
  const actualWills = Math.min(Math.max(0, wills), maxWills);

  const netEstate = Math.max(0, estateAfterDebts - actualWills);

  const hasChildren = sonsCount > 0 || daughtersCount > 0;
  const heirs: HeirShare[] = [];
  let allocatedFraction = 0;

  // 1. Pasangan (Suami / Istri)
  if (hasSpouse) {
    if (deceasedGender === 'FEMALE') {
      // Suami: 1/4 jika ada anak, 1/2 jika tidak ada
      const frac = hasChildren ? 1 / 4 : 1 / 2;
      const fracLabel = hasChildren ? '1/4 (Ada anak)' : '1/2 (Tanpa anak)';
      allocatedFraction += frac;
      heirs.push({
        relationship: 'Suami',
        count: 1,
        fractionLabel: fracLabel,
        sharePercentage: frac * 100,
        totalAmount: Math.round(netEstate * frac),
        amountPerPerson: Math.round(netEstate * frac),
        dalilNote: 'QS. An-Nisa: 12',
      });
    } else {
      // Istri: 1/8 jika ada anak, 1/4 jika tidak ada
      const frac = hasChildren ? 1 / 8 : 1 / 4;
      const fracLabel = hasChildren ? '1/8 (Ada anak)' : '1/4 (Tanpa anak)';
      allocatedFraction += frac;
      heirs.push({
        relationship: 'Istri',
        count: 1,
        fractionLabel: fracLabel,
        sharePercentage: frac * 100,
        totalAmount: Math.round(netEstate * frac),
        amountPerPerson: Math.round(netEstate * frac),
        dalilNote: 'QS. An-Nisa: 12',
      });
    }
  }

  // 2. Ibu
  if (motherAlive) {
    // Ibu: 1/6 jika ada anak, 1/3 jika tidak ada anak.
    // Gharrawain: bersama pasangan dan ayah, 1/3 dihitung dari sisa setelah bagian pasangan.
    const isGharrawain = !hasChildren && hasSpouse && fatherAlive;
    const frac = hasChildren ? 1 / 6 : isGharrawain ? (1 - allocatedFraction) / 3 : 1 / 3;
    const fracLabel = hasChildren
      ? '1/6 (Ada anak)'
      : isGharrawain
        ? '1/3 dari sisa (Gharrawain)'
        : '1/3 (Tanpa anak)';
    allocatedFraction += frac;
    heirs.push({
      relationship: 'Ibu Kandung',
      count: 1,
      fractionLabel: fracLabel,
      sharePercentage: frac * 100,
      totalAmount: Math.round(netEstate * frac),
      amountPerPerson: Math.round(netEstate * frac),
      dalilNote: 'QS. An-Nisa: 11',
    });
  }

  // 3. Ayah
  if (fatherAlive) {
    // Ayah: 1/6 jika ada anak laki-laki
    // Jika hanya anak perempuan atau tanpa anak, ayah mendapat 1/6 + ashabah
    const frac = hasChildren ? 1 / 6 : 0; // jika tanpa anak, ayah nanti mengambil ashabah (sisa)
    if (frac > 0) {
      allocatedFraction += frac;
      heirs.push({
        relationship: 'Ayah Kandung',
        count: 1,
        fractionLabel: '1/6 (Ada anak)',
        sharePercentage: frac * 100,
        totalAmount: Math.round(netEstate * frac),
        amountPerPerson: Math.round(netEstate * frac),
        dalilNote: 'QS. An-Nisa: 11',
      });
    }
  }

  // 4. Sisa Harta (Ashabah) atau Bagian Anak
  const remainingFraction = Math.max(0, 1 - allocatedFraction);
  const remainingAmount = Math.round(netEstate * remainingFraction);

  if (sonsCount > 0) {
    // Anak laki-laki dan perempuan menjadi Ashabah bil Ghair (2 : 1)
    const sonWeight = sonsCount * 2;
    const daughterWeight = daughtersCount * 1;
    const totalWeights = sonWeight + daughterWeight;

    if (totalWeights > 0 && remainingAmount > 0) {
      const perWeightAmount = remainingAmount / totalWeights;
      const totalSonsAmount = Math.round(perWeightAmount * sonWeight);
      const totalDaughtersAmount = Math.round(perWeightAmount * daughterWeight);

      heirs.push({
        relationship: 'Anak Laki-laki',
        count: sonsCount,
        fractionLabel: `Ashabah (Porsi 2 : 1)`,
        sharePercentage: (totalSonsAmount / (netEstate || 1)) * 100,
        totalAmount: totalSonsAmount,
        amountPerPerson: Math.round(totalSonsAmount / sonsCount),
        dalilNote: 'QS. An-Nisa: 11 (Bagian seorang anak laki-laki sama dengan dua orang anak perempuan)',
      });

      if (daughtersCount > 0) {
        heirs.push({
          relationship: 'Anak Perempuan',
          count: daughtersCount,
          fractionLabel: `Ashabah bil Ghair (Porsi 1)`,
          sharePercentage: (totalDaughtersAmount / (netEstate || 1)) * 100,
          totalAmount: totalDaughtersAmount,
          amountPerPerson: Math.round(totalDaughtersAmount / daughtersCount),
          dalilNote: 'QS. An-Nisa: 11',
        });
      }
    }
  } else if (daughtersCount > 0) {
    // Hanya anak perempuan (Dzawil Furudh): 1 anak = 1/2, >=2 anak = 2/3
    const daughterFrac = daughtersCount === 1 ? 1 / 2 : 2 / 3;
    const daughterFracLabel = daughtersCount === 1 ? '1/2 (Tunggal)' : '2/3 (Lebih dari 1)';
    const totalDaughterAmount = Math.round(netEstate * daughterFrac);
    allocatedFraction += daughterFrac;

    heirs.push({
      relationship: 'Anak Perempuan',
      count: daughtersCount,
      fractionLabel: daughterFracLabel,
      sharePercentage: daughterFrac * 100,
      totalAmount: totalDaughterAmount,
      amountPerPerson: Math.round(totalDaughterAmount / daughtersCount),
      dalilNote: 'QS. An-Nisa: 11',
    });

    // Jika masih ada sisa dan ayah hidup, sisa ke ayah
    const residualAfterDaughters = Math.max(0, remainingAmount - totalDaughterAmount);
    if (fatherAlive && residualAfterDaughters > 0) {
      heirs.push({
        relationship: 'Ayah Kandung (Sisa Ashabah)',
        count: 1,
        fractionLabel: 'Ashabah Sisa',
        sharePercentage: (residualAfterDaughters / (netEstate || 1)) * 100,
        totalAmount: residualAfterDaughters,
        amountPerPerson: residualAfterDaughters,
        dalilNote: 'Hadits Riwayat Bukhari & Muslim',
      });
    }
  } else if (fatherAlive && remainingAmount > 0) {
    // Tidak ada anak sama sekali, sisa mutlak untuk ayah
    heirs.push({
      relationship: 'Ayah Kandung (Ashabah)',
      count: 1,
      fractionLabel: 'Ashabah Sisa Harta',
      sharePercentage: (remainingAmount / (netEstate || 1)) * 100,
      totalAmount: remainingAmount,
      amountPerPerson: remainingAmount,
      dalilNote: 'QS. An-Nisa: 11',
    });
  }

  // 'Aul: jumlah bagian pasti melebihi harta, jadi semua bagian dikecilkan sebanding.
  if (allocatedFraction > 1 + 1e-9) {
    for (const heir of heirs) {
      heir.fractionLabel += " → 'Aul";
      heir.sharePercentage /= allocatedFraction;
      heir.totalAmount = Math.round(heir.totalAmount / allocatedFraction);
      heir.amountPerPerson = Math.round(heir.totalAmount / heir.count);
    }
  }

  const hasResiduaryHeir = sonsCount > 0 || fatherAlive;
  const undistributedAmount = hasResiduaryHeir
    ? 0
    : Math.round(netEstate * Math.max(0, 1 - allocatedFraction));

  const shariaNotes = [
    'Harta waris wajib dibagikan setelah melunasi biaya jenazah, hutang, dan wasiat (maksimal sepertiga).',
    'Simulasi ini mengacu pada hukum waris Islam (Faraid) Dzawil Furudh dan Ashabah yang bersumber dari Al-Qur\'an surat An-Nisa.',
    'Untuk kasus khusus yang melibatkan saudara kandung/seayah/seibu atau kakek, disarankan konsultasi langsung dengan ahli fiqih mawaris.',
  ];

  return {
    grossEstate: totalEstateValue,
    totalDeductions: preDeductions + actualWills,
    netEstateForDistribution: netEstate,
    heirs,
    undistributedAmount,
    shariaNotes,
  };
}
