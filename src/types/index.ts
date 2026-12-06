type CSSProperties = Record<string, string | number>;

export interface Project {
  name?: string;
  filename: string;
  link: string;
  role?: string;
  dates?: string;
  tags?: string[];
  imageStyle?: CSSProperties;
  postID?: string;
  year?: string;
  featured?: boolean;
  /** Multi-image feature (e.g. vertical triptych); overrides filename in featured cards */
  images?: string[];
  /** Photo credits shown under a featured entry */
  credits?: string;
  /** Heading for a featured entry */
  title?: string;
}
