type Position = Record<"r" | "c", number>

const getGrid = (input: string): string[][] =>
    input
        .trim()
        .split("\n")
        .map((line) => line.split(""))

const getTrees = (grid: string[][]): Map<string, Position> =>
    new Map(
        grid
            .flatMap((row, r) =>
                row.map((col, c) => (col === "#" ? { r, c } : null)),
            )
            .filter((cell) => cell !== null)
            .map((tree) => [`${tree.r}_${tree.c}`, tree]),
    )

const getUnrotatedStartCount = (
    { r, c }: Position,
    trees: Map<string, Position>,
): number =>
    trees
        .values()
        .filter((tree) => tree.r === r && tree.c > c)
        .filter((east) => {
            const distance = east.c - c

            return (
                trees.has(`${r + distance}_${c}`) &&
                trees.has(`${r + distance}_${east.c}`)
            )
        })
        .toArray().length

const getRotatedStartCount = (
    { r, c }: Position,
    trees: Map<string, Position>,
): number =>
    trees
        .values()
        .filter((tree) => tree.r >= r && tree.c > c)
        .filter((east) => {
            const rDistance = east.r - r
            const cDistance = east.c - c

            return (
                trees.has(`${r + cDistance}_${c - rDistance}`) &&
                trees.has(`${east.r + cDistance}_${east.c - rDistance}`)
            )
        })
        .toArray().length

const getSquareCount = (
    trees: Map<string, Position>,
    getStartCount: ({ r, c }: Position, trees: Map<string, Position>) => number,
): number =>
    trees
        .values()
        .map((tree) => getStartCount(tree, trees))
        .reduce((left, right) => left + right)

/* -------------------------------------------------------------------------- */

export const part01 = (input: string): number =>
    getSquareCount(getTrees(getGrid(input)), getUnrotatedStartCount)

export const part02 = (input: string): number =>
    getSquareCount(getTrees(getGrid(input)), getRotatedStartCount)
