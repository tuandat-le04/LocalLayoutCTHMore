export function normalizeUser(u) {
  return {
    ...u,
    name: u.fullName || u.name || '',
    avatarUrl: resolveMediaUrl(u.avatarUrl),
    status: u.deletedAt ? 'DELETED' : 'ACTIVE',
  };
}

export function normalizeNotification(n) {
  return {
    ...n,
    message: n.content || n.message || '',
  };
}

const MEDIA_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_MEDIA_BASE_URL) ||
  'https://cityhousemore.com';

export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${MEDIA_BASE_URL}${url}`;
  }
  return url;
}

function toText(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) return val.join(', ');
  if (typeof val === 'object') return val.vi || val.en || '';
  return String(val);
}

export function normalizeProperty(p) {
  return {
    ...p,
    address: toText(p.addressLine || p.address),
    scale: toText(p.scale),
    seoKeywords: toText(p.seoKeywords),
    updatedAt: p.updatedAt ? String(p.updatedAt).slice(0, 10) : '',
    thumbnail:
      Array.isArray(p.images) && p.images.length > 0
        ? resolveMediaUrl(p.images[0])
        : resolveMediaUrl(p.thumbnail),
    roomCount: p._count?.roomTypes ?? p.roomCount ?? 0,
    brandName: toText(p.brand?.name || p.brandName),
    locationName: toText(p.location?.name || p.locationName),
    amenityIds: Array.isArray(p.amenities) ? p.amenities.map((a) => a.id) : p.amenityIds || [],
    surroundingAmenityIds: Array.isArray(p.surroundingAmenities)
      ? p.surroundingAmenities.map((a) => a.id)
      : p.surroundingAmenityIds || [],
    tagIds: Array.isArray(p.tags) ? p.tags.map((t) => t.id) : p.tagIds || [],
  };
}

export function normalizeGalleryItem(g) {
  return {
    ...g,
    url: resolveMediaUrl(g.url || g.imageUrl || ''),
    title: g.caption || g.title || 'Hình ảnh',
    category: g.property?.category || g.category || 'HOTEL',
  };
}

export function normalizeArticle(a) {
  return {
    ...a,
    coverImageUrl: resolveMediaUrl(a.coverImageUrl),
    status: a.isPublished ? 'PUBLISHED' : 'DRAFT',
    categoryId: a.categories?.[0]?.id || a.categoryId || '',
    categoryName:
      a.categories?.[0]?.name?.vi ||
      a.categories?.[0]?.name?.en ||
      a.categoryName ||
      'Tin tức',
    tagIds: Array.isArray(a.tags) ? a.tags.map((t) => t.id) : a.tagIds || [],
  };
}

export function normalizeConsultation(c) {
  return {
    ...c,
    propertyType: c.metadata?.propertyType || c.property?.name?.vi || c.propertyType || '—',
    interest: c.metadata?.interest || c.message || c.interest || '—',
  };
}

export function normalizeTrashResponse(trashData) {
  if (!trashData) return [];
  if (Array.isArray(trashData)) return trashData;
  const items = [];
  for (const p of trashData.properties || []) {
    items.push({
      id: p.id,
      entityType: 'property',
      type: 'Property',
      label: p.name?.vi || p.name?.en || p.id,
      detail: p.category || 'Property',
      deletedAt: p.deletedAt,
    });
  }
  for (const u of trashData.users || []) {
    items.push({
      id: u.id,
      entityType: 'user',
      type: 'User',
      label: u.fullName || u.email,
      detail: `${u.role} · ${u.email}`,
      deletedAt: u.deletedAt,
    });
  }
  for (const a of trashData.articles || []) {
    items.push({
      id: a.id,
      entityType: 'article',
      type: 'Article',
      label: a.title?.vi || a.title?.en || a.slug,
      detail: a.slug,
      deletedAt: a.deletedAt,
    });
  }
  for (const c of trashData.consultations || []) {
    items.push({
      id: c.id,
      entityType: 'consultation',
      type: 'Consultation',
      label: c.fullName,
      detail: `${c.phone} · ${c.status}`,
      deletedAt: c.deletedAt,
    });
  }
  return items;
}
