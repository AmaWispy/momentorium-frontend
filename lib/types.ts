export type SafeUser = {
  id: number;
  name: string;
  email: string;
};

export type EventSummary = {
  id: number;
  name: string;
  slug: string;
  access_code: string;
  starts_at: string | null;
  gallery_unlock_at: string;
  gallery_unlocked: boolean;
  photos_count: number;
  share_url: string;
};

export type EventPublic = {
  id: number;
  name: string;
  slug: string;
  starts_at: string | null;
  gallery_unlock_at: string;
  gallery_unlocked: boolean;
  is_owner: boolean;
  has_guest_access: boolean;
  access_code_hint: string | null;
};

export type PhotoItem = {
  id: number;
  url: string;
  thumbnail_url: string;
  created_at: string;
};
