// Ported from MyUILibrary (types) onto kit tokens.
import * as React from "react";

export interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  description?: string;
}

export interface MultiSelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  color?: string;
}

export type SearchBarPosition = 'top-center' | 'header' | 'toolbar' | 'inline';

export interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface ActiveFilterTag {
  id: string;
  category: string;
  label: string;
  value: string;
  color?: string;
}

export interface FilterState {
  searchTerm: string;
  dateRange: string; // single-select: 'all' | 'today' | '7d' | '30d' | '90d' | '12m'
  sortBy: string; // single-select: 'newest' | 'oldest' | 'price-high' | 'price-low'
  statuses: string[]; // multi-select: ['completed', 'processing', 'shipped', 'cancelled', 'refunded']
  categories: string[]; // multi-select: ['saas', 'cloud', 'security', 'hardware', 'consulting']
  paymentMethods: string[]; // multi-select: ['credit_card', 'bank_transfer', 'crypto', 'stripe']
}

export type SearchBarPlacement = 'top-center' | 'toolbar' | 'header';
