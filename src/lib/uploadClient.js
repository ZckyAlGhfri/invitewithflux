export async function uploadImageFile(item, options = {}) {
  if (!(item instanceof Blob || item instanceof File)) {
    return item;
  }

  const fd = new FormData();
  const filename = item instanceof File && item.name ? item.name : `photo-${Date.now()}.jpg`;
  fd.append('file', item, filename);
  if (options?.token) {
    fd.append('token', String(options.token));
  }

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: fd,
  });

  if (response.status === 413) {
    throw new Error('Ukuran foto terlalu besar. Coba pilih foto dengan resolusi lebih kecil.');
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`Server mengembalikan respons tak terduga (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!response.ok || !data?.success) {
    throw new Error(data?.error || 'Gagal mengunggah foto ke Cloudinary.');
  }

  return data.url;
}
