import { useState, useCallback } from 'react';
import apiClient from '../api/client';

export const useUpload = () => {
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [pdfName, setPdfName] = useState(null);

  const uploadPDF = useCallback(async (file) => {
    setUploadLoading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await apiClient.post('/api/upload-pdf', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setPdfName(res.data.filename);
    } catch (err) {
      setUploadError(err.response?.data?.detail || err.message || 'Upload failed');
    } finally {
      setUploadLoading(false);
    }
  }, []);

  return { uploadPDF, uploadLoading, uploadError, pdfName };
};
