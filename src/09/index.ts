// const WIRES: Record<string, Record<string, (string | undefined)[]>> = {
//     "|": {
//         N: ["|", "F", "7", "."],
//         E: [undefined, "#", "|", "F", "L", "."],
//         S: ["|", "L", "J", "."],
//         W: [undefined, "#", "|", "7", "J", "."],
//     },
//     "-": {
//         N: [undefined, "#", "-", "L", "J", "."],
//         E: ["-", "7", "J", "."],
//         S: [undefined, "#", "-", "F", "7", "."],
//         W: ["-", "F", "L", "."],
//     },
//     F: {
//         N: [undefined, "#", "-", "L", "J", "."],
//         E: ["-", "7", "J", "."],
//         S: ["|", "L", "J", "."],
//         W: [undefined, "#", "|", "7", "J", "."],
//     },
//     "7": {
//         N: [undefined, "#", "-", "L", "J", "."],
//         E: [undefined, "#", "|", "F", "L", "."],
//         S: ["|", "L", "J", "."],
//         W: ["-", "F", "L", "."],
//     },
//     L: {
//         N: ["|", "F", "7", "."],
//         E: ["-", "7", "J", "."],
//         S: [undefined, "#", "-", "F", "7", "."],
//         W: [undefined, "#", "|", "7", "J", "."],
//     },
//     J: {
//         N: ["|", "F", "7", "."],
//         E: [undefined, "#", "|", "F", "L", "."],
//         S: [undefined, "#", "-", "F", "7", "."],
//         W: ["-", "F", "L", "."],
//     },
// }

// const printGrid = (grid: string[][]): void => {
//     console.warn(grid.map((row) => row.join("")).join("\n"), "\n", "\n")
// }

// const getGridCost = (grid: string[][]): number =>
//     grid
//         .map((row, r) =>
//             row.map((col, c) => {
//                 const base =
//                     col === "|" ? 2
//                     : col === "-" ? 3
//                     : col === "F" ? 5
//                     : col === "7" ? 7
//                     : col === "L" ? 11
//                     : col === "J" ? 13
//                     : 0

//                 if (!base) return 0

//                 return base * (1 + c * 1000 + r)
//             }),
//         )
//         .flat()
//         .reduce((left, right) => left + right)

// const getDerivedGrid = (grid: string[][]): string[][] => {
//     try {
//         const newGrid = grid.map((row, r) =>
//             row.map((col, c) => {
//                 if (col !== ".") return col

//                 if (!getValidCell(grid, r, c)) throw "ww"

//                 return getValidCell(grid, r, c) ?? col
//             }),
//         )
//     } catch {
//         return {}
//     }

//     if (JSON.stringify(grid) === JSON.stringify(newGrid)) return newGrid

//     return getDerivedGrid(newGrid)
// }

// const isWireValid = (
//     grid: string[][],
//     wire: string,
//     r: number,
//     c: number,
// ): boolean => {
//     const N = grid[r - 1]?.[c]
//     const E = grid[r]?.[c + 1]
//     const S = grid[r + 1]?.[c]
//     const W = grid[r]?.[c - 1]

//     const northOptions = WIRES[wire]?.["N"]
//     const eastOptions = WIRES[wire]?.["E"]
//     const southOptions = WIRES[wire]?.["S"]
//     const westOptions = WIRES[wire]?.["W"]

//     if (!northOptions || !eastOptions || !southOptions || !westOptions)
//         throw "Options do not exist!"

//     return (
//         northOptions.includes(N) &&
//         eastOptions.includes(E) &&
//         southOptions.includes(S) &&
//         westOptions.includes(W)
//     )
// }

// const getValidCell = (
//     grid: string[][],
//     r: number,
//     c: number,
// ): string | null => {
//     const validCells = Object.keys(WIRES).filter((wire) =>
//         isWireValid(grid, wire, r, c),
//     )

//     if (validCells.length === 1 && validCells[0])
//         return validCells[0] ? (validCells[0][0] ?? null) : null

//     return null
// }

// const takeFirstDotAndDerive = (
//     grid: string[][],
//     dots: { r: number; c: number }[],
// ): string[][] | null => {
//     if (hasLoopWithDots(grid)) return null

//     const firstDot = dots[0]

//     if (!firstDot) return is1Loop(grid) ? grid : null

//     for (const wire of Object.keys(WIRES)) {
//         if (!isWireValid(grid, wire, firstDot.r, firstDot.c)) continue

//         const clonedGrid = JSON.parse(JSON.stringify(grid))

//         clonedGrid[firstDot.r][firstDot.c] = wire

//         const derivedGrid = getDerivedGrid(clonedGrid)

//         const newDots = getDots(derivedGrid)

//         const result = takeFirstDotAndDerive(derivedGrid, newDots)

//         if (result) return result
//     }

//     return null
// }

// const getDots = (grid: string[][]): { r: number; c: number }[] =>
//     grid
//         .flatMap((row, r) =>
//             row.map((col, c) => (col === "." ? { r, c } : null)),
//         )
//         .filter((cell) => cell !== null)

// const moveToNext = (
//     grid: string[][],
//     { r, c }: { r: number; c: number },
//     previous: { r: number; c: number },
// ): { r: number; c: number } | null => {
//     const wire = grid[r]?.[c]

//     if (!wire) {
//         throw "no wire"
//     }

//     if (wire === "-") {
//         if (previous.c < c) return { r, c: c + 1 }
//         if (previous.c > c) return { r, c: c - 1 }
//     }

//     if (wire === "|") {
//         if (previous.r < r) return { r: r + 1, c }
//         if (previous.r > r) return { r: r - 1, c }
//     }

//     if (wire === "F") {
//         if (previous.r !== r) return { r, c: c + 1 }
//         if (previous.r === r) return { r: r + 1, c }
//     }

//     if (wire === "7") {
//         if (previous.r !== r) return { r, c: c - 1 }
//         if (previous.r === r) return { r: r + 1, c: c }
//     }

//     if (wire === "L") {
//         if (previous.r !== r) return { r, c: c + 1 }
//         if (previous.r === r) return { r: r - 1, c: c }
//     }

//     if (wire === "J") {
//         if (previous.r !== r) return { r, c: c - 1 }
//         if (previous.r === r) return { r: r - 1, c }
//     }

//     return null
// }

// const hasLoopWithDots = (grid: string[][]): boolean => {
//     if (getDots(grid).length === 0) return false

//     const tried = new Set<string>()

//     return grid.some((row, r) =>
//         row.some((cell, c) => {
//             if (cell === ".") return false

//             if (tried.has(`${r}_${c}`)) return false

//             tried.add(`${r}_${c}`)

//             let current = { r, c }
//             let previous = { r: Infinity, c: Infinity }
//             let start = { r, c }

//             while (true) {
//                 const next = moveToNext(grid, current, previous)

//                 if (next === null) return false

//                 if (next.r === start.r && next.c === start.c) return true

//                 previous = current
//                 current = next
//             }
//         }),
//     )
// }

// const is1Loop = (grid: string[][]): boolean => {
//     let visited = [{ r: 0, c: 0 }]
//     let cellsCount = grid
//         .flatMap((row, r) =>
//             row.map((col, c) => (col !== "#" ? { r, c } : null)),
//         )
//         .filter((cell) => cell !== null).length

//     let current = { r: 0, c: 0 }
//     let previous = { r: Infinity, c: Infinity }

//     while (visited.length < cellsCount) {
//         const next = moveToNext(grid, current, previous)

//         if (visited.some((v) => v.r === next.r && v.c === next.c)) return false

//         visited.push(next)
//         previous = current
//         current = next
//     }

//     return true
// }

// export const part01 = (input: string): number => {
//     const grid = input
//         .trim()
//         .split("\n")
//         .map((line) => line.trim().split(""))

//     const derivedGrid = getDerivedGrid(grid)

//     return getGridCost(derivedGrid)
// }

// export const part02 = (input: string): number => {
//     const grid = input
//         .trim()
//         .split("\n")
//         .map((line) => line.trim().split(""))

//     const derivedGrid = getDerivedGrid(grid)

//     const dots = getDots(derivedGrid)

//     const validResult = takeFirstDotAndDerive(derivedGrid, dots)

//     if (!validResult) throw "validResult"

//     return getGridCost(validResult)
// }
