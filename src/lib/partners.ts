export interface Partner {
  id: string;
  name: string;
  description: string;
  logo?: string;
  href?: string;
}

/**
 * Community partners. Add entries here; the home page section and the
 * /partnership page both read this list. Empty until partner data is added.
 */
export const partners: Partner[] = [];
