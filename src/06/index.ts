// const getAllLights = (instructions: Map<number, number[]>): number[] =>
//     Array.from(
//         new Set(
//             instructions
//                 .entries()
//                 .flatMap(([light, lights]) => [light, ...lights]),
//         ),
//     )

// const getEdgeLights = (
//     instructions: Map<number, number[]>,
//     allLights: number[],
// ): number[] =>
//     allLights.filter((light) => {
//         const links = instructions.get(light) ?? []
//         const linkedTo = [...instructions]
//             .filter(([, lights]) => lights.includes(light))
//             .map(([light]) => light)

//         return new Set([...links, ...linkedTo]).size < 4
//     })

// const getNonEdgeLights = (
//     allLights: number[],
//     edgeLights: number[],
// ): number[] => allLights.filter((light) => !edgeLights.includes(light))

// const getInstructions = (input: string): Map<number, number[]> => {
//     const base = new Map(
//         input
//             .trim()
//             .split("\n")
//             .map((line) => line.split(/-|,/))
//             .map(([light = "", ...lights]) => [
//                 +light,
//                 lights.map((light) => +light),
//             ]),
//     )

//     return new Map(
//         getAllLights(base)
//             .values()
//             .map((light) => {
//                 const containedIn = base
//                     .entries()
//                     .filter(([, lights]) => lights.includes(light))
//                     .map(([light]) => light)

//                 const contains = base.get(light) ?? []

//                 return [light, [...contains, ...containedIn]]
//             }),
//     )
// }

// const getNextInstructions = (
//     instructions: Map<number, number[]>,
//     nonEdgeLights: number[],
//     edgeLights: number[],
// ): Map<number, number[]> =>
//     new Map(
//         nonEdgeLights.map((light) => [
//             light,
//             (instructions.get(light) ?? []).filter(
//                 (light) => !edgeLights.includes(light),
//             ),
//         ]),
//     )

// const getCentralLight = (instructions: Map<number, number[]>): number => {
//     if (instructions.size === 1)
//         return instructions.keys().toArray().at(0) ?? Infinity

//     const allLights = getAllLights(instructions)
//     const edgeLights = getEdgeLights(instructions, allLights)
//     const nonEdgeLights = getNonEdgeLights(allLights, edgeLights)

//     const nextInstructions = getNextInstructions(
//         instructions,
//         nonEdgeLights,
//         edgeLights,
//     )

//     return getCentralLight(nextInstructions)
// }

// const getShortestDistance = (
//     instructions: Map<number, number[]>,
//     start: number,
//     end: number,
// ): number => {
//     const toVisit: [number, number][] = [[start, 0]]
//     const visited = new Set<number>()
//     const weights = new Map<number, number>(
//         [...instructions.keys()].map((key) => [key, Infinity]),
//     )

//     while (toVisit.length) {
//         const next = toVisit.shift()

//         if (!next) throw "next"

//         const [nextToVisit, nextCost] = next

//         if (visited.has(nextToVisit)) continue

//         const knownWeight = weights.get(nextToVisit) ?? Infinity

//         if (nextCost < knownWeight) {
//             weights.set(nextToVisit, nextCost)
//         }

//         const nextMoves = instructions.get(nextToVisit)

//         if (!nextMoves) throw "nextMoves"

//         nextMoves.forEach((nextMove) => {
//             toVisit.push([nextMove, nextCost + 1])
//         })

//         visited.add(nextToVisit)

//         toVisit.sort((left, right) => left[1] - right[1])
//     }

//     return weights.get(end) ?? -99
// }

// const getGrid = (
//     instructions: Map<number, number[]>,
//     start?: number,
//     flip = false,
// ): number[][] => {
//     const neighbours = (light: number): number[] => [
//         ...new Set(instructions.get(light) ?? []),
//     ]
//     const allLights = getAllLights(instructions)
//     const size = Math.sqrt(allLights.length)
//     const corners = allLights.filter((light) => neighbours(light).length === 2)
//     const corner = start ?? corners[Math.floor(Math.random() * corners.length)]

//     if (corner === undefined) throw "corner"
//     if (!corners.includes(corner)) throw `${corner} is not a corner`

//     const visited = new Set<number>([corner])
//     const grid: number[][] = [[corner]]

//     const take = (light: number): number => {
//         visited.add(light)

//         return light
//     }

//     // first row: walk along the edge (unvisited neighbour with < 4 links)
//     for (let c = 1; c < size; c++) {
//         const nexts = neighbours(grid[0]![c - 1]!).filter(
//             (light) => !visited.has(light) && neighbours(light).length < 4,
//         )
//         // from the corner both edges are candidates: flip picks the other one
//         const next = c === 1 && flip ? nexts[1] : nexts[0]

//         if (next === undefined) throw `row 0, col ${c}`

//         grid[0]!.push(take(next))
//     }

//     // every other cell: the only unvisited neighbour of the cell above
//     for (let r = 1; r < size; r++) {
//         grid.push(
//             grid[r - 1]!.map((above, c) => {
//                 const below = neighbours(above).filter(
//                     (light) => !visited.has(light),
//                 )

//                 if (below.length !== 1) throw `row ${r}, col ${c}`

//                 return take(below[0]!)
//             }),
//         )
//     }

//     return grid
// }

// type Point = [number, number]

// function pointsAtDistance(row: number, col: number, n: number): Point[] {
//     const points: Point[] = []

//     for (let dr = -n; dr <= n; dr++) {
//         const dc = n - Math.abs(dr)

//         points.push([row + dr, col + dc])

//         if (dc !== 0) {
//             points.push([row + dr, col - dc])
//         }
//     }

//     return points
// }

// /* -------------------------------------------------------------------------- */

// export const part01 = (input: string): number =>
//     getCentralLight(getInstructions(input))

// export const part02 = (
//     input: string,
//     target: number,
//     [oneCoord, twoCoord, threeCoord]: [
//         [number, number],
//         [number, number],
//         [number, number],
//     ],
// ): string => {
//     const instructions = getInstructions(input)
//     const allLights = getAllLights(instructions)
//     const edgeLights = getEdgeLights(instructions, allLights)

//     const corners = edgeLights.filter(
//         (light) => instructions.get(light)?.length === 2,
//     )

//     const gridOption1 = getGrid(instructions, corners.at(0), false)
//     const oneR = gridOption1.findIndex((row) => row.includes(1))
//     const oneC = gridOption1.at(oneR)?.indexOf(1)
//     const twoR = gridOption1.findIndex((row) => row.includes(2))
//     const twoC = gridOption1.at(twoR)?.indexOf(2)

//     if (
//         oneCoord[0] - oneR === twoCoord[0] - twoR &&
//         oneCoord[1] - oneC === twoCoord[1] - twoC
//     ) {
//         const r = gridOption1.findIndex((row) => row.includes(target))
//         const c = gridOption1.at(r)?.indexOf(target)

//         return `${r + (oneCoord[0] - oneR)},${c + (oneCoord[1] - oneC)}`
//     }

//     // const gridOption2 = getGrid(instructions, corners.at(1))
//     // const gridOption3 = getGrid(instructions, corners.at(2))
//     // const gridOption4 = getGrid(instructions, corners.at(3))

//     // const grid: (number | null)[][] = Array.from(
//     //     { length: Math.sqrt(allLights.length) },
//     //     () => Array.from({ length: Math.sqrt(allLights.length) }, () => null),
//     // )

//     // const corner1 = corners.at(3)

//     // if (!corner1) throw "corner1"

//     // const visited = new Set<number>()

//     // grid.forEach((row, r) => {
//     //     row.forEach((_, c) => {
//     //         console.warn(grid)

//     //         if (r === 0 && c === 0) {
//     //             row[c] = corner1
//     //             visited.add(corner1)

//     //             return
//     //         }

//     //         if (c === 0) {
//     //             const previous = grid[r - 1][c]

//     //             const nexts = instructions
//     //                 .get(previous)
//     //                 ?.filter((light) => !visited.has(light))

//     //             const sizes = nexts?.map(
//     //                 (next) =>
//     //                     instructions
//     //                         .get(next)
//     //                         ?.filter((light) => !visited.has(light)).length,
//     //             )

//     //             const index = sizes.indexOf(Math.min(...sizes))

//     //             const next = nexts[index]

//     //             row[c] = next
//     //             visited.add(next)

//     //             return
//     //         }

//     //         if (r === grid.length - 2) {
//     //             const previous = row[c - 1]

//     //             const nexts = instructions
//     //                 .get(previous)
//     //                 ?.filter((light) => !visited.has(light))

//     //             const sizes = nexts?.map(
//     //                 (next) =>
//     //                     instructions
//     //                         .get(next)
//     //                         ?.filter((light) => !visited.has(light)).length,
//     //             )

//     //             const index = sizes.indexOf(Math.max(...sizes))

//     //             const next = nexts[index]

//     //             row[c] = next
//     //             visited.add(next)

//     //             return
//     //         }

//     //         const previous = row[c - 1]

//     //         const nexts = instructions
//     //             .get(previous)
//     //             ?.filter((light) => !visited.has(light))

//     //         const sizes = nexts?.map(
//     //             (next) =>
//     //                 instructions
//     //                     .get(next)
//     //                     ?.filter((light) => !visited.has(light)).length,
//     //         )

//     //         const index = sizes.indexOf(Math.min(...sizes))

//     //         const next = nexts[index]

//     //         if (next === undefined) {
//     //             console.warn(visited, nexts, instructions.get(previous))
//     //             throw "xx"
//     //         }

//     //         row[c] = next
//     //         visited.add(next)

//     //         return
//     //     })
//     // })

//     // console.warn(grid)

//     // grid.forEach((row, r) => {
//     //     row.forEach((_, c) => {
//     //         console.warn(grid)
//     //         if (r === 0 && c === 0) {
//     //             row[c] = corner1
//     //             visited.add(corner1)

//     //             return
//     //         }

//     //         if (c === 0) {
//     //             const prev = grid[r - 1]?.[0]

//     //             if (!prev) throw "prev"

//     //             const next = instructions
//     //                 .get(prev)
//     //                 ?.find((light) => !visited.has(light))

//     //             if (!next) throw "next"

//     //             row[c] = next
//     //             visited.add(next)

//     //             return
//     //         }

//     //         if (c === row.length - 1) {
//     //             const prev = row[c - 1]

//     //             if (!prev) throw "prev"

//     //             const next = instructions
//     //                 .get(prev)
//     //                 ?.find(
//     //                     (light) =>
//     //                         !visited.has(light) &&
//     //                         instructions
//     //                             .get(light)
//     //                             ?.filter((a) => !visited.has(a)).length === 1,
//     //                 )

//     //             if (!next) throw "next"

//     //             row[c] = next
//     //             visited.add(next)

//     //             return
//     //         }

//     //         const prev = row[c - 1]

//     //         if (!prev) throw "prev"

//     //         const next = instructions
//     //             .get(prev)
//     //             ?.find(
//     //                 (light) =>
//     //                     !visited.has(light) &&
//     //                     (!grid[r - 1] ||
//     //                         instructions
//     //                             .get(grid[r - 1]?.[c])
//     //                             ?.includes(light)),
//     //             )

//     //         if (!next) throw "next"

//     //         row[c] = next
//     //         visited.add(next)
//     //     })
//     // })

//     // console.warn(grid)

//     /* ---------------------------------------------------------------------- */

//     const shortestDistanceOne = getShortestDistance(instructions, 1, target)
//     const pointsFromOne = pointsAtDistance(
//         oneCoord[0],
//         oneCoord[1],
//         shortestDistanceOne,
//     ).map((coord) => coord.join(","))

//     const shortestDistanceTwo = getShortestDistance(instructions, 2, target)
//     const pointsFromTwo = pointsAtDistance(
//         twoCoord[0],
//         twoCoord[1],
//         shortestDistanceTwo,
//     ).map((coord) => coord.join(","))

//     const shortestDistanceThree = getShortestDistance(instructions, 3, target)
//     const pointsFromThree = pointsAtDistance(
//         threeCoord[0],
//         threeCoord[1],
//         shortestDistanceThree,
//     ).map((coord) => coord.join(","))

//     const shortList = pointsFromOne.filter(
//         (coord) =>
//             pointsFromTwo.includes(coord) && pointsFromThree.includes(coord),
//     )

//     console.warn(shortList)

//     /* ---------------------------------------------------------------------- */

//     // const center = getCentralLight(getInstructions(input))
//     // const shortestDistanceOneCenter = getShortestDistance(
//     //     instructions,
//     //     1,
//     //     center,
//     // )
//     // const pointsFromOneCenter = pointsAtDistance(
//     //     oneCoord[0],
//     //     oneCoord[1],
//     //     shortestDistanceOneCenter,
//     // ).map((coord) => coord.join(","))

//     // const shortestDistanceTwoCenter = getShortestDistance(
//     //     instructions,
//     //     2,
//     //     center,
//     // )
//     // const pointsFromTwoCenter = pointsAtDistance(
//     //     twoCoord[0],
//     //     twoCoord[1],
//     //     shortestDistanceTwoCenter,
//     // ).map((coord) => coord.join(","))

//     // const shortestDistanceThreeCenter = getShortestDistance(
//     //     instructions,
//     //     3,
//     //     center,
//     // )
//     // const pointsFromThreeCenter = pointsAtDistance(
//     //     threeCoord[0],
//     //     threeCoord[1],
//     //     shortestDistanceThreeCenter,
//     // ).map((coord) => coord.join(","))

//     // const centerShortlist = pointsFromOneCenter.filter(
//     //     (coord) =>
//     //         pointsFromTwoCenter.includes(coord) &&
//     //         pointsFromThreeCenter.includes(coord),
//     // )

//     // /* ---------------------------------------------------------------------- */

//     // const centralDistance = getShortestDistance(instructions, target, center)

//     // const shorterShortlist = targetShortlist.filter((possibleTarget) => {
//     //     return centerShortlist.some((possibleCenter) => {
//     //         const coordsFromCenter = pointsAtDistance(
//     //             +possibleCenter.split(",")[0],
//     //             +possibleCenter.split(",")[1],
//     //             centralDistance,
//     //         ).map((coord) => coord.join(","))

//     //         return coordsFromCenter.includes(possibleTarget)
//     //     })
//     // })

//     // console.warn(shorterShortlist.length)

//     // const corners = instructions
//     //     .entries()
//     //     .filter(([, lights]) => lights.length === 2)
//     //     .map(([, coord]) => coord)

//     // const centralCoordinate = console.warn(corners.toArray())

//     // const center = getCentralLight(getInstructions(input))

//     // const bruteForce: [number, number][] = []

//     // for (
//     //     let r = Math.min(oneCoord[0], twoCoord[0], threeCoord[0]);
//     //     r <= Math.max(oneCoord[0], twoCoord[0], threeCoord[0]);
//     //     r++
//     // ) {
//     //     for (
//     //         let c = Math.min(oneCoord[1], twoCoord[1], threeCoord[1]);
//     //         c <= Math.max(oneCoord[1], twoCoord[1], threeCoord[1]);
//     //         c++
//     //     ) {
//     //         bruteForce.push([r, c])
//     //     }
//     // }

//     // const possibleAnswers = new Set(
//     //     bruteForce.flatMap((centralCoordinate) => {
//     //         const coordsFromCenter = pointsAtDistance(
//     //             centralCoordinate[0],
//     //             centralCoordinate[1],
//     //             centralDistance,
//     //         ).map((coord) => coord.join(","))

//     //         return shortlist.filter((coord) => coordsFromCenter.includes(coord))
//     //     }),
//     // )

//     // const possibleTargets = new Set(
//     //     possibleCenters.flatMap((centralCoordinate) => {
//     //         const coordsFromCenter = pointsAtDistance(
//     //             centralCoordinate[0],
//     //             centralCoordinate[1],
//     //             centralDistance,
//     //         ).map((coord) => coord.join(","))

//     //         return shortlist.filter((coord) => coordsFromCenter.includes(coord))
//     //     }),
//     // )

//     // console.warn(possibleAnswers)

//     // const toto = bruteForce.filter((centralCoordinate) => {
//     //     const coordsFromCenter = pointsAtDistance(
//     //         centralCoordinate[0],
//     //         centralCoordinate[1],
//     //         centralDistance,
//     //     ).map((coord) => coord.join(","))

//     //     console.warn(coordsFromCenter)

//     //     return shortlist.some((coord) => coordsFromCenter.includes(coord))
//     // })

//     // return shortlist.filter((candidate) => {

//     // })
// }
