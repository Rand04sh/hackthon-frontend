import { apiRequest } from './apiClient';

export interface OwnershipDocumentInfo {
  fileName: string;
  mimeType: string;
  uploadedAt?: string;
  url: string;
}

/** Lists the ownership-proof documents for a property (owner or admin). */
export function listOwnershipDocuments(
  propertyId: string,
): Promise<OwnershipDocumentInfo[]> {
  return apiRequest<OwnershipDocumentInfo[]>(
    `/properties/verification/${propertyId}/documents`,
  );
}

/** Uploads ownership-proof files; resets verification to pending. */
export async function uploadOwnershipDocuments(
  propertyId: string,
  files: File[],
): Promise<boolean> {
  const formData = new FormData();
  for (const file of files) {
    formData.append('documents', file);
  }
  try {
    await apiRequest(`/properties/${propertyId}/verification-documents`, {
      method: 'POST',
      formData,
    });
    return true;
  } catch {
    return false;
  }
}
