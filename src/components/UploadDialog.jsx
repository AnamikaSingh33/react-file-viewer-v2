
import React, { useRef, useState } from 'react';
import { useAddFile } from '../hooks/useFiles';
import { formatISO } from 'date-fns';

export default function UploadDialog({ onClose }) {
  const ref = useRef(null);
  const add = useAddFile();
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();

    reader.onload = async () => {
      const dataUrl = reader.result;
      const meta = {
        fileName: file.name,
        uploadedAt: formatISO(new Date()),
        uploadedBy: 'Anamika',
        dataUrl,
        type: file.type.includes('pdf') ? 'pdf' : 'image',
      };

      try {
        await add.mutateAsync(meta);
        onClose && onClose();
      } catch (err) {
        alert('Upload failed');
      } finally {
        setLoading(false);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="dialog-backdrop">
      <div className="dialog">
        <h3>Add Document</h3>
        <input
          ref={ref}
          type="file"
          accept="image/*,application/pdf"
          onChange={handleFile}
          style={{ display: 'none' }}
        />
        <div className="dialog-actions">
          <button onClick={() => ref.current && ref.current.click()} disabled={loading}>
            {loading ? 'Uploading...' : 'Choose File'}
          </button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
