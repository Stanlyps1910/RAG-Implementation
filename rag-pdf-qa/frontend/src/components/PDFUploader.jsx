import { useRef, useState } from 'react';
import { useUpload } from '../hooks/useUpload';
import LoadingSpinner from './LoadingSpinner';

const PDFUploader = () => {
  const { uploadPDF, uploadLoading, uploadError, pdfName } = useUpload();
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (file.type === 'application/pdf') {
      uploadPDF(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  return (
    <div className="uploader">
      <div className="uploader-header">
        <svg className="uploader-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
        <h3>Document</h3>
      </div>

      <div
        className={`drop-zone ${isDragging ? 'drop-zone--active' : ''} ${uploadLoading ? 'drop-zone--loading' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }}
        onClick={() => !uploadLoading && fileInputRef.current?.click()}
      >
        {uploadLoading ? (
          <div className="drop-zone-loading">
            <LoadingSpinner />
            <p>Processing PDF...</p>
          </div>
        ) : (
          <>
            <svg className="drop-zone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="drop-zone-text">Drop PDF here or click to browse</p>
            <p className="drop-zone-hint">Only PDF files up to 20MB</p>
          </>
        )}
        <input
          type="file"
          ref={fileInputRef}
          accept=".pdf"
          hidden
          onChange={(e) => { handleFile(e.target.files[0]); e.target.value = ''; }}
        />
      </div>

      {pdfName && (
        <div className="upload-status upload-status--success">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><polyline points="20 6 9 17 4 12" /></svg>
          <span>{pdfName}</span>
        </div>
      )}

      {uploadError && (
        <div className="upload-status upload-status--error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
          <span>{uploadError}</span>
        </div>
      )}
    </div>
  );
};

export default PDFUploader;
