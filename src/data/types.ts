export type PageCategory =
  | 'Ekosistem'
  | 'Layanan'
  | 'Kebijakan & Hukum'
  | 'Redaksi & Tata Kelola'
  | 'Dukungan & Perusahaan';

export interface InlineLink {
  label: string;
  slug: string;
}

export interface ListItem {
  lead?: string;
  text: string;
  linkSlug?: string;
  linkLabel?: string;
}

export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'subheading';
      text: string;
    }
  | {
      type: 'list';
      items: ListItem[];
    }
  | {
      type: 'ordered-list';
      items: ListItem[];
    }
  | {
      type: 'callout';
      title?: string;
      text: string;
      tone?: 'neutral' | 'warning';
    }
  | {
      type: 'key-value';
      rows: { label: string; value: string; note?: string }[];
    }
  | {
      type: 'link-grid';
      items: { label: string; description?: string; slug: string }[];
    };

export interface PageSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface OfficialPage {
  number: number;
  slug: string;
  aliases?: string[];
  category: PageCategory;
  navTitle: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  specialView?: 'faq' | 'contact' | 'career' | 'redaksi' | 'release';
  sections: PageSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}
