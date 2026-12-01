const getIds = (input: string): number[] =>
    input
        .trim()
        .split("\n")
        .map((line) => +line)

const getSortedIds = (ids: number[]): number[] =>
    Map.groupBy(ids, (id) => id)
        .entries()
        .toArray()
        .toSorted(([, left], [, right]) => right.length - left.length)
        .map(([id]) => id)

const getResult = (ids: number[]): number =>
    ids.slice(0, 3).reduce((left, right) => left * right)

/* -------------------------------------------------------------------------- */

export const part01 = (input: string): number =>
    getResult(getSortedIds(getIds(input)))

export const part02 = (input: string): number =>
    getResult(getSortedIds(getIds(input)).toReversed())
