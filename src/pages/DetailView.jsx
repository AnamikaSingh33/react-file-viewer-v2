import React, { useEffect, useState } from "react";
import { useFiles, useDeleteFile } from "../hooks/useFiles";

const LS_SEL = "rfv.selectedFileId";

export default function DetailView() {
  const { data: files, isLoading, isSuccess } = useFiles();
  const del = useDeleteFile();
  const [selectedId, setSelectedId] = useState(null);
  const [showList, setShowList] = useState(true);

  //  Only run once after files load successfully
useEffect(() => {
  if (!isSuccess || !files?.length) return;

  const savedId = localStorage.getItem(LS_SEL);
  if (savedId) {
    //  Compare as strings so both numeric and alphanumeric IDs match
    const match = files.find((f) => String(f.id) === savedId.trim());
    if (match) {
      setSelectedId(match.id); // keep exact type from data
      return;
    }
  }

  //  fallback to first file if saved not found
  setSelectedId(files[0].id);
}, [isSuccess, files]);


  //  Persist selected ID
  useEffect(() => {
    if (selectedId !== null) {
      localStorage.setItem(LS_SEL, String(selectedId));
    }
  }, [selectedId]);

  if (isLoading) return <div className="center">Loading...</div>;
  if (!files?.length) return <div className="center">No files found</div>;

  const selected = files.find((f) => f.id === selectedId);

  const goNext = () => {
    if (!selectedId || !files.length) return;
    const idx = files.findIndex((f) => f.id === selectedId);
    const next = (idx + 1) % files.length;
    setSelectedId(files[next].id);
  };

  const goPrev = () => {
    if (!selectedId || !files.length) return;
    const idx = files.findIndex((f) => f.id === selectedId);
    const prev = (idx - 1 + files.length) % files.length;
    setSelectedId(files[prev].id);
  };

  return (
    <div className="page detail-view">
      <div className="detail-card">
        {showList && (
          <div className="left-list">
            {files.map((f) => (
              <div
                key={f.id}
                className={`file-item ${f.id === selectedId ? "active" : ""}`}
                onClick={() => setSelectedId(f.id)}
              >
                <div className="file-title">{f.fileName}</div>
                <div className="file-meta">
                  Date: {new Date(f.uploadedAt).toLocaleDateString()}
                </div>
                <div className="file-meta">Type: {f.type}</div>
                <div className="file-footer">
                  <span className="status success">Success</span>
                  <button
                    className="delete-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete ${f.fileName}?`)) {
                        del.mutate(f.id);
                        if (f.id === selectedId) setSelectedId(null);
                      }
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}

            <div className="list-footer">
              <button onClick={goPrev}>Prev</button>
              <button onClick={goNext}>Next</button>
            </div>
          </div>
        )}

        <div className="right-preview">
          <div className="preview-header">
            <button
              className="nav-arrow left"
              onClick={() => setShowList(!showList)}
            >
              {showList ? "❮" : "❯"}
            </button>
            <h3>{selected?.fileName || "No file selected"}</h3>
            <div className="arrow-controls">
              <button onClick={goPrev}>&lt;</button>
              <button onClick={goNext}>&gt;</button>
            </div>
          </div>

          <div className="viewer">
            {!selected ? (
              <div className="empty">Select a file</div>
            ) : !selected.dataUrl ? (
              <div className="empty">No preview available</div>
            ) : selected.type === "pdf" ? (
              <iframe
                title={selected.fileName}
                src={selected.dataUrl}
                style={{ width: "100%", height: "100%" }}
              />
            ) : (
              <img
                src={selected.dataUrl}
                alt={selected.fileName}
                style={{ maxWidth: "100%", maxHeight: "100%" }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
