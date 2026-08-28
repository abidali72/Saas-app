interface StorageService {
  upload(file: File, path: string): Promise<string>;
  delete(url: string): Promise<void>;
  getUrl(path: string): string;
}

class LocalStorageService implements StorageService {
  async upload(file: File, path: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 500));
    return URL.createObjectURL(file);
  }

  async delete(_url: string): Promise<void> {
    // Stub
  }

  getUrl(path: string): string {
    return `/uploads/${path}`;
  }
}

export const storageService: StorageService = new LocalStorageService();
