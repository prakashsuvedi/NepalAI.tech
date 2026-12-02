import { useState } from 'react';
import { getAuthHeaders } from '../services/studioAdminService';
import { apiFetch } from '../utils/apiClient';

export interface UploadResult {
  fileKey: string;
  publicUrl: string;
  isSimulated?: boolean;
}

export interface UseMediaUploadOptions {
  folder?: string;
  tenantId?: string;
  onSuccess?: (result: UploadResult) => void;
  onError?: (error: string) => void;
}

export function useMediaUpload(options: UseMediaUploadOptions = {}) {
  const { folder = 'uploads', tenantId = 'public', onSuccess, onError } = options;

  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [lastUploaded, setLastUploaded] = useState<UploadResult | null>(null);

  const uploadFile = async (file: File): Promise<UploadResult | null> => {
    setIsUploading(true);
    setProgress(10);
    setError(null);

    try {
      if (file.size > 15 * 1024 * 1024) {
        throw new Error('File exceeds maximum size of 15MB.');
      }

      setProgress(25);
      const authHeaders = await getAuthHeaders();
      const presignedRes = await apiFetch('/api/storage/presigned-url', {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type || 'image/jpeg',
          folder,
          tenantId,
        }),
      });

      if (!presignedRes.ok) {
        const errData = await presignedRes.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to acquire secure upload URL.');
      }

      const { uploadUrl, fileKey, publicUrl, isSimulated } = await presignedRes.json();
      setProgress(50);

      const uploadRes = await apiFetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type || 'image/jpeg',
        },
        body: file,
      });

      if (!uploadRes.ok && !isSimulated) {
        throw new Error(`Cloudflare R2 upload failed with status ${uploadRes.status}`);
      }

      setProgress(100);
      const result: UploadResult = {
        fileKey,
        publicUrl,
        isSimulated,
      };

      setLastUploaded(result);
      onSuccess?.(result);
      return result;
    } catch (err: any) {
      const msg = err?.message || 'Media upload failed.';
      setError(msg);
      onError?.(msg);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const uploadBase64 = async (
    filename: string,
    contentType: string,
    dataBase64: string
  ): Promise<UploadResult | null> => {
    setIsUploading(true);
    setProgress(30);
    setError(null);

    try {
      const authHeaders = await getAuthHeaders();
      const res = await apiFetch('/api/storage/upload-direct', {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename,
          contentType,
          dataBase64,
          folder,
          tenantId,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Direct upload failed.');
      }

      setProgress(100);
      const data = await res.json();
      const result: UploadResult = {
        fileKey: data.fileKey,
        publicUrl: data.publicUrl,
      };

      setLastUploaded(result);
      onSuccess?.(result);
      return result;
    } catch (err: any) {
      const msg = err?.message || 'Media upload failed.';
      setError(msg);
      onError?.(msg);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const reset = () => {
    setIsUploading(false);
    setProgress(0);
    setError(null);
    setLastUploaded(null);
  };

  return {
    uploadFile,
    uploadBase64,
    isUploading,
    progress,
    error,
    lastUploaded,
    reset,
  };
}
