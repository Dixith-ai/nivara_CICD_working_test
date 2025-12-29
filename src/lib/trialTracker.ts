import { scansAPI } from './api';

const TRIAL_STORAGE_KEY = 'nivara_trials';
const MAX_TRIALS = 3;

export interface TrialRecord {
  timestamp: number;
  imageData?: string;
  result?: any;
}

// Legacy localStorage functions (for backward compatibility during migration)
export const getTrialCount = async (): Promise<number> => {
  try {
    const token = localStorage.getItem('authToken');
    if (!token) {
      // Fallback to localStorage if not logged in
      const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
      if (!stored) return 0;
      const trials: TrialRecord[] = JSON.parse(stored);
      return trials.length;
    }

    // Use API if logged in
    const data = await scansAPI.getTrialCount();
    return data.used;
  } catch {
    // Fallback to localStorage
    const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
    if (!stored) return 0;
    const trials: TrialRecord[] = JSON.parse(stored);
    return trials.length;
  }
};

export const getRemainingTrials = async (): Promise<number> => {
  try {
    const token = localStorage.getItem('authToken');
    if (!token) {
      const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
      if (!stored) return MAX_TRIALS;
      const trials: TrialRecord[] = JSON.parse(stored);
      return Math.max(0, MAX_TRIALS - trials.length);
    }

    const data = await scansAPI.getTrialCount();
    return data.remaining;
  } catch {
    const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
    if (!stored) return MAX_TRIALS;
    const trials: TrialRecord[] = JSON.parse(stored);
    return Math.max(0, MAX_TRIALS - trials.length);
  }
};

export const canUseTrial = async (): Promise<boolean> => {
  const remaining = await getRemainingTrials();
  return remaining > 0;
};

export const recordTrial = async (imageData?: string, result?: any): Promise<boolean> => {
  try {
    const token = localStorage.getItem('authToken');
    if (!token) {
      // Fallback to localStorage if not logged in
      const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
      const trials: TrialRecord[] = stored ? JSON.parse(stored) : [];
      
      if (trials.length >= MAX_TRIALS) {
        return false;
      }

      trials.push({
        timestamp: Date.now(),
        imageData,
        result,
      });

      localStorage.setItem(TRIAL_STORAGE_KEY, JSON.stringify(trials));
      return true;
    }

    // If logged in, trials are tracked via the database
    // This function is mainly for backward compatibility
    return true;
  } catch {
    return false;
  }
};

export const getTrialHistory = (): TrialRecord[] => {
  try {
    const stored = localStorage.getItem(TRIAL_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

export const clearTrials = (): void => {
  try {
    localStorage.removeItem(TRIAL_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
};

