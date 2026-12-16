export type Book = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
};

export type BookResponse = {
  numFound: number;
  docs: Book[];
};