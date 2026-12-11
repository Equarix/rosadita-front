import { ColorType, ImageType } from "./api.interface";

export interface Component {
  type: ComponentType;
  key?: string;
  sectionId?: string;
  headerComponent?: HeaderComponent;
  statsComponent?: StatsComponent[];
  questionsComponent?: QuestionsComponent;
  imageCaptionComponent?: ImageCaptionComponent;
  heroComponent?: HeroComponent;
  imageComponent?: ImageComponent;
  codeComponent?: CodeComponent;
  nextArticleComponent?: NextArticleComponent;
  timeLineComponent?: TimeLineComponent[];
  detailsComponent?: DetailsComponent[];
  quoteComponent?: QuoteComponent;
  textComponent?: TextComponent;
  testimonialsComponent?: TestimonialsComponent;
  carrouselComponent?: CarrouselComponent;
  tableComponent?: TableComponent;
  appleHeroComponent?: AppleHeroComponent;
  appleBentoGridComponent?: AppleBentoGridComponent;
  appleShowcaseDockComponent?: AppleShowcaseDockComponent;
  applePricingComponent?: ApplePricingComponent;
}

export interface AppleHeroComponent {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  primaryCta?: {
    label: string;
    href: string;
    isExternal?: boolean;
  };
  secondaryCta?: {
    label: string;
    href: string;
    isExternal?: boolean;
  };
  previewImage: string;
  previewAlt?: string;
  metrics?: Array<{
    label: string;
    value: string;
  }>;
  variant?: "glass" | "minimal" | "dark";
}

export interface AppleBentoItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon?: string;
  span?: 1 | 2;
  tone?: "glass" | "blue" | "dark";
  highlights?: string[];
  previewImage?: string;
}

export interface AppleBentoGridComponent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: AppleBentoItem[];
  variant?: "bento" | "compact";
}

export interface AppleShowcaseItem {
  id: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  badge?: string;
}

export interface AppleShowcaseDockComponent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: AppleShowcaseItem[];
  variant?: "light" | "dark";
}

export interface ApplePricingTier {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  monthlyPrice: string;
  localPrice?: string;
  currency?: string;
  periodLabel?: string;
  localPeriodLabel?: string;
  highlighted?: boolean;
  limits: string[];
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ApplePricingComponent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  addonBanner?: {
    badge: string;
    title: string;
    description: string;
    price: string;
  };
  tiers: ApplePricingTier[];
  variant?: "cloud_local" | "simple";
}

export type TableColumnType =
  | 'text'
  | 'number'
  | 'currency'
  | 'date'
  | 'boolean'
  | 'image'
  | 'link';

export interface TableColumn {
  id: string;
  label: string;
  type: TableColumnType;
  autoWidth?: boolean;
}

export interface TableRow {
  values: Record<string, unknown>;
}

export interface TableComponent {
  name: string;
  description?: string;
  columns: TableColumn[];
  rows: TableRow[];
}

export interface CarrouselComponent {
  title: string;
  subtitle: string;
  description: string;
  urls: string[];
}

export interface TestimonialsComponent {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

export interface Testimonial {
  starts: number;
  description: string;
  name: string;
  position: string;
}

export interface HeroComponent {
  title: string;
  span: Span;
  image: string;
  buttonLive: string;
  buttonDemo: string;
  description: string;
}

export interface Span {
  text: string;
  color: ColorType;
}

export interface ImageComponent {
  url: string;
  imageType: ImageType;
}

export interface CodeComponent {
  code: string;
  type: LanguageType;
}

export interface NextArticleComponent {
  title: string;
  header: string;
  buttonText: string;
  articleUrl: string;
}

export interface TimeLineComponent {
  icon: string;
  color: string;
  title: string;
  description: string;
  position: string;
}

export interface DetailsComponent {
  header: string;
  content: string;
}

export interface QuoteComponent {
  quoteText: string;
  userImage: string;
  userName: string;
  userPosition: string;
}

export enum TypeHeader {
  TYPE_ONE = "type_one",
  TYPE_TWO = "type_two",
  APPLE_GLASS = "apple_glass",
}

export interface HeaderComponent {
  proyectName: string;
  proyectIcon: string;
  isFixed: boolean;
  type?: TypeHeader | null;
  buttons?: Button[];
  items: Item[];
}

export interface Button {
  name: string;
  link?: string;
  key: string;
  isExternal: boolean;
}

export interface Item {
  name: string;
  key: string;
}

export interface StatsComponent {
  text: string;
  description: string;
  color: string;
  icon: string;
  positionIcon: string;
}

export interface QuestionsComponent {
  subHeading: string;
  header: string;
  questions: Question[];
}

export interface Question {
  question: string;
  answer: string;
}

export interface ImageCaptionComponent {
  header: string;
  description?: string;
  subheading?: string;
  images: Image[];
}

export interface Image {
  url: string;
  caption: string;
  icon: string;
}

export type ComponentType =
  | "HERO"
  | "IMAGE"
  | "CODE"
  | "NEXT_ARTICLE"
  | "TIME_LINE"
  | "DETAILS"
  | "QUOTE"
  | "TEXT"
  | "IMAGE_CAPTION"
  | "STATS"
  | "QUESTIONS"
  | "HEADER"
  | "TESTIMONIALS"
  | "CARROUSEL"
  | "TABLE"
  | "APPLE_HERO"
  | "APPLE_BENTO_GRID"
  | "APPLE_SHOWCASE_DOCK"
  | "APPLE_PRICING"
  | "UNKNOWN";

export type LanguageType =
  "TYPESCRIPT" | "PYTHON" | "JAVA" | "CSHARP" | "REACT" | "HTML" | "SQL";

export interface TextComponent {
  content: JSONContent;
}

export type JSONContent = {
  type?: string;
  attrs?: Record<string, unknown>;
  content?: JSONContent[];
  marks?: {
    type: string;
    attrs?: Record<string, unknown>;
    [key: string]: unknown;
  }[];
  text?: string;
  [key: string]: unknown;
};

export interface ClientResponse {
  _id: string;
  name: string;
  url: string;
  feature: boolean;
  clientId: number;
  __v: number;
  isActive: boolean;
}
