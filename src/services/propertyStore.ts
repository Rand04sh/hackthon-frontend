import type { Property } from '../types/property';
import type { ListingType, PropertyType } from '../types/property';
import type { PropertyFilters } from '../types/filters';
import { mockProperties } from './mockProperties';

const ACCOUNTS_KEY = 'shafaf_accounts';
const SESSION_KEY = 'shafaf_session';
const PROPERTIES_KEY = 'shafaf_properties';
const FAVORITES_KEY = 'shafaf_favorites';
const SAVED_SEARCHES_KEY = 'shafaf_saved_searches';
const REVIEWS_KEY = 'shafaf_reviews';
const REPORTS_KEY = 'shafaf_reports';

export interface LocalAccount {
  name: string;
  email: string;
  password: string;
  role: 'seeker' | 'owner' | 'admin';
  status?: 'active' | 'suspended';
}

export function updateAccountStatus(email: string, status: NonNullable<LocalAccount['status']>) {
  const accounts = getAccounts();
  const accountIndex = accounts.findIndex((account) => account.email === email);
  if (accountIndex === -1) return false;
  accounts[accountIndex] = { ...accounts[accountIndex], status };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return true;
}

export interface LocalSession {
  name: string;
  email: string;
  role: 'seeker' | 'owner' | 'admin';
}

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  listingType: ListingType | 'all';
  propertyType: PropertyType | 'all';
  filters: PropertyFilters;
  createdAt: string;
  ownerEmail: string;
}

export interface PropertyReview {
  id: string;
  targetType: 'property' | 'owner';
  targetId: string;
  authorEmail: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface PropertyReport {
  id: string;
  propertyId: string;
  propertyTitle: string;
  reporterEmail: string;
  reporterName: string;
  reason: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export function registerAccount(account: LocalAccount) {
  const accounts = getAccounts();
  const normalizedEmail = account.email.trim().toLowerCase();
  const existing = accounts.find((item) => item.email.toLowerCase() === normalizedEmail);
  if (existing) return null;

  const normalizedAccount = { ...account, email: normalizedEmail };
  accounts.push(normalizedAccount);
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return normalizedAccount;
}

export function getAccounts(): LocalAccount[] {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as LocalAccount[];
  } catch {
    return [];
  }
}

export function loginAccount(email: string, password: string): LocalSession | null {
  const account = getAccounts().find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase()
      && item.password === password
      && item.status !== 'suspended',
  );
  if (!account) return null;

  const session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function createLocalSession(name: string, email: string, role: LocalSession['role']) {
  const session = { name, email: email.trim().toLowerCase(), role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getSession(): LocalSession | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as LocalSession | null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSavedProperties(): Property[] {
  try {
    return JSON.parse(localStorage.getItem(PROPERTIES_KEY) ?? '[]') as Property[];
  } catch {
    return [];
  }
}

export function getAllProperties(): Property[] {
  const savedProperties = getSavedProperties();
  const savedIds = new Set(savedProperties.map((property) => property.id));
  return [
    ...savedProperties,
    ...mockProperties.filter((property) => !savedIds.has(property.id)),
  ];
}

export function saveProperty(property: Property) {
  localStorage.setItem(PROPERTIES_KEY, JSON.stringify([property, ...getSavedProperties()]));
}

export function updateSavedPropertyStatus(
  id: string,
  status: Property['status'],
  rejectionReason?: string,
) {
  const reason = rejectionReason?.trim() ?? '';
  if (status === 'rejected' && reason.length < 5) return false;
  const properties = getSavedProperties();
  const propertyIndex = properties.findIndex((property) => property.id === id);
  if (propertyIndex === -1) {
    const mockProperty = mockProperties.find((property) => property.id === id);
    if (!mockProperty) return false;
    properties.push(mockProperty);
  }

  const selectedIndex = properties.findIndex((property) => property.id === id);
  properties[selectedIndex] = {
    ...properties[selectedIndex],
    status,
    rejectionReason: status === 'rejected' ? reason : undefined,
    isVerified: status === 'active',
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
  return true;
}

export function updateSavedProperty(id: string, updates: Pick<Property, 'title' | 'description' | 'price' | 'currency'>) {
  if (!updates.title.trim() || updates.description.trim().length < 20 || !Number.isFinite(updates.price) || updates.price <= 0) {
    return false;
  }
  const properties = getSavedProperties();
  const propertyIndex = properties.findIndex((property) => property.id === id);
  if (propertyIndex === -1) return false;

  properties[propertyIndex] = {
    ...properties[propertyIndex],
    ...updates,
    status: 'pending',
    rejectionReason: undefined,
    isVerified: false,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
  return true;
}

export function getFavoriteIds() {
  const session = getSession();
  if (!session) return [];
  try {
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '{}') as Record<string, string[]>;
    return favorites[session.email] ?? [];
  } catch {
    return [];
  }
}

export function toggleFavorite(id: string) {
  const session = getSession();
  if (session?.role !== 'seeker') return false;

  const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '{}') as Record<string, string[]>;
  const current = favorites[session.email] ?? [];
  favorites[session.email] = current.includes(id)
    ? current.filter((favoriteId) => favoriteId !== id)
    : [...current, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return true;
}

export function getSavedSearches() {
  const session = getSession();
  if (!session) return [];
  try {
    const savedSearches = JSON.parse(localStorage.getItem(SAVED_SEARCHES_KEY) ?? '{}') as Record<string, SavedSearch[]>;
    return savedSearches[session.email] ?? [];
  } catch {
    return [];
  }
}

export function saveSearch(search: Omit<SavedSearch, 'id' | 'createdAt' | 'ownerEmail'>) {
  const session = getSession();
  if (session?.role !== 'seeker') return false;

  const savedSearches = JSON.parse(localStorage.getItem(SAVED_SEARCHES_KEY) ?? '{}') as Record<string, SavedSearch[]>;
  const current = savedSearches[session.email] ?? [];
  savedSearches[session.email] = [{
    ...search,
    id: `search-${Date.now()}`,
    createdAt: new Date().toISOString(),
    ownerEmail: session.email,
  }, ...current];
  localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(savedSearches));
  return true;
}

export function deleteSavedSearch(id: string) {
  const session = getSession();
  if (!session) return false;
  const savedSearches = JSON.parse(localStorage.getItem(SAVED_SEARCHES_KEY) ?? '{}') as Record<string, SavedSearch[]>;
  savedSearches[session.email] = (savedSearches[session.email] ?? []).filter((search) => search.id !== id);
  localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(savedSearches));
  return true;
}

export function getReviews(targetType: PropertyReview['targetType'], targetId: string) {
  try {
    const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) ?? '[]') as PropertyReview[];
    return reviews.filter((review) => review.targetType === targetType && review.targetId === targetId);
  } catch {
    return [];
  }
}

export function saveReview(
  targetType: PropertyReview['targetType'],
  targetId: string,
  rating: number,
  comment: string,
) {
  const session = getSession();
  const trimmedComment = comment.trim();
  if (session?.role !== 'seeker' || !trimmedComment || rating < 1 || rating > 5) return false;

  const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) ?? '[]') as PropertyReview[];
  const existingIndex = reviews.findIndex((review) =>
    review.targetType === targetType &&
    review.targetId === targetId &&
    review.authorEmail === session.email,
  );
  const review: PropertyReview = {
    id: existingIndex >= 0 ? reviews[existingIndex].id : `review-${Date.now()}`,
    targetType,
    targetId,
    authorEmail: session.email,
    authorName: session.name,
    rating,
    comment: trimmedComment,
    createdAt: new Date().toISOString(),
  };

  if (existingIndex >= 0) reviews[existingIndex] = review;
  else reviews.unshift(review);
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  return true;
}

export function getReports() {
  try {
    return JSON.parse(localStorage.getItem(REPORTS_KEY) ?? '[]') as PropertyReport[];
  } catch {
    return [];
  }
}

export function createPropertyReport(property: Property, reason: string) {
  const session = getSession();
  const trimmedReason = reason.trim();
  if (session?.role !== 'seeker' || trimmedReason.length < 5) return false;

  const reports = getReports();
  reports.unshift({
    id: `report-${Date.now()}`,
    propertyId: property.id,
    propertyTitle: property.title,
    reporterEmail: session.email,
    reporterName: session.name,
    reason: trimmedReason,
    status: 'open',
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  return true;
}

export function resolvePropertyReport(id: string) {
  const reports = getReports();
  const report = reports.find((item) => item.id === id);
  if (!report) return false;
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports.map((item) =>
    item.id === id ? { ...item, status: 'resolved' } : item,
  )));
  return true;
}
