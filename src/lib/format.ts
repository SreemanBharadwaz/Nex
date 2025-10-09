// Formatting utilities
import { format, formatDistance } from 'date-fns';

export const formatDate = (date: string | Date, formatStr: string = 'MMM dd, yyyy') => {
  try {
    return format(new Date(date), formatStr);
  } catch {
    return date;
  }
};

export const formatDateTime = (date: string | Date) => {
  try {
    return format(new Date(date), 'MMM dd, yyyy HH:mm');
  } catch {
    return date;
  }
};

export const formatRelative = (date: string | Date) => {
  try {
    return formatDistance(new Date(date), new Date(), { addSuffix: true });
  } catch {
    return date;
  }
};

export const formatMoney = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPercent = (value: number, decimals: number = 1) => {
  return `${value.toFixed(decimals)}%`;
};

export const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

export const formatTime = (time: string) => {
  try {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return time;
  }
};

export const formatCurrency = (amount: number, currency: string = 'USD') => {
  return formatMoney(amount, currency);
};

export const formatPercentage = (value: number) => {
  return formatPercent(value * 100, 1);
};