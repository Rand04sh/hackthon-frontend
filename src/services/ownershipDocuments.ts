const databaseName = 'shafaf-local-documents';
const storeName = 'ownership';

export interface OwnershipDocument {
  name: string;
  file: Blob;
}

async function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

async function ownershipTransaction<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const database = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const request = operation(transaction.objectStore(storeName));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error ?? request.error);
    });
  } finally {
    database.close();
  }
}

export function readOwnershipDocument(propertyId: string): Promise<OwnershipDocument | undefined> {
  return ownershipTransaction('readonly', (store) => store.get(propertyId));
}

export function removeOwnershipDocument(propertyId: string) {
  return ownershipTransaction('readwrite', (store) => store.delete(propertyId));
}

export async function saveOwnershipDocument(propertyId: string, file: File) {
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const type = bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d
    ? 'application/pdf'
    : bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
      ? 'image/jpeg'
      : bytes.length === 8 && [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
        ? 'image/png'
        : null;
  if (!type || file.size > 5 * 1024 * 1024) return null;

  const document = { name: file.name, file: file.slice(0, file.size, type) };
  await ownershipTransaction('readwrite', (store) => store.put(document, propertyId));
  return document;
}
