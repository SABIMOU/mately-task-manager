/** Lit toutes les pages disponibles après « cursor ». `lirePage` renvoie { tasks, cursor, hasMore }. */
export async function chargerSuite(lirePage, cursor) {
  const tasks = [];
  let position = cursor;
  let suite = true;
  while (suite) {
    const page = await lirePage(position);
    tasks.push(...page.tasks);
    position = page.cursor ?? position;
    suite = page.hasMore;
  }
  return { tasks, cursor: position };
}
