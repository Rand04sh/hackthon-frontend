import type { Property } from '../types/property';
import type { ListingType, PropertyType } from '../types/property';
import type { PropertyFilters } from '../types/filters';
import { apiRequest, clearSession, setToken } from './apiClient';

const SESSION_KEY = 'shafaf_session';

export interface LocalAccount {
  id: string;
  name: string;
  email: string;
  role: 'seeker' | 'owner' | 'admin';
  status?: 'active' | 'suspended';
}

export interface LocalSession {
  id: string;
  name: string;
  email: string;
  role: 'seeker' | 'owner' | 'admin';
  status?: 'active' | 'suspended';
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

export interface AdminStats {
  totalProperties: number;
  active: number;
  verified: number;
  pending: number;
  owners: number;
  expired: number;
  rejected: number;
}

interface Paged<T> {
  data: T[];
  meta?: { page: number; limit: number; total: number; totalPages: number };
}

interface AuthResponse {
  accessToken: string;
  user: LocalSession;
}

function persistSession(token: string, user: LocalSession) {
  setToken(token);
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function registerAccount(input: {
  name: string;
  email: string;
  password: string;
  role: 'seeker' | 'owner';
}): Promise<LocalSession> {
  const response = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: input,
    auth: false,
  });
  persistSession(response.accessToken, response.user);
  return response.user;
}

export async function loginAccount(
  email: string,
  password: string,
): Promise<LocalSession> {
  const response = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
  persistSession(response.accessToken, response.user);
  return response.user;
}

export function getSession(): LocalSession | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as LocalSession | null;
  } catch {
    return null;
  }
}

export function logout() {
  clearSession();
}

/**
 * Owner accounts keep every seeker capability, so UI gates that used to
 * require exactly 'seeker' accept 'owner' as well. 'admin' stays excluded.
 */
export function isSeekerCapable(
  session: Pick<LocalSession, 'role'> | null | undefined,
): boolean {
  return session?.role === 'seeker' || session?.role === 'owner';
}

/**
 * Upgrades the current account to owner via the dedicated endpoint.
 * Returns the updated session on success; throws ApiError on failure.
 */
export async function becomeOwner(): Promise<LocalSession> {
  const user = await apiRequest<LocalSession>('/users/me/become-owner', {
    method: 'POST',
  });
  const session = getSession();
  if (session) {
    const merged = { ...session, ...user };
    localStorage.setItem(SESSION_KEY, JSON.stringify(merged));
    return merged;
  }
  return user;
}

/**
 * Re-syncs the stored session with the server profile. Fills in fields for
 * sessions created before the API integration (e.g. missing `id`) and logs
 * the user out automatically when the token is rejected.
 */
export async function refreshSession(): Promise<LocalSession | null> {
  const session = getSession();
  if (!session) return null;
  try {
    const user = await apiRequest<LocalSession>('/auth/profile');
    const merged = { ...session, ...user };
    localStorage.setItem(SESSION_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return getSession();
  }
}

// ---------------------------------------------------------------------------
// Properties
// ---------------------------------------------------------------------------

export interface PropertySearchParams {
  q?: string;
  listingType?: ListingType | 'all';
  propertyType?: PropertyType | 'all';
  neighborhood?: string;
  minPrice?: string;
  maxPrice?: string;
  minArea?: string;
  minBedrooms?: string;
  features?: string[];
  sort?: string;
  page?: number;
  limit?: number;
}

function propertyQuery(params: PropertySearchParams): string {
  const search = new URLSearchParams();
  if (params.q?.trim()) search.set('q', params.q.trim());
  if (params.listingType && params.listingType !== 'all') {
    search.set('listingType', params.listingType);
  }
  if (params.propertyType && params.propertyType !== 'all') {
    search.set('propertyType', params.propertyType);
  }
  if (params.neighborhood && params.neighborhood !== 'all') {
    search.set('neighborhood', params.neighborhood);
  }
  if (params.minPrice) search.set('minPrice', params.minPrice);
  if (params.maxPrice) search.set('maxPrice', params.maxPrice);
  if (params.minArea) search.set('minArea', params.minArea);
  if (params.minBedrooms) search.set('minBedrooms', params.minBedrooms);
  params.features?.forEach((feature) => search.append('features', feature));
  if (params.sort) search.set('sort', params.sort);
  if (params.page) search.set('page', String(params.page));
  if (params.limit) search.set('limit', String(params.limit));
  const query = search.toString();
  return query ? `?${query}` : '';
}

/** Public listing search — only active properties are returned. */
export function searchProperties(params: PropertySearchParams = {}) {
  return apiRequest<Paged<Property>>(`/properties${propertyQuery(params)}`);
}

/** Active listings for the home page and the assistant context. */
export async function getActiveProperties(limit = 20): Promise<Property[]> {
  const response = await searchProperties({ limit, sort: 'newest' });
  return response.data;
}

export function getProperty(id: string) {
  return apiRequest<Property>(`/properties/${id}`);
}

/** Caller's own listings (all statuses); admins receive every listing. */
export function getMyProperties(params: PropertySearchParams = {}) {
  return apiRequest<Paged<Property>>(`/properties/my${propertyQuery(params)}`);
}

export async function createProperty(formData: FormData): Promise<Property> {
  return apiRequest<Property>('/properties', {
    method: 'POST',
    formData,
  });
}

export async function updateProperty(
  id: string,
  fields: Record<string, string | number | boolean | undefined>,
): Promise<Property> {
  return apiRequest<Property>(`/properties/${id}`, {
    method: 'PATCH',
    body: fields,
  });
}

/** Soft-deletes the caller's own property (owner) or any property (admin). */
export async function deleteProperty(id: string): Promise<{ deleted: boolean }> {
  return apiRequest<{ deleted: boolean }>(`/properties/${id}`, {
    method: 'DELETE',
  });
}

export async function setPropertyAvailability(
  id: string,
  status: 'active' | 'unavailable',
): Promise<Property> {
  return apiRequest<Property>(`/properties/${id}/availability`, {
    method: 'PATCH',
    body: { status },
  });
}

export async function approvePropertyVerification(id: string): Promise<Property> {
  return apiRequest<Property>(`/properties/verification/${id}/approve`, {
    method: 'POST',
  });
}

export async function rejectPropertyVerification(
  id: string,
  reason: string,
): Promise<Property> {
  return apiRequest<Property>(`/properties/verification/${id}/reject`, {
    method: 'POST',
    body: { reason },
  });
}

// ---------------------------------------------------------------------------
// Favorites
// ---------------------------------------------------------------------------

let favoriteIdsCache: Set<string> | null = null;
let favoriteIdsPromise: Promise<Set<string>> | null = null;
let favoriteOwnerId: string | null = null;

export function getFavoriteIds(): string[] {
  return favoriteIdsCache ? [...favoriteIdsCache] : [];
}

export function loadFavoriteIds(): Promise<Set<string>> {
  const session = getSession();
  if (!session) {
    favoriteIdsCache = new Set();
    favoriteIdsPromise = null;
    favoriteOwnerId = null;
    return Promise.resolve(favoriteIdsCache);
  }
  if (favoriteOwnerId !== session.id) {
    favoriteIdsCache = null;
    favoriteIdsPromise = null;
    favoriteOwnerId = session.id;
  }
  if (!favoriteIdsPromise) {
    favoriteIdsPromise = apiRequest<Paged<Property>>('/favorites')
      .then((response) => {
        favoriteIdsCache = new Set(response.data.map((property) => property.id));
        return favoriteIdsCache;
      })
      .catch(() => {
        favoriteIdsPromise = null;
        return favoriteIdsCache ?? new Set<string>();
      });
  }
  return favoriteIdsPromise;
}

export async function toggleFavorite(id: string): Promise<boolean> {
  const session = getSession();
  if (!session || !isSeekerCapable(session)) return false;
  await loadFavoriteIds();
  const isFavorite = favoriteIdsCache?.has(id) ?? false;
  await apiRequest(`/favorites/${id}`, {
    method: isFavorite ? 'DELETE' : 'PUT',
  });
  favoriteIdsCache = null;
  favoriteIdsPromise = null;
  await loadFavoriteIds();
  return !isFavorite;
}

// ---------------------------------------------------------------------------
// Saved searches
// ---------------------------------------------------------------------------

export async function getSavedSearches(): Promise<SavedSearch[]> {
  const response = await apiRequest<Paged<SavedSearch> | SavedSearch[]>(
    '/saved-searches',
  );
  return Array.isArray(response) ? response : response.data;
}

export async function saveSearch(
  search: Omit<SavedSearch, 'id' | 'createdAt' | 'ownerEmail'>,
): Promise<boolean> {
  const session = getSession();
  if (!session || !isSeekerCapable(session)) return false;
  try {
    await apiRequest('/saved-searches', { method: 'POST', body: search });
    return true;
  } catch {
    return false;
  }
}

export async function deleteSavedSearch(id: string): Promise<boolean> {
  try {
    await apiRequest(`/saved-searches/${id}`, { method: 'DELETE' });
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

interface ReviewsResponse {
  data: PropertyReview[];
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    avgRating?: number | null;
    totalReviews?: number;
  };
}

export async function getReviews(
  targetType: PropertyReview['targetType'],
  targetId: string,
): Promise<{ reviews: PropertyReview[]; avgRating: number | null }> {
  const response = await apiRequest<ReviewsResponse>(
    `/reviews?targetType=${targetType}&targetId=${targetId}&limit=50`,
  );
  return {
    reviews: response.data,
    avgRating: response.meta?.avgRating ?? null,
  };
}

export async function saveReview(
  targetType: PropertyReview['targetType'],
  targetId: string,
  rating: number,
  comment: string,
): Promise<boolean> {
  const session = getSession();
  const trimmedComment = comment.trim();
  if (!session || rating < 1 || rating > 5 || trimmedComment.length < 5) {
    return false;
  }
  try {
    await apiRequest('/reviews', {
      method: 'POST',
      body: { targetType, targetId, rating, comment: trimmedComment },
    });
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Reports (admin moderation + seeker submissions)
// ---------------------------------------------------------------------------

export async function createPropertyReport(
  propertyId: string,
  reason: string,
): Promise<boolean> {
  const session = getSession();
  const trimmedReason = reason.trim();
  if (!session || trimmedReason.length < 5) return false;
  try {
    await apiRequest('/reports', {
      method: 'POST',
      body: { propertyId, reason: trimmedReason },
    });
    return true;
  } catch {
    return false;
  }
}

export async function getReports(): Promise<PropertyReport[]> {
  const response = await apiRequest<Paged<PropertyReport> | PropertyReport[]>(
    '/reports?limit=100',
  );
  return Array.isArray(response) ? response : response.data;
}

export async function resolvePropertyReport(id: string): Promise<boolean> {
  try {
    await apiRequest(`/reports/${id}/resolve`, { method: 'POST' });
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Users & admin dashboard
// ---------------------------------------------------------------------------

export async function getAccounts(): Promise<LocalAccount[]> {
  const response = await apiRequest<
    | Paged<LocalAccount & { _id?: string }>
    | Array<LocalAccount & { _id?: string }>
  >('/users?limit=100');
  const list = Array.isArray(response) ? response : response.data;
  return list.map((account) => ({
    ...account,
    id: account.id ?? String(account._id ?? ''),
  }));
}

export async function updateAccountStatus(
  id: string,
  status: 'active' | 'suspended',
): Promise<boolean> {
  try {
    await apiRequest(`/users/${id}/status`, {
      method: 'PATCH',
      body: { status },
    });
    return true;
  } catch {
    return false;
  }
}

export function getAdminStats() {
  return apiRequest<AdminStats>('/dashboard/admin');
}
