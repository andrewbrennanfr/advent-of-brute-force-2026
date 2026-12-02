const WAYPOINTS = "roygbv"

const getInstructions = (input: string): string[] => input.trim().split("")

const getRearrangedInstructions = (input: string): string[] =>
    getInstructions(input).toSorted(
        (left, right) =>
            (WAYPOINTS.indexOf(right) || WAYPOINTS.length) -
            (WAYPOINTS.indexOf(left) || WAYPOINTS.length),
    )

const getDistanceTravelled = (
    [nextInstruction, ...remainingInstructions]: string[],
    waypoints: string = WAYPOINTS,
    distance: number = 0,
): number => {
    if (!nextInstruction) return distance

    const distanceToTravel =
        waypoints.indexOf(nextInstruction) || waypoints.length

    return getDistanceTravelled(
        remainingInstructions,
        `${waypoints.slice(distanceToTravel)}${waypoints.slice(0, distanceToTravel)}`,
        distance + distanceToTravel,
    )
}

/* -------------------------------------------------------------------------- */

export const part01 = (input: string): number =>
    getDistanceTravelled(getInstructions(input))

export const part02 = (input: string): number =>
    getDistanceTravelled(getRearrangedInstructions(input))
