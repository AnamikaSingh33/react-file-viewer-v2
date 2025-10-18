
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchFiles, addFile, deleteFile } from '../api/client'; 
export function useFiles() {
  return useQuery({
    queryKey: ['files'],
    queryFn: fetchFiles,
    staleTime: 1000 * 60,
  });
}

export function useAddFile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addFile,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['files'] }),
  });
}

export function useDeleteFile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteFile,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['files'] }),
  });
}
