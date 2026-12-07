// export const part01 = (input: string): string => {
//     const instructions = input.trim().split("\n")

//     let isAts: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("is at"))
//         .map((instruction) => {
//             const [target = "", xy = ""] = instruction.split(" is at ")
//             const [x = "Infinity", y = "Infinity"] = xy.split(",")

//             return [target, { x: +x, y: +y }]
//         })

//     let isFroms: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("from"))
//         .map((instruction) => {
//             const [target = "", from = ""] = instruction.split(" is ")
//             const [xy = "", reference = ""] = from.split(" from ")
//             const [x = "Infinity", y = "Infinity"] = xy.split(",")

//             return [target, { x: +x, y: +y }, reference]
//         })

//     let isBetweens: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("is between"))
//         .filter((instruction) => !instruction.includes("SHOVEL"))
//         .map((instruction) => {
//             const [target = "", between = ""] =
//                 instruction.split(" is between ")
//             const [left = "", right = ""] = between.split(" and ")

//             return [target, left, right]
//         })

//     const canContinue = () => {
//         const hasFromsStill =
//             isFroms.length &&
//             isFroms.some((isFrom) => typeof isFrom[2] === "string")
//         const hasBetweensStill =
//             isBetweens.length &&
//             isBetweens.some(
//                 (isBetween) =>
//                     typeof isBetween[1] === "string" ||
//                     typeof isBetween[2] === "string",
//             )

//         return hasFromsStill || hasBetweensStill
//     }

//     while (canContinue()) {
//         const fromLength = isFroms.length
//         const betweenLength = isBetweens.length

//         isFroms = isFroms.map((isFrom) => {
//             const matchingAt = isAts.find(([target]) => target === isFrom[2])

//             if (matchingAt) {
//                 return [isFrom[0], isFrom[1], matchingAt[1]]
//             }

//             return isFrom
//         })

//         isFroms = isFroms
//             .map((isFrom) => {
//                 if (typeof isFrom[2] !== "string" && isFrom[0]) {
//                     isAts.push([
//                         isFrom[0],
//                         {
//                             x: isFrom[2].x + isFrom[1].x,
//                             y: isFrom[2].y + isFrom[1].y,
//                         },
//                     ])

//                     return null
//                 }

//                 return isFrom
//             })
//             .filter((isFrom) => isFrom !== null)

//         isBetweens = isBetweens.map((isBetween) => {
//             const matchingAt = isAts.find(([target]) => target === isBetween[1])

//             if (matchingAt) {
//                 return [isBetween[0], matchingAt[1], isBetween[2]]
//             }

//             const matchingAt2 = isAts.find(
//                 ([target]) => target === isBetween[2],
//             )

//             if (matchingAt2) {
//                 return [isBetween[0], isBetween[1], matchingAt2[1]]
//             }

//             return isBetween
//         })

//         isBetweens = isBetweens
//             .map((isBetween) => {
//                 if (
//                     typeof isBetween[1] !== "string" &&
//                     typeof isBetween[2] !== "string" &&
//                     isBetween[0]
//                 ) {
//                     isAts.push([
//                         isBetween[0],
//                         {
//                             x:
//                                 Math.max(isBetween[2].x, isBetween[1].x) -
//                                 Math.abs(isBetween[2].x - isBetween[1].x) / 2,
//                             y:
//                                 Math.max(isBetween[2].y, isBetween[1].y) -
//                                 Math.abs(isBetween[2].y - isBetween[1].y) / 2,
//                         },
//                     ])

//                     return null
//                 }

//                 return isBetween
//             })
//             .filter((isBetween) => isBetween !== null)

//         if (
//             fromLength === isFroms.length &&
//             betweenLength === isBetweens.length
//         ) {
//             break
//         }
//     }

//     const shovel = instructions
//         .filter((instruction) => instruction.includes("SHOVEL"))
//         .map((instruction) => {
//             const [target = "", between = ""] =
//                 instruction.split(" is between ")
//             const [left = "", right = ""] = between.split(" and ")

//             return [target, left, right]
//         })
//         .map(
//             ([, left, right]) =>
//                 [
//                     isAts.find(([target]) => target === left),
//                     isAts.find(([target]) => target === right),
//                 ] as const,
//         )
//         .at(0)

//     const x =
//         Math.max(shovel[0][1].x, shovel[1][1].x) -
//         Math.abs(shovel[0][1].x - shovel[1][1].x) / 2

//     const y =
//         Math.max(shovel[0][1].y, shovel[1][1].y) -
//         Math.abs(shovel[0][1].y - shovel[1][1].y) / 2

//     return `${x},${y}`
// }

// export const part02 = (input: string): number => {
//     const instructions = input.trim().split("\n")

//     let isAts: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("is at"))
//         .map((instruction) => {
//             const [target = "", xy = ""] = instruction.split(" is at ")
//             const [x = "Infinity", y = "Infinity"] = xy.split(",")

//             return [target, { x: +x, y: +y }]
//         })

//     let isFroms: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("from"))
//         .map((instruction) => {
//             const [target = "", from = ""] = instruction.split(" is ")
//             const [xy = "", reference = ""] = from.split(" from ")
//             const [x = "Infinity", y = "Infinity"] = xy.split(",")

//             return [target, { x: +x, y: +y }, reference]
//         })

//     isFroms = isFroms.flatMap((isFrom) => [
//         isFrom,
//         [isFrom[2], { x: -isFrom[1].x, y: -isFrom[1].y }, isFrom[0]],
//     ])

//     let isBetweens: (
//         | string
//         | {
//               x: number
//               y: number
//           }
//     )[][] = instructions
//         .filter((instruction) => instruction.includes("is between"))
//         .filter((instruction) => !instruction.includes("SHOVEL"))
//         .map((instruction) => {
//             const [target = "", between = ""] =
//                 instruction.split(" is between ")
//             const [left = "", right = ""] = between.split(" and ")

//             return [target, left, right]
//         })

//     const aliases = isBetweens
//         .filter(
//             ([, left, right]) =>
//                 isBetweens.filter(([, l, r]) => left === l && right === r)
//                     .length > 1,
//         )
//         .map(([, left, right]) =>
//             isBetweens.filter(([, l, r]) => left === l && right === r),
//         )
//         .map((xx) => xx.map(([f]) => f))

//     const canContinue = () => {
//         const hasFromsStill =
//             isFroms.length &&
//             isFroms.some((isFrom) => typeof isFrom[2] === "string")
//         const hasBetweensStill =
//             isBetweens.length &&
//             isBetweens.some(
//                 (isBetween) =>
//                     typeof isBetween[1] === "string" ||
//                     typeof isBetween[2] === "string",
//             )

//         return hasFromsStill || hasBetweensStill
//     }

//     let inARow = 0

//     while (canContinue()) {
//         const fromLength = isFroms.length
//         const betweenLength = isBetweens.length

//         isFroms = isFroms.map((isFrom) => {
//             const matchingAt = isAts.find(([target]) => target === isFrom[2])

//             if (matchingAt) {
//                 return [isFrom[0], isFrom[1], matchingAt[1]]
//             }

//             return isFrom
//         })

//         isFroms = isFroms
//             .map((isFrom) => {
//                 if (typeof isFrom[2] !== "string" && isFrom[0]) {
//                     isAts.push([
//                         isFrom[0],
//                         {
//                             x: isFrom[2].x + isFrom[1].x,
//                             y: isFrom[2].y + isFrom[1].y,
//                         },
//                     ])

//                     return null
//                 }

//                 return isFrom
//             })
//             .filter((isFrom) => isFrom !== null)

//         isBetweens = isBetweens.map((isBetween) => {
//             const matchingAt = isAts.find(([target]) => target === isBetween[1])

//             if (matchingAt) {
//                 return [isBetween[0], matchingAt[1], isBetween[2]]
//             }

//             const matchingAt2 = isAts.find(
//                 ([target]) => target === isBetween[2],
//             )

//             if (matchingAt2) {
//                 return [isBetween[0], isBetween[1], matchingAt2[1]]
//             }

//             return isBetween
//         })

//         isBetweens = isBetweens
//             .map((isBetween) => {
//                 if (
//                     typeof isBetween[1] !== "string" &&
//                     typeof isBetween[2] !== "string" &&
//                     isBetween[0]
//                 ) {
//                     isAts.push([
//                         isBetween[0],
//                         {
//                             x:
//                                 Math.max(isBetween[2].x, isBetween[1].x) -
//                                 Math.abs(isBetween[2].x - isBetween[1].x) / 2,
//                             y:
//                                 Math.max(isBetween[2].y, isBetween[1].y) -
//                                 Math.abs(isBetween[2].y - isBetween[1].y) / 2,
//                         },
//                     ])

//                     return null
//                 }

//                 return isBetween
//             })
//             .filter((isBetween) => isBetween !== null)

//         const knownAts = isAts.map(([target]) => target)

//         if (
//             aliases.some(
//                 ([left, right]) =>
//                     (knownAts.includes(left) && !knownAts.includes(right)) ||
//                     (!knownAts.includes(left) && knownAts.includes(right)),
//             )
//         ) {
//             const matches = aliases.filter(
//                 ([left, right]) =>
//                     (knownAts.includes(left) && !knownAts.includes(right)) ||
//                     (!knownAts.includes(left) && knownAts.includes(right)),
//             )

//             matches.forEach(([left, right]) => {
//                 const leftMatch = isAts.find(([target]) => target === left)

//                 if (leftMatch) {
//                     isAts.push([right, leftMatch[1]])
//                     return
//                 }

//                 const rightMatch = isAts.find(([target]) => target === right)

//                 if (rightMatch) {
//                     isAts.push([left, rightMatch[1]])
//                     return
//                 }

//                 throw "match error"
//             })
//         }

//         if (
//             fromLength === isFroms.length &&
//             betweenLength === isBetweens.length
//         ) {
//             break
//             // isFroms = isFroms.map(([a, b, c]) => [
//             //     c,
//             //     { x: -1 * b.x, y: -1 * b.y },
//             //     a,
//             // ])

//             // inARow++

//             // if (inARow === 1000) break
//         }
//     }

//     const shovel = instructions
//         .filter((instruction) => instruction.includes("SHOVEL"))
//         .map((instruction) => {
//             const [target = "", between = ""] =
//                 instruction.split(" is between ")
//             const [left = "", right = ""] = between.split(" and ")

//             return [target, left, right]
//         })
//         .map(
//             ([, left, right]) =>
//                 [
//                     isAts.find(([target]) => target === left),
//                     isAts.find(([target]) => target === right),
//                 ] as const,
//         )
//         .at(0)

//     const x =
//         Math.max(shovel[0][1].x, shovel[1][1].x) -
//         Math.abs(shovel[0][1].x - shovel[1][1].x) / 2

//     const y =
//         Math.max(shovel[0][1].y, shovel[1][1].y) -
//         Math.abs(shovel[0][1].y - shovel[1][1].y) / 2

//     return `${x},${y}`
// }
