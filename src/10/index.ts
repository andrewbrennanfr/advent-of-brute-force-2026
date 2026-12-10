// const print = (grid: string[][]): void => {
//     console.warn(grid.map((row) => row.join("")).join("\n"), "\n", "\n")
// }

// const splitRegion = (region: string[][]): string[][][] => {
//     const firstRow = region.at(1) ?? []

//     const splitIndexes = firstRow
//         .map((_, c) => (region.every((row) => row.at(c) === "#") ? c : null))
//         .filter((index) => index !== null)

//     const ranges = splitIndexes
//         .map((index, i) =>
//             i !== splitIndexes.length - 1 ?
//                 ([index, splitIndexes.at(i + 1) ?? Infinity] as const)
//             :   null,
//         )
//         .filter((index) => index !== null)

//     return ranges.map(([start, end]) =>
//         region.map((row) => row.slice(start, end + 1)),
//     )
// }

// const getRegionCost = (region: string[][]): number => {
//     const subregions = splitRegion(region)

//     const subregionCosts = subregions.map((subregion) =>
//         getSubRegionCost(subregion),
//     )

//     return subregionCosts.reduce((left, right) => left + right)
// }

// const getBroadcastCost = (region: string[][]): number => {
//     const subregions = splitRegion(region)

//     const starts = subregions.map((subregion) => {
//         const startR = subregion.findIndex((row) => row.includes("@"))
//         const startC = (subregion.at(startR) ?? []).indexOf("@")

//         subregion[startR][startC] = "."

//         return { r: startR, c: startC }
//     })

//     const ends = subregions.map((subregion) => {
//         const shelterR = subregion.findIndex((row) => row.includes("S"))
//         const shelterC = (subregion.at(shelterR) ?? []).indexOf("S")

//         subregion[shelterR][shelterC] = "."

//         return { r: shelterR, c: shelterC }
//     })

//     const result = getSubBroadcastCost(subregions, starts, ends)

//     console.warn(result)

//     return result
// }

// const getShortestWeights = (
//     region: string[][],
//     start: { r: number; c: number },
// ): number[][] => {
//     const toVisit: [{ r: number; c: number }, number][] = [[start, 0]]
//     const visited = new Set<string>()
//     const weights = region.map((row) => row.map(() => Infinity))

//     while (toVisit.length) {
//         const [next, nextCost = Infinity] = toVisit.shift() ?? []

//         if (!next) throw "There is no next to visit"

//         if (visited.has(`${next.r}_${next.c}`)) continue

//         const knownWeight = weights[next.r]?.[next.c] ?? Infinity

//         if (nextCost < knownWeight) {
//             const weightRow = weights[next.r]

//             if (!weightRow) throw "There is no weight row"
//             weightRow[next.c] = nextCost
//         }

//         const nextMoves = [
//             { r: next.r - 1, c: next.c },
//             { r: next.r, c: next.c + 1 },
//             { r: next.r + 1, c: next.c },
//             { r: next.r, c: next.c - 1 },
//         ].filter(
//             ({ r, c }) => region[r] && region[r][c] && region[r][c] !== "#",
//         )

//         nextMoves.forEach((nextMove) => {
//             toVisit.push([nextMove, nextCost + 1])
//         })

//         visited.add(`${next.r}_${next.c}`)

//         toVisit.sort((left, right) => left[1] - right[1])
//     }

//     return weights
// }

// const getShortestPath = (
//     region: string[][],
//     start: { r: number; c: number },
//     end: { r: number; c: number },
// ): string[] => {
//     const weights = getShortestWeights(region, start)

//     let current = end
//     let path: string[] = []

//     while (current.r !== start.r || current.c !== start.c) {
//         const currentWeight = weights[current.r]?.[current.c] ?? Infinity

//         const nexts = [
//             { r: current.r - 1, c: current.c },
//             { r: current.r, c: current.c + 1 },
//             { r: current.r + 1, c: current.c },
//             { r: current.r, c: current.c - 1 },
//         ]

//         const previousIndex = nexts.findIndex(
//             ({ r, c }) => weights[r] && weights[r][c] === currentWeight - 1,
//         )
//         const previous = nexts.at(previousIndex)

//         if (!previous) throw "Could not find previous"

//         current = previous

//         path.push(["D", "L", "U", "R"][previousIndex] ?? "X")
//     }

//     return path.toReversed()
// }

// const getShortestDistance = (
//     region: string[][],
//     start: { r: number; c: number },
//     end: { r: number; c: number },
// ): number => {
//     const weights = getShortestWeights(region, start)

//     return weights[end.r]?.[end.c] ?? Infinity
// }

// const getSubRegionCost = (region: string[][]): number => {
//     const startR = region.findIndex((row) => row.includes("@"))
//     const startC = (region.at(startR) ?? []).indexOf("@")

//     const shelterR = region.findIndex((row) => row.includes("S"))
//     const shelterC = (region.at(shelterR) ?? []).indexOf("S")

//     return getShortestDistance(
//         region,
//         { r: startR, c: startC },
//         { r: shelterR, c: shelterC },
//     )
// }

// const getSubBroadcastCost = (
//     regions: string[][][],
//     starts: { r: number; c: number }[],
//     ends: { r: number; c: number }[],
//     depth = 1,
//     cache = new Map<string, number>(),
// ): number => {
//     if (
//         starts.every((start, i) => {
//             const end = ends.at(i)

//             if (!end) throw "missing matching end"

//             return start.r === end.r && start.c === end.c
//         })
//     ) {
//         console.warn(depth)
//         return depth
//     }

//     const hash = starts
//         .flatMap((start, i) => {
//             const end = ends.at(i)

//             if (!end) throw "missing matching end"

//             return `${start.r}_${start.c}_${end.r}_${end.c}`
//         })
//         .join("_")

//     if ((cache.get(hash) ?? Infinity) <= depth) {
//         return Infinity
//     }

//     cache.set(hash, depth)

//     const possibleOptions = [
//         starts.map((start, i) => {
//             const proposedStart = { r: start.r - 1, c: start.c }
//             const region = regions.at(i)

//             if (!region) throw "missing region"

//             if (
//                 region[proposedStart.r] &&
//                 region[proposedStart.r]?.[proposedStart.c] === "#"
//             )
//                 return start

//             return proposedStart
//         }),
//         starts.map((start, i) => {
//             const proposedStart = { r: start.r, c: start.c + 1 }

//             const region = regions.at(i)

//             if (!region) throw "missing region"

//             if (
//                 region[proposedStart.r] &&
//                 region[proposedStart.r]?.[proposedStart.c] === "#"
//             )
//                 return start

//             return proposedStart
//         }),
//         starts.map((start, i) => {
//             const proposedStart = { r: start.r + 1, c: start.c }

//             const region = regions.at(i)

//             if (!region) throw "missing region"

//             if (
//                 region[proposedStart.r] &&
//                 region[proposedStart.r]?.[proposedStart.c] === "#"
//             )
//                 return start

//             return proposedStart
//         }),
//         starts.map((start, i) => {
//             const proposedStart = { r: start.r, c: start.c - 1 }

//             const region = regions.at(i)

//             if (!region) throw "missing region"

//             if (
//                 region[proposedStart.r] &&
//                 region[proposedStart.r]?.[proposedStart.c] === "#"
//             )
//                 return start

//             return proposedStart
//         }),
//     ].filter(
//         (possibleOptions) =>
//             JSON.stringify(starts) !== JSON.stringify(possibleOptions) &&
//             possibleOptions.every((start, i) => {
//                 const region = regions.at(i)

//                 if (!region) throw "missing region"

//                 return region[start.r] && region[start.r]?.[start.c] === "."
//             }),
//     )

//     return Math.min(
//         ...possibleOptions.map((newStarts) => {
//             return getSubBroadcastCost(
//                 regions,
//                 newStarts,
//                 ends,
//                 depth + 1,
//                 cache,
//             )
//         }),
//     )
// }

// export const part01 = (input: string): number => {
//     const regions = input
//         .trim()
//         .split("\n\n")
//         .map((block) =>
//             block
//                 .trim()
//                 .split("\n")
//                 .map((line) => line.split("")),
//         )

//     const costs = regions.map((region) => getRegionCost(region))

//     return costs.reduce((left, right) => left * right)
// }

// export const part02 = (input: string): number => {
//     const regions = input
//         .trim()
//         .split("\n\n")
//         .map((block) =>
//             block
//                 .trim()
//                 .split("\n")
//                 .map((line) => line.split("")),
//         )

//     const costs = regions.map((region) => getBroadcastCost(region))

//     return costs.reduce((left, right) => left * right)

//     // const paths = regions.map((region) => {
//     //     const subregions = splitRegion(region)

//     //     return subregions.map((subregion) => {
//     //         const startR = subregion.findIndex((row) => row.includes("@"))
//     //         const startC = (subregion.at(startR) ?? []).indexOf("@")

//     //         const shelterR = subregion.findIndex((row) => row.includes("S"))
//     //         const shelterC = (subregion.at(shelterR) ?? []).indexOf("S")

//     //         return [
//     //             subregion,
//     //             getShortestPath(
//     //                 subregion,
//     //                 { r: startR, c: startC },
//     //                 { r: shelterR, c: shelterC },
//     //             ).join(""),
//     //         ] as const
//     //     })
//     // })

//     /*

//     given 3 grids
//         if im at the end - stop with this number of moves (depth?)

//     if i've seen the grid at this point before, at a more shallow depth
//         return Infinity

//     otherwise
//         what are the options I can go to next
//             make those moves
//                 return min(alloptions)

//     */

//     /*
//     I have 3 regions & 3 best paths

//     for every path, is the next step the same
//         if so, make it

//     otherwise
//         is there any move that can be made, that doesn't move the other maps
//             if so make it

//     otherwise
//         for every option - we split?
//             and start again?
//     */

//     // return paths
//     //     .map((path) => path.reduce((left, right) => left + right.length, 0))
//     //     .reduce((left, right) => left * right)
// }
