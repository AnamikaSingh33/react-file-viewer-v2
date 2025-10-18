import React, { useState, useMemo, useEffect } from 'react';
import { useFiles } from '../hooks/useFiles';
import UploadDialog from '../components/UploadDialog';
import { useNavigate } from 'react-router-dom';

const LS_PAG = 'rfv.pagination';

export default function Dashboard() {
  const { data: files, isLoading } = useFiles();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('uploadedAt');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const navigate = useNavigate();

  // Restore pagination from localStorage on load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_PAG);
      if (raw) setPage(JSON.parse(raw).page || 1);
    } catch (e) {}
  }, []);

  // Save pagination to localStorage
  useEffect(() => {
    localStorage.setItem(LS_PAG, JSON.stringify({ page }));
  }, [page]);

  // Filter + Sort
  const filtered = useMemo(() => {
    if (!files) return [];
    const q = query.trim().toLowerCase();
    let list = files.filter(
      (f) =>
        f.fileName.toLowerCase().includes(q) ||
        (f.uploadedBy || '').toLowerCase().includes(q)
    );

    list.sort((a, b) => {
      let av = a[sortKey],
        bv = b[sortKey];
      if (sortKey === 'uploadedAt') {
        av = new Date(av);
        bv = new Date(bv);
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }, [files, query, sortKey, sortDir]);

  // Pagination
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  if (isLoading) return <div className="center">Loading...</div>;

  return (
    <div className="page dashboard">
      {/* Top Toolbar */}
      <div className="toolbar">
        <div className="left">
          <button className="btn-primary" onClick={() => setOpen(true)}>
            Add Document
          </button>
        </div>

        <div className="right">
          <input
            type="text"
            placeholder="Search by name or user"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
            <option value="fileName">File Name</option>
            <option value="uploadedAt">Date</option>
            <option value="uploadedBy">Uploaded By</option>
          </select>
          <button
            title="Toggle Sort Order"
            onClick={() =>
              setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
            }
          >
            Sort: {sortDir === 'asc' ? '↑ Asc' : '↓ Desc'}
          </button>
        </div>
      </div>

      {/* File Table */}
      <div className="card">
        <table className="file-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>File Name</th>
              <th>Date</th>
              <th>Uploaded By</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  No records found.
                </td>
              </tr>
            ) : (
              pageItems.map((f, idx) => (
                <tr key={f.id}>
                  <td>{(page - 1) * pageSize + idx + 1}</td>
                  <td>
 <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    //  Save the clicked file id BEFORE redirect
    localStorage.setItem("rfv.selectedFileId", String(f.id));
    // small delay ensures localStorage flush before navigation
    setTimeout(() => navigate("/details"), 10);
  }}
>
  {f.fileName}
</a>

                  </td>
                  <td>{new Date(f.uploadedAt).toLocaleDateString()}</td>
                  <td>{f.uploadedBy || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="table-footer">
          <div className="pagination-controls">
            <span>
              Page {page} of {pages}
            </span>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, pages))}
              disabled={page === pages}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Upload Dialog */}
      {open && <UploadDialog onClose={() => setOpen(false)} />}
    </div>
  );
}
