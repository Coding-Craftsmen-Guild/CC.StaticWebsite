/** A count with its noun: "1 work", "3 works". `many` defaults to `one` + "s". */
const plural = (count: number, one: string, many = `${one}s`): string =>
  `${count} ${count === 1 ? one : many}`;

/**
 * The heading of a filtered listing: "12 engagements", or "3 of 12 engagements" while a filter
 * or search narrows it (then always the plural noun).
 */
const resultCount = (
  shown: number,
  total: number,
  filtered: boolean,
  one: string,
  many = `${one}s`
): string => (filtered ? `${shown} of ${total} ${many}` : plural(shown, one, many));

export { plural, resultCount };
