export type Metric = {
  label: string;
  value: string;
  note?: string;
};

export type WorksEntry = {
  title: string;
  slug: string;
  clientName: string;
  industry: string;
  objective: string[];
  services: string[];
  challenge?: string;
  strategy?: string;
  actions?: string[];
  results?: string;
  metrics?: Metric[];
  period?: string;
  scope?: string;
  mainImagePlaceholderId: string;
  clientComment?: string;
  staffComment?: string;
  publishedAt: string;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  isFeatured?: boolean;
  verified: boolean;
};

export type JournalCategory =
  | "notice"
  | "works"
  | "insight-marketing"
  | "insight-recruiting"
  | "insight-store";

export type JournalEntry = {
  title: string;
  slug: string;
  category: JournalCategory;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  relatedWorksSlugs?: string[];
};

export type JobPosting = {
  jobTitle: string;
  employmentType: string;
  location: string;
  salary?: string;
  workingHours?: string;
  holidays?: string;
  benefits?: string[];
  description: string;
  requirements?: string[];
  preferredSkills?: string[];
  selectionFlow?: string[];
  isOpen: boolean;
};

export type StoreStatus = "open" | "temporarily-closed" | "closed";

export type StoreInfo = {
  storeName: string;
  address: string;
  openingHours: string;
  closingDays?: string;
  phone?: string;
  mapUrl?: string;
  instagramUrl?: string;
  reservationUrl?: string;
  status: StoreStatus;
  lastVerifiedAt: string;
};

export type CompanyInfo = {
  legalName: string;
  representativeName: string;
  founded: string;
  address: string;
  phone: string;
  email: string;
  lastVerifiedAt: string;
};
