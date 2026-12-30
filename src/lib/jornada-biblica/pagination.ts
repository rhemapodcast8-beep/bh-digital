export interface PagedResult<T> {
  data: T[] | null;
  error: { code?: string; message?: string } | null;
}

export async function fetchAllPages<T>(
  buildPage: (from: number, to: number) => PromiseLike<PagedResult<T>>,
  onError: (error: NonNullable<PagedResult<T>['error']>) => never,
  pageSize = 1000,
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await buildPage(from, from + pageSize - 1);
    if (error) onError(error);
    const page = data ?? [];
    rows.push(...page);
    if (page.length < pageSize) return rows;
  }
}
