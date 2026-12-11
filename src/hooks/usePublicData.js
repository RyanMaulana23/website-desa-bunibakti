import { useCallback, useEffect, useRef, useState } from 'react';
import {
  API_CONFIG,
  DEFAULT_TERRITORY_PROFILE,
  DEFAULT_TERRITORY_STATISTICS,
  getBudgetSummary,
} from '../services/api';

const REALTIME_POLL_INTERVAL_MS = 10000;

/**
 * Custom hook untuk menyediakan identitas wilayah serta menyinkronkan data
 * Transparansi Anggaran Warga secara realtime dari Google Sheets publik
 * (polling otomatis tiap 10 detik + sinkronisasi instan saat tab aktif kembali).
 */
export function usePublicData() {
  const [budget, setBudget] = useState(null);
  const [budgetLoading, setBudgetLoading] = useState(true);
  const [budgetRefreshing, setBudgetRefreshing] = useState(false);
  const [budgetError, setBudgetError] = useState(null);
  const inFlightRef = useRef(false);

  const loadBudget = useCallback(async ({ silent = false } = {}) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    if (silent) {
      setBudgetRefreshing(true);
    } else {
      setBudgetLoading(true);
    }

    try {
      const nextBudget = await getBudgetSummary();
      setBudget(nextBudget);
      setBudgetError(null);
    } catch (err) {
      // Pada sinkronisasi latar belakang, pertahankan data terakhir bila sudah tampil
      if (!silent) {
        setBudgetError(err);
      }
    } finally {
      inFlightRef.current = false;
      setBudgetLoading(false);
      setBudgetRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadBudget({ silent: false });

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadBudget({ silent: true });
      }
    }, REALTIME_POLL_INTERVAL_MS);

    const handleResume = () => {
      if (document.visibilityState === 'visible') {
        loadBudget({ silent: true });
      }
    };

    window.addEventListener('focus', handleResume);
    document.addEventListener('visibilitychange', handleResume);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleResume);
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, [loadBudget]);

  const refreshBudget = useCallback(() => {
    loadBudget({ silent: Boolean(budget) });
  }, [loadBudget, budget]);

  return {
    statistics: DEFAULT_TERRITORY_STATISTICS,
    profile: DEFAULT_TERRITORY_PROFILE,
    logoUrl: API_CONFIG.rwLogoUrl,
    budget,
    budgetState: {
      loading: budgetLoading,
      refreshing: budgetRefreshing,
      error: budgetError,
      refresh: refreshBudget,
    },
  };
}
