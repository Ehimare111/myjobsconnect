/**
 * Supabase returns at most 1,000 rows per request, so a bigger result is cut off without warning.
 * This reads every page (1,000 rows at a time, up to `max`) and returns all the rows.
 * The query must have a stable order so pages don't overlap.
 */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>, max = 50_000): Promise<{ data: T[]; error: unknown }> {
  const out: T[] = [];
  for (let from = 0; from < max; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) return { data: out, error };
    out.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return { data: out, error: null };
}
