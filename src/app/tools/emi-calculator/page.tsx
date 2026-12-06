"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  Calculator,
  Home,
  Car,
  Briefcase,
  GraduationCap,
  HelpCircle,
  Building2,
  Sun,
  Moon,
  Download,
  Printer,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  Star,
  PiggyBank,
} from 'lucide-react';

type LoanCategory = 'personal' | 'mortgage' | 'vehicle' | 'business' | 'fd' | 'help';
type CountryId = 'LK' | 'US' | 'IN' | 'UK' | 'AE' | 'AU' | 'SG';
type FdPayout = 'maturity' | 'monthly' | 'quarterly' | 'annually';

interface BankRate {
  name: string;
  type: string;
  rating: number;
  rates: Record<Exclude<LoanCategory, 'help'>, number>;
  note: string;
}

interface CountryConfig {
  id: CountryId;
  name: string;
  flag: string;
  currency: string;
  symbol: string;
  defaultPrice: number;
  maxPrice: number;
  stepPrice: number;
  defaultIncome: number;
  banks: BankRate[];
}

const CURRENCIES: Array<{ code: string; symbol: string; name: string }> = [
  { code: 'LKR', symbol: 'Rs.', name: 'Sri Lankan Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'AED', symbol: 'AED ', name: 'UAE Dirham' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
];

const COUNTRIES: Record<CountryId, CountryConfig> = {
  LK: {
    id: 'LK',
    name: 'Sri Lanka',
    flag: '🇱🇰',
    currency: 'LKR',
    symbol: 'Rs.',
    defaultPrice: 2500000,
    maxPrice: 50000000,
    stepPrice: 50000,
    defaultIncome: 250000,
    banks: [
      { name: 'Commercial Bank of Ceylon', type: 'Private Bank', rating: 4.8, rates: { personal: 14.0, mortgage: 12.5, vehicle: 14.5, business: 13.0, fd: 8.5 }, note: 'Fast approval & digital banking' },
      { name: 'Hatton National Bank (HNB)', type: 'Private Bank', rating: 4.7, rates: { personal: 14.25, mortgage: 12.75, vehicle: 14.5, business: 13.25, fd: 8.75 }, note: 'Shanthi home & leasing' },
      { name: 'Sampath Bank', type: 'Private Bank', rating: 4.7, rates: { personal: 14.0, mortgage: 12.5, vehicle: 14.75, business: 13.0, fd: 8.75 }, note: 'Sevana housing & vehicle' },
      { name: 'Nations Trust Bank (NTB)', type: 'Private Bank', rating: 4.6, rates: { personal: 14.5, mortgage: 13.0, vehicle: 15.0, business: 13.5, fd: 9.0 }, note: 'Salaried professionals' },
      { name: 'National Savings Bank (NSB)', type: 'State Bank', rating: 4.6, rates: { personal: 13.25, mortgage: 11.75, vehicle: 13.75, business: 12.5, fd: 9.0 }, note: 'State-backed housing & FDs' },
      { name: 'Standard Chartered Sri Lanka', type: 'Foreign Bank', rating: 4.6, rates: { personal: 14.75, mortgage: 13.25, vehicle: 15.0, business: 13.5, fd: 8.25 }, note: 'Priority & corporate salary' },
      { name: 'HSBC Sri Lanka', type: 'Foreign Bank', rating: 4.6, rates: { personal: 14.5, mortgage: 13.0, vehicle: 14.75, business: 13.5, fd: 8.0 }, note: 'Premier home & personal' },
      { name: 'Bank of Ceylon (BOC)', type: 'State Bank', rating: 4.5, rates: { personal: 13.5, mortgage: 12.0, vehicle: 14.0, business: 12.5, fd: 8.75 }, note: 'Government & salary loans' },
      { name: 'Seylan Bank', type: 'Private Bank', rating: 4.5, rates: { personal: 14.25, mortgage: 12.75, vehicle: 14.75, business: 13.25, fd: 9.0 }, note: 'Flexible personal & home' },
      { name: 'National Development Bank (NDB)', type: 'Private Bank', rating: 4.5, rates: { personal: 14.0, mortgage: 12.5, vehicle: 14.5, business: 12.75, fd: 9.25 }, note: 'SME & project finance' },
      { name: 'DFCC Bank', type: 'Private Bank', rating: 4.5, rates: { personal: 14.0, mortgage: 12.5, vehicle: 14.5, business: 12.75, fd: 9.25 }, note: 'Vardhana & green loans' },
      { name: 'LB Finance', type: 'Finance / Leasing', rating: 4.5, rates: { personal: 16.5, mortgage: 15.0, vehicle: 15.75, business: 15.5, fd: 11.5 }, note: 'High-yield FD & leasing' },
      { name: 'CDB Finance', type: 'Finance / Leasing', rating: 4.5, rates: { personal: 16.25, mortgage: 14.75, vehicle: 15.5, business: 15.25, fd: 11.25 }, note: 'Hybrid & EV leasing + FD' },
      { name: 'Central Finance', type: 'Finance / Leasing', rating: 4.5, rates: { personal: 16.5, mortgage: 15.0, vehicle: 15.75, business: 15.5, fd: 11.25 }, note: 'Established auto leasing' },
      { name: "People's Bank", type: 'State Bank', rating: 4.4, rates: { personal: 13.75, mortgage: 12.25, vehicle: 14.25, business: 12.75, fd: 8.75 }, note: 'Housing & personal schemes' },
      { name: 'Cargills Bank', type: 'Private Bank', rating: 4.4, rates: { personal: 14.5, mortgage: 13.0, vehicle: 15.0, business: 13.5, fd: 9.5 }, note: 'Retail & agri financing' },
      { name: 'Amana Bank', type: 'Islamic Bank', rating: 4.4, rates: { personal: 14.25, mortgage: 12.75, vehicle: 14.75, business: 13.25, fd: 9.0 }, note: 'Sharia-compliant Mudarabah' },
      { name: 'SMIB (State Mortgage Bank)', type: 'State Housing', rating: 4.4, rates: { personal: 13.5, mortgage: 11.9, vehicle: 14.0, business: 12.75, fd: 9.25 }, note: 'Dedicated home mortgages' },
      { name: 'LOLC Finance', type: 'Finance / Leasing', rating: 4.4, rates: { personal: 16.75, mortgage: 15.25, vehicle: 16.0, business: 15.75, fd: 11.5 }, note: 'Islandwide vehicle & FD' },
      { name: 'Vallibel Finance', type: 'Finance / Leasing', rating: 4.4, rates: { personal: 16.5, mortgage: 15.0, vehicle: 15.9, business: 15.5, fd: 11.75 }, note: 'Auto & high-yield FD' },
      { name: "People's Leasing (PLC)", type: 'Finance / Leasing', rating: 4.4, rates: { personal: 16.25, mortgage: 14.75, vehicle: 15.5, business: 15.0, fd: 11.25 }, note: 'Vehicle & fleet leasing' },
      { name: 'Pan Asia Bank', type: 'Private Bank', rating: 4.3, rates: { personal: 14.75, mortgage: 13.25, vehicle: 15.25, business: 13.75, fd: 9.75 }, note: 'Sammana & personal loans' },
      { name: 'Union Bank of Colombo', type: 'Private Bank', rating: 4.3, rates: { personal: 14.75, mortgage: 13.25, vehicle: 15.0, business: 13.5, fd: 9.5 }, note: 'SME & personal credit' },
      { name: 'Regional Development Bank (RDB)', type: 'State Bank', rating: 4.3, rates: { personal: 13.5, mortgage: 12.0, vehicle: 14.0, business: 12.25, fd: 9.25 }, note: 'Rural & micro enterprise' },
      { name: 'Sanasa Development Bank (SDB)', type: 'Development Bank', rating: 4.3, rates: { personal: 14.5, mortgage: 13.0, vehicle: 14.75, business: 13.25, fd: 9.75 }, note: 'Cooperative & SME FDs' },
      { name: 'HDFC Bank Sri Lanka', type: 'Housing Bank', rating: 4.3, rates: { personal: 13.75, mortgage: 12.1, vehicle: 14.25, business: 13.0, fd: 9.5 }, note: 'Housing & EPF-backed' },
    ],
  },
  IN: {
    id: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    symbol: '₹',
    defaultPrice: 1500000,
    maxPrice: 30000000,
    stepPrice: 50000,
    defaultIncome: 120000,
    banks: [
      { name: 'State Bank of India (SBI)', type: 'Public Bank', rating: 4.6, rates: { personal: 11.15, mortgage: 8.5, vehicle: 8.85, business: 10.25, fd: 6.8 }, note: 'Lowest home loan base' },
      { name: 'HDFC Bank', type: 'Private Bank', rating: 4.7, rates: { personal: 10.75, mortgage: 8.75, vehicle: 9.2, business: 11.0, fd: 7.25 }, note: 'Quick digital sanction' },
      { name: 'ICICI Bank', type: 'Private Bank', rating: 4.6, rates: { personal: 10.85, mortgage: 8.75, vehicle: 9.1, business: 11.25, fd: 7.2 }, note: 'Pre-approved salary offers' },
      { name: 'Axis Bank', type: 'Private Bank', rating: 4.5, rates: { personal: 11.25, mortgage: 8.85, vehicle: 9.3, business: 11.5, fd: 7.2 }, note: 'Flexible tenure' },
    ],
  },
  US: {
    id: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    symbol: '$',
    defaultPrice: 50000,
    maxPrice: 2000000,
    stepPrice: 1000,
    defaultIncome: 7500,
    banks: [
      { name: 'Chase Bank', type: 'National Bank', rating: 4.6, rates: { personal: 11.5, mortgage: 6.65, vehicle: 6.9, business: 9.5, fd: 4.25 }, note: 'Auto & 30-yr fixed' },
      { name: 'Bank of America', type: 'National Bank', rating: 4.5, rates: { personal: 11.2, mortgage: 6.5, vehicle: 6.75, business: 9.2, fd: 4.15 }, note: 'Preferred Rewards discount' },
      { name: 'SoFi / Marcus', type: 'Online Lender', rating: 4.7, rates: { personal: 9.9, mortgage: 6.4, vehicle: 6.8, business: 8.9, fd: 4.65 }, note: 'Zero origination fee options' },
      { name: 'Credit Unions (Avg)', type: 'Credit Union', rating: 4.8, rates: { personal: 8.9, mortgage: 6.15, vehicle: 5.95, business: 8.2, fd: 4.8 }, note: 'Member-owned lower APR' },
    ],
  },
  UK: {
    id: 'UK',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    symbol: '£',
    defaultPrice: 40000,
    maxPrice: 1500000,
    stepPrice: 1000,
    defaultIncome: 4500,
    banks: [
      { name: 'HSBC UK', type: 'High Street Bank', rating: 4.5, rates: { personal: 6.5, mortgage: 4.5, vehicle: 6.9, business: 7.5, fd: 4.4 }, note: 'Fixed-rate mortgages' },
      { name: 'Barclays', type: 'High Street Bank', rating: 4.5, rates: { personal: 6.7, mortgage: 4.6, vehicle: 7.1, business: 7.8, fd: 4.35 }, note: 'Flexible overpayment' },
      { name: 'Lloyds / Halifax', type: 'High Street Bank', rating: 4.6, rates: { personal: 6.4, mortgage: 4.45, vehicle: 6.8, business: 7.4, fd: 4.45 }, note: 'First-time buyer plans' },
    ],
  },
  AE: {
    id: 'AE',
    name: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    symbol: 'AED ',
    defaultPrice: 150000,
    maxPrice: 5000000,
    stepPrice: 5000,
    defaultIncome: 20000,
    banks: [
      { name: 'Emirates NBD', type: 'Major Bank', rating: 4.7, rates: { personal: 6.5, mortgage: 4.25, vehicle: 5.5, business: 7.5, fd: 4.5 }, note: 'Salary transfer rates' },
      { name: 'Abu Dhabi Commercial (ADCB)', type: 'Major Bank', rating: 4.6, rates: { personal: 6.75, mortgage: 4.35, vehicle: 5.75, business: 7.8, fd: 4.6 }, note: 'Islamic & conventional' },
      { name: 'Dubai Islamic Bank', type: 'Islamic Bank', rating: 4.6, rates: { personal: 6.6, mortgage: 4.3, vehicle: 5.6, business: 7.6, fd: 4.55 }, note: 'Murabaha profit rate' },
    ],
  },
  AU: {
    id: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    symbol: 'A$',
    defaultPrice: 60000,
    maxPrice: 2000000,
    stepPrice: 1000,
    defaultIncome: 8000,
    banks: [
      { name: 'Commonwealth Bank (CBA)', type: 'Big 4 Bank', rating: 4.6, rates: { personal: 10.5, mortgage: 6.15, vehicle: 7.5, business: 8.5, fd: 4.7 }, note: 'Offset account options' },
      { name: 'ANZ / Westpac / NAB', type: 'Big 4 Bank', rating: 4.5, rates: { personal: 10.2, mortgage: 6.1, vehicle: 7.4, business: 8.4, fd: 4.65 }, note: 'Variable & fixed splits' },
    ],
  },
  SG: {
    id: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    symbol: 'S$',
    defaultPrice: 80000,
    maxPrice: 3000000,
    stepPrice: 1000,
    defaultIncome: 7000,
    banks: [
      { name: 'DBS / POSB', type: 'Local Bank', rating: 4.8, rates: { personal: 5.8, mortgage: 3.1, vehicle: 3.28, business: 5.5, fd: 3.1 }, note: 'HDB & private property' },
      { name: 'OCBC / UOB', type: 'Local Bank', rating: 4.7, rates: { personal: 6.0, mortgage: 3.15, vehicle: 3.35, business: 5.6, fd: 3.15 }, note: 'Fixed 2–3 yr packages' },
    ],
  },
};

const LOAN_MODES: Array<{ id: LoanCategory; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'personal', label: 'Personal Loan', icon: Briefcase },
  { id: 'mortgage', label: 'Home / Mortgage', icon: Home },
  { id: 'vehicle', label: 'Vehicle Finance', icon: Car },
  { id: 'business', label: 'Business / Education', icon: GraduationCap },
  { id: 'fd', label: 'Fixed Deposit (FD)', icon: PiggyBank },
  { id: 'help', label: 'Financial Help Guide', icon: HelpCircle },
];

export default function EmiCalculatorPage() {
  const [countryId, setCountryId] = useState<CountryId>('LK');
  const [currencyCode, setCurrencyCode] = useState<string>('LKR');
  const [loanCategory, setLoanCategory] = useState<LoanCategory>('personal');

  const country = COUNTRIES[countryId];
  const activeCurrency = CURRENCIES.find((c) => c.code === currencyCode) || {
    code: country.currency,
    symbol: country.symbol,
    name: country.currency,
  };
  const [assetPrice, setAssetPrice] = useState<number>(country.defaultPrice);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(13.5);
  const [tenureYears, setTenureYears] = useState<number>(5);
  const [extraMonthly, setExtraMonthly] = useState<number>(0);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(country.defaultIncome);
  const [existingMonthlyDebt, setExistingMonthlyDebt] = useState<number>(0);
  const [vehicleType, setVehicleType] = useState<'brand_new' | 'used' | 'ev' | 'commercial'>('brand_new');
  const [propertyType, setPropertyType] = useState<'house' | 'condo' | 'land' | 'construction'>('house');
  const [businessCollateral, setBusinessCollateral] = useState<'unsecured' | 'secured'>('unsecured');
  const [selectedBankName, setSelectedBankName] = useState<string>('Commercial Bank of Ceylon');
  const [showAllBanks, setShowAllBanks] = useState<boolean>(false);
  const [bankFilter, setBankFilter] = useState<string>('');
  const [bankSort, setBankSort] = useState<'default' | 'rate-asc' | 'rate-desc' | 'rating-desc' | 'name-asc'>('default');
  const [fdPayout, setFdPayout] = useState<FdPayout>('maturity');
  const [fdSeniorBonus, setFdSeniorBonus] = useState<boolean>(false);

  const [showSchedule, setShowSchedule] = useState<boolean>(true);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const handleCountryChange = (nextId: CountryId) => {
    setCountryId(nextId);
    const cfg = COUNTRIES[nextId];
    setCurrencyCode(cfg.currency);
    setAssetPrice(cfg.defaultPrice);
    setMonthlyIncome(cfg.defaultIncome);
    const firstBank = cfg.banks[0];
    if (firstBank) {
      setSelectedBankName(firstBank.name);
      const catKey = loanCategory === 'help' ? 'personal' : loanCategory;
      setInterestRate(firstBank.rates[catKey]);
    }
  };

  const handleCategoryChange = (nextCat: LoanCategory) => {
    setLoanCategory(nextCat);
    if (nextCat === 'mortgage') {
      const minDown = propertyType === 'house' ? 20 : propertyType === 'land' ? 30 : 25;
      setDownPaymentPct(minDown);
      if (tenureYears < 5) setTenureYears(15);
    } else if (nextCat === 'vehicle') {
      const minDown = vehicleType === 'ev' ? 20 : vehicleType === 'brand_new' ? 25 : vehicleType === 'used' ? 35 : 40;
      setDownPaymentPct(minDown);
      if (tenureYears > 7) setTenureYears(5);
    } else if (nextCat === 'personal') {
      setDownPaymentPct(0);
      if (tenureYears > 7) setTenureYears(5);
    } else if (nextCat === 'business') {
      setDownPaymentPct(businessCollateral === 'secured' ? 25 : 0);
    } else if (nextCat !== 'help') {
      setDownPaymentPct(0);
    }

    if (nextCat !== 'help') {
      const bank = country.banks.find((b) => b.name === selectedBankName) || country.banks[0];
      if (bank) setInterestRate(bank.rates[nextCat]);
    }
  };

  const effectiveDownPct =
    loanCategory === 'personal' || loanCategory === 'fd' || (loanCategory === 'business' && businessCollateral === 'unsecured')
      ? 0
      : downPaymentPct;
  const downPaymentAmount = Math.round((assetPrice * effectiveDownPct) / 100);
  const principal = Math.max(0, assetPrice - downPaymentAmount);

  const calc = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = Math.max(1, tenureYears * 12);
    let emi = 0;
    if (r > 0) {
      emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    } else {
      emi = principal / n;
    }

    // Standard amortization + Extra prepayment simulation
    let balance = principal;
    let totalInterestPaid = 0;
    let monthsActual = 0;
    const yearlyRows: Array<{
      year: number;
      principalPaid: number;
      interestPaid: number;
      endingBalance: number;
    }> = [];

    let yrPrincipal = 0;
    let yrInterest = 0;

    for (let m = 1; m <= n && balance > 0.5; m++) {
      const interestForMonth = balance * r;
      let principalForMonth = emi - interestForMonth + extraMonthly;
      if (principalForMonth > balance) principalForMonth = balance;
      balance -= principalForMonth;
      totalInterestPaid += interestForMonth;
      yrPrincipal += principalForMonth;
      yrInterest += interestForMonth;
      monthsActual = m;

      if (m % 12 === 0 || balance <= 0.5) {
        yearlyRows.push({
          year: Math.ceil(m / 12),
          principalPaid: Math.round(yrPrincipal),
          interestPaid: Math.round(yrInterest),
          endingBalance: Math.max(0, Math.round(balance)),
        });
        yrPrincipal = 0;
        yrInterest = 0;
      }
    }

    const baseTotalInterest = Math.max(0, emi * n - principal);
    const interestSaved = Math.max(0, baseTotalInterest - totalInterestPaid);
    const monthsSaved = Math.max(0, n - monthsActual);
    const totalPayment = principal + totalInterestPaid;
    const totalMonthlyDebt = emi + existingMonthlyDebt;
    const incomeRatio = monthlyIncome > 0 ? (totalMonthlyDebt / monthlyIncome) * 100 : 0;

    return {
      emi,
      totalInterestPaid,
      totalPayment,
      interestSaved,
      monthsSaved,
      yearlyRows,
      incomeRatio,
      totalMonthlyDebt,
      principalPct: totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 100,
    };
  }, [principal, interestRate, tenureYears, extraMonthly, monthlyIncome, existingMonthlyDebt]);

  const underwriting = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = Math.max(1, tenureYears * 12);

    const maxDbrPct =
      loanCategory === 'mortgage' ? 50 : loanCategory === 'business' && businessCollateral === 'secured' ? 55 : 45;
    const maxAllowedEmi = Math.max(0, (monthlyIncome * maxDbrPct) / 100 - existingMonthlyDebt);
    const emiBasedMaxLoan =
      r > 0 ? (maxAllowedEmi * (1 - Math.pow(1 + r, -n))) / r : maxAllowedEmi * n;

    let maxLtvPct: number | null = null;
    let ltvMaxLoan: number | null = null;
    let maxTenureRec = 30;
    let criteriaSummary = '';

    if (loanCategory === 'personal') {
      const salaryCap = monthlyIncome * 15;
      const maxEligible = Math.max(0, Math.round(Math.min(emiBasedMaxLoan, salaryCap)));
      maxTenureRec = 7;
      criteriaSummary =
        'Personal Loans are unsecured and based on your Net Monthly Salary & existing commitments (max 45% DBR, up to 15× monthly salary). No property valuation or down payment required.';
      const overIncome = principal > maxEligible;
      const tenureWarn = tenureYears > maxTenureRec;
      return {
        maxDbrPct,
        maxAllowedEmi,
        emiBasedMaxLoan: Math.round(emiBasedMaxLoan),
        maxLtvPct,
        ltvMaxLoan,
        actualLtvPct: null as number | null,
        maxEligible,
        overLtv: false,
        overIncome,
        tenureWarn,
        maxTenureRec,
        minDownPct: 0,
        isEligible: !overIncome && calc.incomeRatio <= maxDbrPct && !tenureWarn,
        criteriaSummary,
      };
    }

    if (loanCategory === 'vehicle') {
      maxLtvPct = vehicleType === 'ev' ? 80 : vehicleType === 'brand_new' ? 75 : vehicleType === 'used' ? 65 : 60;
      ltvMaxLoan = Math.round((assetPrice * maxLtvPct) / 100);
      maxTenureRec = 7;
      criteriaSummary = `Vehicle Finance is capped by assessed Vehicle Valuation (${maxLtvPct}% max LTV for ${
        vehicleType === 'ev'
          ? 'Electric Vehicles'
          : vehicleType === 'brand_new'
            ? 'Brand New'
            : vehicleType === 'used'
              ? 'Used / Reconditioned'
              : 'Commercial / 2-3 Wheeler'
      }) AND your Income DBR (max ${maxDbrPct}%).`;
    } else if (loanCategory === 'mortgage') {
      maxLtvPct = propertyType === 'house' ? 80 : propertyType === 'land' ? 70 : 75;
      ltvMaxLoan = Math.round((assetPrice * maxLtvPct) / 100);
      maxTenureRec = 30;
      criteriaSummary = `Home / Mortgage Loans are capped by assessed Property Valuation (${maxLtvPct}% max LTV for ${
        propertyType === 'house'
          ? 'Primary Home'
          : propertyType === 'condo'
            ? 'Apartment / Condo'
            : propertyType === 'land'
              ? 'Bare Land'
              : 'Construction'
      }) AND your Income DBR (max ${maxDbrPct}%).`;
    } else if (loanCategory === 'business') {
      if (businessCollateral === 'secured') {
        maxLtvPct = 75;
        ltvMaxLoan = Math.round((assetPrice * 75) / 100);
        maxTenureRec = 15;
        criteriaSummary =
          'Collateral-backed Business/Education Loans lend up to 75% of pledged property/FD valuation and up to 55% of monthly cashflow/income.';
      } else {
        ltvMaxLoan = Math.round(monthlyIncome * 12);
        maxTenureRec = 5;
        criteriaSummary =
          'Unsecured Business/Education Loans rely on monthly cashflow/income & guarantor strength (max 45% DBR, ~12× monthly income).';
      }
    }

    const actualLtvPct = assetPrice > 0 ? Math.round((principal / assetPrice) * 100) : 0;
    const minDownPct = maxLtvPct !== null ? 100 - maxLtvPct : 0;
    const maxEligible = Math.max(
      0,
      Math.round(ltvMaxLoan !== null ? Math.min(ltvMaxLoan, emiBasedMaxLoan) : emiBasedMaxLoan)
    );
    const overLtv = maxLtvPct !== null && actualLtvPct > maxLtvPct;
    const overIncome = principal > Math.round(emiBasedMaxLoan) || calc.incomeRatio > maxDbrPct;
    const tenureWarn = tenureYears > maxTenureRec;

    return {
      maxDbrPct,
      maxAllowedEmi,
      emiBasedMaxLoan: Math.round(emiBasedMaxLoan),
      maxLtvPct,
      ltvMaxLoan,
      actualLtvPct,
      maxEligible,
      overLtv,
      overIncome,
      tenureWarn,
      maxTenureRec,
      minDownPct,
      isEligible: !overLtv && !overIncome && !tenureWarn,
      criteriaSummary,
    };
  }, [
    loanCategory,
    interestRate,
    tenureYears,
    monthlyIncome,
    existingMonthlyDebt,
    principal,
    assetPrice,
    vehicleType,
    propertyType,
    businessCollateral,
    calc.incomeRatio,
  ]);

  const fdCalc = useMemo(() => {
    const effectiveRate = interestRate + (fdSeniorBonus ? 1.0 : 0);
    const r = effectiveRate / 100;
    const t = tenureYears;
    let maturity = assetPrice;
    let periodicPayout = 0;
    if (fdPayout === 'maturity') {
      maturity = assetPrice * Math.pow(1 + r / 12, 12 * t);
    } else if (fdPayout === 'monthly') {
      periodicPayout = (assetPrice * r) / 12;
      maturity = assetPrice + periodicPayout * 12 * t;
    } else if (fdPayout === 'quarterly') {
      periodicPayout = (assetPrice * r) / 4;
      maturity = assetPrice + periodicPayout * 4 * t;
    } else {
      periodicPayout = assetPrice * r;
      maturity = assetPrice + periodicPayout * t;
    }
    const interestEarned = Math.max(0, maturity - assetPrice);
    return { effectiveRate, maturity, interestEarned, periodicPayout };
  }, [assetPrice, interestRate, tenureYears, fdPayout, fdSeniorBonus]);

  const handleExportCsv = () => {
    const header = 'Year,Principal Paid,Interest Paid,Ending Balance\n';
    const body = calc.yearlyRows
      .map((r) => `${r.year},${r.principalPaid},${r.interestPaid},${r.endingBalance}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `loan-schedule-${activeCurrency.code.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded amortization schedule (.CSV)');
  };

  const fmt = (val: number) => `${activeCurrency.symbol}${Math.round(val).toLocaleString()}`;

  return (
    <div className="fixed inset-0 z-[90] w-full h-[100dvh] overflow-hidden flex flex-col bg-[#F3F5F8] dark:bg-[#0B0F17] text-[#0F172A] dark:text-slate-100 transition-colors">
      {/* TOP BAR */}
      <header className="h-[52px] shrink-0 bg-white dark:bg-[#111827] border-b border-[#E5E7EB] dark:border-slate-800 px-3 sm:px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 hover:bg-[#EFF6FF] dark:hover:bg-slate-700 text-[12px] font-semibold shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Tools</span>
            <span className="sm:hidden">Tools</span>
          </Link>
          <div className="min-w-0">
            <div className="text-[14px] font-bold truncate flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#2563EB] shrink-0" />
              Loan, Mortgage &amp; Vehicle Finance Studio
            </div>
            <div className="text-[11px] text-[#94A3B8] truncate">
              {country.flag} {country.name} ({activeCurrency.code}) • Bank Rate Comparison • 100% Offline
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            aria-label="Select Country"
            value={countryId}
            onChange={(e) => handleCountryChange(e.target.value as CountryId)}
            className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] dark:bg-blue-600/20 border border-[#2563EB]/30 text-[#2563EB] dark:text-blue-300 text-xs font-bold outline-none cursor-pointer"
          >
            {Object.values(COUNTRIES).map((c) => (
              <option key={c.id} value={c.id}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Select Currency"
            value={activeCurrency.code}
            onChange={(e) => setCurrencyCode(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 text-xs font-bold font-mono outline-none cursor-pointer"
          >
            {CURRENCIES.map((cur) => (
              <option key={cur.code} value={cur.code}>
                {cur.code} ({cur.symbol.trim()})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" /> .CSV
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT RAIL */}
        <aside className={`hidden md:flex shrink-0 bg-white dark:bg-[#111827] border-r border-[#E5E7EB] dark:border-slate-800 hidden md:flex flex-col transition-all duration-200 ${railCollapsed ? 'w-[44px]' : 'w-[240px]'}`}>
          {railCollapsed ? (
            <div className="flex flex-col items-center py-3">
              <button type="button" onClick={() => setRailCollapsed(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="p-3 border-b border-[#E5E7EB] dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Finance Type</span>
                  <button type="button" onClick={() => setRailCollapsed(true)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    <PanelLeftClose className="w-4 h-4" />
                  </button>
                </div>
                {LOAN_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = loanCategory === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleCategoryChange(m.id)}
                      className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                        active
                          ? 'bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400'
                          : 'text-[#475569] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {m.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Quick Presets
                </div>
                {[
                  { label: `Personal (${activeCurrency.symbol}${(country.defaultPrice * 0.4).toLocaleString()})`, cat: 'personal' as LoanCategory, amt: Math.round(country.defaultPrice * 0.4), yrs: 3 },
                  { label: `Vehicle (${activeCurrency.symbol}${(country.defaultPrice * 2).toLocaleString()})`, cat: 'vehicle' as LoanCategory, amt: Math.round(country.defaultPrice * 2), yrs: 5 },
                  { label: `Home (${activeCurrency.symbol}${(country.defaultPrice * 5).toLocaleString()})`, cat: 'mortgage' as LoanCategory, amt: Math.round(country.defaultPrice * 5), yrs: 15 },
                  { label: `Business (${activeCurrency.symbol}${(country.defaultPrice * 1.5).toLocaleString()})`, cat: 'business' as LoanCategory, amt: Math.round(country.defaultPrice * 1.5), yrs: 4 },
                  { label: `Fixed Deposit (${activeCurrency.symbol}${(country.defaultPrice * 0.8).toLocaleString()})`, cat: 'fd' as LoanCategory, amt: Math.round(country.defaultPrice * 0.8), yrs: 1 },
                ].map((pr) => (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => {
                      handleCategoryChange(pr.cat);
                      setAssetPrice(pr.amt);
                      setTenureYears(pr.yrs);
                      showToast(`Loaded ${pr.label}`);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 hover:border-[#2563EB]/40 border border-transparent text-xs font-semibold cursor-pointer"
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 min-w-0">
          {toastMsg && (
            <div className="fixed top-20 right-6 z-50 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold shadow-xl flex items-center gap-2 border border-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {toastMsg}
            </div>
          )}

          {/* Mobile Mode Switcher */}
          <div className="flex md:hidden gap-1.5 overflow-x-auto pb-3">
            {LOAN_MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleCategoryChange(m.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                    loanCategory === m.id ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white dark:bg-slate-800 border-[#E5E7EB] dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {m.label}
                </button>
              );
            })}
          </div>

          {loanCategory === 'help' ? (
            <div className="w-full space-y-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#2563EB]" /> Plain-English Financial Help Guide
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 space-y-1.5">
                    <div className="font-bold text-sm text-[#2563EB]">1. Personal Loans = Salary &amp; DBR</div>
                    <p className="text-slate-600 dark:text-slate-300">
                      Personal loans are <strong>unsecured</strong> (no property or down payment). Banks check your <strong>Net Monthly Salary</strong> minus <strong>Existing EMIs</strong> (keeping total Debt Burden Ratio ≤ <strong>45%</strong>) and typically cap loans at <strong>10×–15× monthly income</strong> for up to 5–7 years.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 space-y-1.5">
                    <div className="font-bold text-sm text-emerald-600">2. Vehicle &amp; Mortgage = Valuation (LTV) + Income</div>
                    <p className="text-slate-600 dark:text-slate-300">
                      Banks finance a percentage (<strong>LTV — Loan-to-Value</strong>) of the <strong>assessed property or vehicle valuation</strong> (e.g., 75%–80% for homes/new cars, 60%–65% for used/commercial vehicles) AND still verify your monthly income can cover the EMI.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 space-y-1.5">
                    <div className="font-bold text-sm text-amber-600">3. Existing Debt (DBR / FOIR)</div>
                    <p className="text-slate-600 dark:text-slate-300">
                      If you already pay credit card installments, leases, or other loans, banks subtract them from your allowable EMI capacity before approving a new loan.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 space-y-1.5">
                    <div className="font-bold text-sm text-violet-600">4. Extra Monthly Prepayment</div>
                    <p className="text-slate-600 dark:text-slate-300">
                      Paying even a small extra amount each month goes straight to reducing your Principal, which can shave years off your loan and save huge interest!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full space-y-5">
              {/* Top KPI Summary */}
              {loanCategory === 'fd' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border-2 border-emerald-500/40 shadow-sm">
                    <div className="text-[11px] font-bold uppercase text-slate-400">FD Maturity Value</div>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                      {fmt(fdCalc.maturity)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">After {tenureYears} yr(s) @ {fdCalc.effectiveRate}%</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                    <div className="text-[11px] font-bold uppercase text-slate-400">Deposit Principal</div>
                    <div className="text-2xl font-black font-mono mt-1">{fmt(assetPrice)}</div>
                    <div className="text-[11px] text-slate-500 mt-1">Initial lump-sum deposit</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                    <div className="text-[11px] font-bold uppercase text-slate-400">Total Interest Earned</div>
                    <div className="text-2xl font-black text-[#2563EB] dark:text-blue-400 font-mono mt-1">{fmt(fdCalc.interestEarned)}</div>
                    <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                      +{assetPrice > 0 ? Math.round((fdCalc.interestEarned / assetPrice) * 100) : 0}% total return
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      {fdPayout === 'maturity' ? 'Compounding Mode' : `${fdPayout} Interest Payout`}
                    </div>
                    <div className="text-2xl font-black text-amber-500 font-mono mt-1">
                      {fdPayout === 'maturity' ? 'Monthly' : fmt(fdCalc.periodicPayout)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {fdSeniorBonus ? 'Includes +1.0% Senior Bonus' : 'Standard FD rate'}
                    </div>
                  </div>
                </div>
              ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border-2 border-[#2563EB]/40 shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-slate-400">Monthly EMI Payment</div>
                  <div className="text-2xl font-black text-[#2563EB] dark:text-blue-400 font-mono mt-1">
                    {fmt(calc.emi)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">For {tenureYears} yrs ({tenureYears * 12} months)</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-slate-400">Borrowed Principal</div>
                  <div className="text-2xl font-black font-mono mt-1">{fmt(principal)}</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {underwriting.actualLtvPct !== null && underwriting.maxLtvPct !== null
                      ? `LTV ${underwriting.actualLtvPct}% (Max ${underwriting.maxLtvPct}% • ${effectiveDownPct}% down)`
                      : loanCategory === 'personal'
                        ? 'Unsecured (Salary-based, 0% down)'
                        : effectiveDownPct > 0
                          ? `After ${effectiveDownPct}% down (${fmt(downPaymentAmount)})`
                          : '100% financed'}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-slate-400">Total Interest Payable</div>
                  <div className="text-2xl font-black text-amber-500 font-mono mt-1">{fmt(calc.totalInterestPaid)}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                    {calc.interestSaved > 0 ? `Saved ${fmt(calc.interestSaved)} via extra pay!` : `${100 - calc.principalPct}% of total cost`}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-slate-400">Total DBR &amp; Eligibility</div>
                  <div className={`text-xl font-black mt-1 flex items-center gap-1.5 ${underwriting.isEligible ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {underwriting.isEligible ? <ShieldCheck className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    {Math.round(calc.incomeRatio)}% DBR
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Max Eligible: <strong className="font-mono text-slate-700 dark:text-slate-200">{fmt(underwriting.maxEligible)}</strong> (Cap {underwriting.maxDbrPct}%)
                  </div>
                </div>
              </div>
              )}

              {/* Category-Specific Bank Underwriting & Eligibility Banner */}
              {loanCategory !== 'fd' && (
                <div
                  className={`p-4 rounded-2xl border text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
                    underwriting.isEligible
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                      : 'bg-amber-50/80 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      {underwriting.isEligible ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                      <span>
                        {underwriting.isEligible
                          ? 'Meets Typical Bank Criteria'
                          : underwriting.overLtv
                            ? `Exceeds Max LTV (${underwriting.actualLtvPct}% vs ${underwriting.maxLtvPct}% cap)`
                            : underwriting.overIncome
                              ? `Exceeds Income / Salary Limit (Max ${fmt(underwriting.maxEligible)})`
                              : `Tenure (${tenureYears} yrs) exceeds typical ${underwriting.maxTenureRec}-yr limit`}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {underwriting.criteriaSummary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {underwriting.overLtv && (
                      <button
                        type="button"
                        onClick={() => {
                          setDownPaymentPct(underwriting.minDownPct);
                          showToast(`Set minimum ${underwriting.minDownPct}% down payment`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] cursor-pointer"
                      >
                        Set Min {underwriting.minDownPct}% Down
                      </button>
                    )}
                    {underwriting.overIncome && underwriting.maxEligible > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const targetAsset =
                            effectiveDownPct > 0 && effectiveDownPct < 100
                              ? Math.round(underwriting.maxEligible / (1 - effectiveDownPct / 100))
                              : underwriting.maxEligible;
                          setAssetPrice(targetAsset);
                          showToast(`Adjusted to max eligible ${fmt(underwriting.maxEligible)}`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-[11px] cursor-pointer"
                      >
                        Apply Max Eligible ({fmt(underwriting.maxEligible)})
                      </button>
                    )}
                    {underwriting.tenureWarn && (
                      <button
                        type="button"
                        onClick={() => {
                          setTenureYears(underwriting.maxTenureRec);
                          showToast(`Set tenure to ${underwriting.maxTenureRec} years`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-bold text-[11px] cursor-pointer"
                      >
                        Set Max {underwriting.maxTenureRec} Yrs
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Sliders & Inputs */}
                <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-5">
                  {/* Category-Specific Asset / Collateral Criteria */}
                  {(loanCategory === 'vehicle' || loanCategory === 'mortgage' || loanCategory === 'business') && (
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 text-xs flex flex-wrap items-center justify-between gap-3">
                      {loanCategory === 'vehicle' && (
                        <>
                          <span className="font-bold text-slate-600 dark:text-slate-300">Vehicle Valuation Category (LTV Cap)</span>
                          <select
                            value={vehicleType}
                            onChange={(e) => {
                              const next = e.target.value as 'brand_new' | 'used' | 'ev' | 'commercial';
                              setVehicleType(next);
                              const minD = next === 'ev' ? 20 : next === 'brand_new' ? 25 : next === 'used' ? 35 : 40;
                              setDownPaymentPct(minD);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 font-semibold outline-none cursor-pointer"
                          >
                            <option value="brand_new">Brand New / Unregistered (Max 75% LTV)</option>
                            <option value="used">Used / Reconditioned (Max 65% LTV)</option>
                            <option value="ev">Electric Vehicle / EV (Max 80% LTV)</option>
                            <option value="commercial">Commercial / 2–3 Wheeler (Max 60% LTV)</option>
                          </select>
                        </>
                      )}
                      {loanCategory === 'mortgage' && (
                        <>
                          <span className="font-bold text-slate-600 dark:text-slate-300">Property Valuation Type (LTV Cap)</span>
                          <select
                            value={propertyType}
                            onChange={(e) => {
                              const next = e.target.value as 'house' | 'condo' | 'land' | 'construction';
                              setPropertyType(next);
                              const minD = next === 'house' ? 20 : next === 'land' ? 30 : 25;
                              setDownPaymentPct(minD);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 font-semibold outline-none cursor-pointer"
                          >
                            <option value="house">Primary Home / House (Max 80% LTV)</option>
                            <option value="condo">Apartment / Condo (Max 75% LTV)</option>
                            <option value="land">Bare Land / Investment (Max 70% LTV)</option>
                            <option value="construction">Construction / Renovation (Max 75% LTV)</option>
                          </select>
                        </>
                      )}
                      {loanCategory === 'business' && (
                        <>
                          <span className="font-bold text-slate-600 dark:text-slate-300">Security / Collateral Basis</span>
                          <select
                            value={businessCollateral}
                            onChange={(e) => {
                              const next = e.target.value as 'unsecured' | 'secured';
                              setBusinessCollateral(next);
                              setDownPaymentPct(next === 'secured' ? 25 : 0);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 font-semibold outline-none cursor-pointer"
                          >
                            <option value="unsecured">Unsecured / Guarantor (Cashflow-based)</option>
                            <option value="secured">Property / FD Backed (Max 75% LTV)</option>
                          </select>
                        </>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-500 mb-1">
                        {loanCategory === 'fd'
                          ? 'Fixed Deposit Amount'
                          : loanCategory === 'mortgage'
                            ? 'Property Valuation / Price'
                            : loanCategory === 'vehicle'
                              ? 'Vehicle Valuation / Price'
                              : loanCategory === 'business' && businessCollateral === 'secured'
                                ? 'Collateral Valuation'
                                : 'Requested Loan Amount'}{' '}
                        ({activeCurrency.code})
                      </label>
                      <input
                        type="number"
                        value={assetPrice}
                        onChange={(e) => setAssetPrice(Math.max(0, Number(e.target.value)))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 font-mono font-bold text-sm outline-none"
                      />
                      <input
                        type="range"
                        min={country.stepPrice}
                        max={country.maxPrice}
                        step={country.stepPrice}
                        value={Math.min(assetPrice, country.maxPrice)}
                        onChange={(e) => setAssetPrice(Number(e.target.value))}
                        className="w-full mt-2 accent-[#2563EB]"
                      />
                    </div>

                    {loanCategory !== 'fd' && (
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block font-bold text-slate-500 mb-1">Net Monthly Income ({activeCurrency.code})</label>
                          <input
                            type="number"
                            value={monthlyIncome}
                            onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                            className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 font-mono font-bold text-sm outline-none"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-500 mb-1">Existing EMIs ({activeCurrency.code})</label>
                          <input
                            type="number"
                            min={0}
                            value={existingMonthlyDebt}
                            onChange={(e) => setExistingMonthlyDebt(Math.max(0, Number(e.target.value)))}
                            className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 font-mono font-bold text-sm outline-none"
                          />
                        </div>
                        <p className="col-span-2 text-[10px] text-slate-400">
                          Banks check Total DBR = (New EMI + Existing EMIs) ÷ Net Income.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className={`grid grid-cols-1 ${loanCategory === 'personal' || loanCategory === 'fd' || (loanCategory === 'business' && businessCollateral === 'unsecured') ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4 text-xs`}>
                    <div>
                      <div className="flex justify-between font-bold text-slate-500 mb-1">
                        <span>Interest Rate (APR)</span>
                        <span className="text-[#2563EB]">{interestRate}%</span>
                      </div>
                      <input
                        type="number"
                        step={0.1}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
                        className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 font-mono font-bold outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-slate-500 mb-1">
                        <span>Tenure (Years)</span>
                        <span className="text-[#2563EB]">{tenureYears} yrs</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={loanCategory === 'personal' || loanCategory === 'vehicle' ? 10 : 30}
                        value={tenureYears}
                        onChange={(e) => setTenureYears(Number(e.target.value))}
                        className="w-full mt-2 accent-[#2563EB]"
                      />
                    </div>

                    {loanCategory !== 'personal' && loanCategory !== 'fd' && !(loanCategory === 'business' && businessCollateral === 'unsecured') && (
                      <div>
                        <div className="flex justify-between font-bold text-slate-500 mb-1">
                          <span>Down Payment {underwriting.minDownPct > 0 ? `(Min ${underwriting.minDownPct}%)` : ''}</span>
                          <span className={underwriting.overLtv ? 'text-rose-500' : 'text-emerald-600'}>{downPaymentPct}%</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={70}
                          step={5}
                          value={downPaymentPct}
                          onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                          className="w-full mt-2 accent-[#10B981]"
                        />
                      </div>
                    )}
                  </div>

                  {loanCategory === 'fd' && (
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-bold text-slate-500 mb-1">Interest Payout</label>
                        <select value={fdPayout} onChange={(e) => setFdPayout(e.target.value as FdPayout)} className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 font-semibold outline-none">
                          <option value="maturity">At Maturity (Compounded)</option>
                          <option value="monthly">Monthly Payout</option>
                          <option value="quarterly">Quarterly Payout</option>
                          <option value="annually">Annual Payout</option>
                        </select>
                      </div>
                      <label className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 flex items-center justify-between cursor-pointer font-semibold self-end">
                        <span>Senior Citizen (+1.0% p.a.)</span>
                        <input type="checkbox" checked={fdSeniorBonus} onChange={(e) => setFdSeniorBonus(e.target.checked)} className="accent-[#10B981]" />
                      </label>
                    </div>
                  )}

                  {loanCategory !== 'fd' && (
                    <>
                      {/* Extra Monthly Prepayment */}
                      <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E5E7EB] dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <TrendingDown className="w-4 h-4 text-emerald-500" />
                          <div>
                            <div className="font-bold">Extra Monthly Prepayment (Optional)</div>
                            <div className="text-[11px] text-slate-500">
                              {calc.monthsSaved > 0
                                ? `Finishes ${calc.monthsSaved} month(s) early & saves ${fmt(calc.interestSaved)}!`
                                : 'Pay extra monthly to finish your loan faster'}
                            </div>
                          </div>
                        </div>
                        <input
                          type="number"
                          min={0}
                          step={country.stepPrice / 10}
                          value={extraMonthly}
                          onChange={(e) => setExtraMonthly(Math.max(0, Number(e.target.value)))}
                          className="w-36 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 font-mono font-bold outline-none"
                        />
                      </div>

                      {/* Principal vs Interest Ratio Bar */}
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between font-semibold">
                          <span className="text-[#2563EB]">Principal: {calc.principalPct}% ({fmt(principal)})</span>
                          <span className="text-amber-500">Interest: {100 - calc.principalPct}% ({fmt(calc.totalInterestPaid)})</span>
                        </div>
                        <div className="w-full h-3 rounded-full overflow-hidden flex bg-amber-400">
                          <div className="h-full bg-[#2563EB]" style={{ width: `${calc.principalPct}%` }} />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Bank Comparison Table (Default 20 + Show More + Star Ratings) */}
                <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#2563EB]" /> {country.name} Institutions ({country.banks.length})
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <select
                        aria-label="Sort institutions"
                        value={bankSort}
                        onChange={(e) => setBankSort(e.target.value as 'default' | 'rate-asc' | 'rate-desc' | 'rating-desc' | 'name-asc')}
                        className="px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[11px] font-semibold outline-none cursor-pointer"
                      >
                        <option value="default">Sort: Featured</option>
                        <option value="rate-asc">Rate: Low → High</option>
                        <option value="rate-desc">Rate: High → Low</option>
                        <option value="rating-desc">Rating: High → Low</option>
                        <option value="name-asc">Name: A → Z</option>
                      </select>
                      <input
                        type="text"
                        value={bankFilter}
                        onChange={(e) => setBankFilter(e.target.value)}
                        placeholder="Filter bank..."
                        className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[11px] outline-none w-28 sm:w-32"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    {(() => {
                      const q = bankFilter.trim().toLowerCase();
                      const base = q
                        ? country.banks.filter((b) => b.name.toLowerCase().includes(q) || b.type.toLowerCase().includes(q))
                        : [...country.banks];
                      const sorted =
                        bankSort === 'rate-asc'
                          ? [...base].sort((a, b) => a.rates[loanCategory] - b.rates[loanCategory])
                          : bankSort === 'rate-desc'
                            ? [...base].sort((a, b) => b.rates[loanCategory] - a.rates[loanCategory])
                            : bankSort === 'rating-desc'
                              ? [...base].sort((a, b) => b.rating - a.rating)
                              : bankSort === 'name-asc'
                                ? [...base].sort((a, b) => a.name.localeCompare(b.name))
                                : base;
                      const filtered = q || showAllBanks ? sorted : sorted.slice(0, 20);
                      return filtered.map((b) => {
                        const rate = b.rates[loanCategory];
                        const mr = rate / 12 / 100;
                        const n = tenureYears * 12;
                        const bEmi = mr > 0 ? (principal * mr * Math.pow(1 + mr, n)) / (Math.pow(1 + mr, n) - 1) : principal / n;
                        const active = selectedBankName === b.name;
                        return (
                          <div
                            key={b.name}
                            onClick={() => {
                              setSelectedBankName(b.name);
                              setInterestRate(rate);
                              showToast(`Applied ${b.name} (${rate}%)`);
                            }}
                            className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-2 ${
                              active
                                ? 'bg-[#EFF6FF] dark:bg-blue-600/15 border-[#2563EB]/40'
                                : 'bg-[#F8FAFC] dark:bg-slate-800/60 border-[#E5E7EB] dark:border-slate-700 hover:border-[#2563EB]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate flex items-center gap-1.5">
                                <span className="truncate">{b.name}</span>
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 text-[10px] font-bold shrink-0">
                                  <Star className="w-2.5 h-2.5 fill-amber-400" /> {b.rating.toFixed(1)}
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-400">{b.type} • {rate}% APR • {b.note}</div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-xs font-black font-mono text-[#2563EB] dark:text-blue-400">
                                {loanCategory === 'fd'
                                  ? fmt(assetPrice * Math.pow(1 + (rate + (fdSeniorBonus ? 1 : 0)) / 100 / 12, 12 * tenureYears))
                                  : `${fmt(bEmi)}/mo`}
                              </div>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                  {!bankFilter.trim() && country.banks.length > 20 && (
                    <button
                      type="button"
                      onClick={() => setShowAllBanks((v) => !v)}
                      className="w-full py-2 rounded-xl bg-[#EFF6FF] dark:bg-blue-600/20 hover:bg-blue-100 text-[#2563EB] dark:text-blue-400 text-xs font-bold cursor-pointer"
                    >
                      {showAllBanks ? 'Show Top 20 Only' : `Show More Institutions (+${country.banks.length - 20} more)`}
                    </button>
                  )}
                </div>
              </div>

              {/* Yearly Amortization Schedule */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Year-by-Year Repayment Schedule
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowSchedule((s) => !s)}
                    className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                  >
                    {showSchedule ? 'Hide Schedule' : 'Show Schedule'}
                  </button>
                </div>

                {showSchedule && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] dark:border-slate-800 text-slate-400">
                          <th className="py-2 pr-4">Year</th>
                          <th className="py-2 pr-4">Principal Paid</th>
                          <th className="py-2 pr-4">Interest Paid</th>
                          <th className="py-2">Remaining Balance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {calc.yearlyRows.map((row) => (
                          <tr key={row.year} className="border-b border-[#F1F5F9] dark:border-slate-800/60">
                            <td className="py-2 pr-4 font-bold">Year {row.year}</td>
                            <td className="py-2 pr-4 text-emerald-600 dark:text-emerald-400">{fmt(row.principalPaid)}</td>
                            <td className="py-2 pr-4 text-amber-500">{fmt(row.interestPaid)}</td>
                            <td className="py-2 font-bold">{fmt(row.endingBalance)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Copyright (c) 2026 Isuru Sameera (https://adins.lk)
