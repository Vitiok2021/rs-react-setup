export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <nav>
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Предыдущая страница
      </button>
      {page}
      <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Следующая страница
      </button>
    </nav>
  );
}
