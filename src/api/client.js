
export const API_BASE = 'http://localhost:4000';

export async function fetchFiles() {
  const res = await fetch(`${API_BASE}/files`);
  if (!res.ok) throw new Error('Failed fetching files');
  return res.json();
}


export async function addFile(meta) {
  const res = await fetch(`${API_BASE}/files`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(meta),
  });
  if (!res.ok) throw new Error('Failed adding file');
  return res.json();
}

export async function updateFile(id, patch) {
  const res = await fetch(`${API_BASE}/files/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error('Failed updating file');
  return res.json();
}


export async function deleteFile(id) {
  const res = await fetch(`${API_BASE}/files/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed deleting file');
  return true;
}
