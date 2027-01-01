import type { FamilyDocument } from '../types';
import type { ChildEducationPlan } from '../engines/educationEngine';

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

function ageFromBirthDate(birthDate: string | undefined, now: Date): number | null {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) age--;
  return age >= 0 ? age : null;
}

export function deriveZakatDefaults(doc: FamilyDocument) {
  const zakatable = doc.assets.filter((a) => a.isZakatable);
  const goldValue = sum(zakatable.filter((a) => a.category === 'EMAS'), (a) => a.value);
  const goldPrice = doc.settings.goldPricePerGram || 1_450_000;
  const goldGrams = Math.round(goldValue / goldPrice);
  const cashAndSavings = sum(zakatable.filter((a) => a.category === 'KAS' || a.category === 'TABUNGAN'), (a) => a.value);
  const deposits = sum(zakatable.filter((a) => a.category === 'DEPOSITO_SYARIAH'), (a) => a.value);
  const stocksAndFunds = sum(
    zakatable.filter((a) => a.category === 'REKSADANA_SYARIAH' || a.category === 'SAHAM_SYARIAH' || a.category === 'SUKUK'),
    (a) => a.value
  );
  const receivables = sum(zakatable.filter((a) => a.category === 'PIUTANG'), (a) => a.value);
  const otherAssets = sum(zakatable.filter((a) => a.category === 'USAHA'), (a) => a.value);

  const monthlySalary = sum(doc.incomes.filter((i) => i.category === 'GAJI'), (i) => i.amount);
  const otherMonthlyIncome = sum(doc.incomes.filter((i) => i.category !== 'GAJI'), (i) => i.amount);
  const basicCategories = ['KEBUTUHAN_POKOK', 'TEMPAT_TINGGAL', 'MAKANAN', 'TRANSPORT', 'PENDIDIKAN', 'KESEHATAN'];
  const monthlyNeeds = sum(doc.expenses.filter((e) => basicCategories.includes(e.category)), (e) => e.amount);

  const hasMalData = zakatable.length > 0;
  const hasProfesiData = doc.incomes.length > 0;

  return {
    fromFamily: hasMalData || hasProfesiData,
    goldGrams: hasMalData ? goldGrams : 60,
    cashAndSavings: hasMalData ? cashAndSavings : 45_000_000,
    deposits: hasMalData ? deposits : 65_000_000,
    stocksAndFunds: hasMalData ? stocksAndFunds : 55_000_000,
    receivables: hasMalData ? receivables : 0,
    otherAssets: hasMalData ? otherAssets : 0,
    dueDebts: 0,
    monthlySalary: hasProfesiData ? monthlySalary : 18_000_000,
    otherMonthlyIncome: hasProfesiData ? otherMonthlyIncome : 6_000_000,
    monthlyNeeds: doc.expenses.length > 0 ? monthlyNeeds : 8_000_000,
    fitrahPersons: doc.members.length || 4,
  };
}

export function derivePensionDefaults(doc: FamilyDocument, now: Date = new Date()) {
  const head = doc.members.find((m) => m.relationship === 'HEAD') ?? doc.members[0];
  const rawAge = ageFromBirthDate(head?.birthDate, now);
  const currentAge = rawAge !== null ? Math.min(58, Math.max(20, rawAge)) : 30;
  const totalExpense = sum(doc.expenses, (e) => e.amount);
  const retirementGoal = doc.goals.find((g) => g.type === 'RETIREMENT');
  const investedTotal = sum(
    doc.assets.filter((a) => ['EMAS', 'REKSADANA_SYARIAH', 'SAHAM_SYARIAH', 'SUKUK'].includes(a.category)),
    (a) => a.value
  );

  const currentSavings = retirementGoal?.currentAmount ?? (investedTotal > 0 ? investedTotal : 50_000_000);
  const fromFamily = totalExpense > 0 || rawAge !== null || Boolean(retirementGoal) || investedTotal > 0;

  return {
    fromFamily,
    currentAge,
    retirementAge: Math.max(currentAge + 1, 55),
    currentMonthlyExpense: totalExpense > 0 ? totalExpense : 8_000_000,
    currentSavings,
  };
}

export function deriveEducationDefaults(doc: FamilyDocument, now: Date = new Date()): {
  fromFamily: boolean;
  plans: ChildEducationPlan[];
} {
  const children = doc.members.filter((m) => m.relationship === 'CHILD');
  if (children.length === 0) {
    return {
      fromFamily: false,
      plans: [
        { id: 'edu-contoh-1', childName: 'Contoh Anak 1 (SD)', currentAge: 5, targetLevel: 'SD', targetAge: 7, costToday: 25_000_000, currentSavings: 10_000_000 },
        { id: 'edu-contoh-2', childName: 'Contoh Anak 1 (S1)', currentAge: 5, targetLevel: 'S1', targetAge: 18, costToday: 120_000_000, currentSavings: 15_000_000 },
      ],
    };
  }

  const eduGoals = doc.goals.filter((g) => g.type === 'EDUCATION');
  const sharedSavings = eduGoals.length > 0 ? Math.round(sum(eduGoals, (g) => g.currentAmount) / children.length) : 0;

  const plans: ChildEducationPlan[] = children.map((child, idx) => {
    const computedAge = ageFromBirthDate(child.birthDate, now);
    const currentAge = computedAge !== null ? Math.min(17, Math.max(0, computedAge)) : 5;
    const nextLevel: ChildEducationPlan['targetLevel'] =
      currentAge < 4 ? 'TK' : currentAge < 7 ? 'SD' : currentAge < 12 ? 'SMP' : currentAge < 15 ? 'SMA' : 'S1';
    const targetAge =
      nextLevel === 'TK' ? 4 : nextLevel === 'SD' ? 7 : nextLevel === 'SMP' ? 12 : nextLevel === 'SMA' ? 15 : 18;
    const costToday =
      nextLevel === 'TK' ? 15_000_000 : nextLevel === 'SD' ? 25_000_000 : nextLevel === 'SMP' ? 35_000_000 : nextLevel === 'SMA' ? 45_000_000 : 120_000_000;

    return {
      id: `edu-${child.id}-${idx}`,
      childName: child.name,
      currentAge,
      targetLevel: nextLevel,
      targetAge: Math.max(currentAge + 1, targetAge),
      costToday,
      currentSavings: sharedSavings,
    };
  });

  return { fromFamily: true, plans };
}

export function deriveHajjDefaults(doc: FamilyDocument, now: Date = new Date()) {
  const hajjGoal = doc.goals.find((g) => g.type === 'HAJJ' || g.type === 'UMRAH');
  const adults = doc.members.filter((m) => m.relationship === 'HEAD' || m.relationship === 'SPOUSE').length;

  let type: 'HAJJ_REGULAR' | 'HAJJ_PLUS' | 'UMRAH' = 'HAJJ_REGULAR';
  if (hajjGoal?.type === 'UMRAH') type = 'UMRAH';
  else if (hajjGoal && /plus|khusus/i.test(hajjGoal.name)) type = 'HAJJ_PLUS';

  let targetYears = 7;
  if (hajjGoal?.targetDate) {
    const target = new Date(hajjGoal.targetDate);
    if (!Number.isNaN(target.getTime())) {
      const diffYears = Math.round((target.getTime() - now.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      targetYears = Math.min(15, Math.max(1, diffYears));
    }
  }

  return {
    fromFamily: Boolean(hajjGoal),
    type,
    pilgrimCount: adults > 0 ? adults : 2,
    targetYears,
    currentSavings: hajjGoal ? hajjGoal.currentAmount : 35_000_000,
  };
}
