const getPassword = (
    seed: string,
    start: number,
    size: number,
    step = 1,
): string => {
    if (seed.length > start + size)
        return seed.slice(start - 1, start - 1 + size)

    const chunk = seed
        .slice(step - 1, step - 1 + step)
        .split("")
        .toReversed()
        .join("")

    const nextSeed = `${seed}${chunk}`

    return getPassword(nextSeed, start, size, step + 1)
}

const getEndingStepStart = (
    seed: string,
    start: number,
    size: number,
): number => {
    let step = 0
    let newNumber = seed.length

    while (newNumber < start + size) {
        newNumber = newNumber + step
        step++
    }

    return step
}

const getStartIndex = (size: number): number => {
    let step = 0
    let newNumber = 0

    while (step < size) {
        newNumber = newNumber + step
        step++
    }

    return newNumber
}

export const part01 = (input: string): string => {
    const lines = input.trim().split("\n")
    const seed = lines.at(0)?.slice(6) ?? ""
    const start = +(lines.at(1)?.slice(16) ?? "")
    const size = +(lines.at(2)?.slice(17) ?? "")

    return getPassword(seed, start, size)
}

export const part02 = (input: string): string => {
    const lines = input.trim().split("\n")
    const seed = lines.at(0)?.slice(6) ?? ""
    const start = 100000000000000 + +(lines.at(1)?.slice(16) ?? "")
    const size = +(lines.at(2)?.slice(17) ?? "")

    const endingStepStartEnd = getEndingStepStart(seed, start, size)

    const finalLine = getPassword(seed, endingStepStartEnd, endingStepStartEnd)
        .split("")
        .toReversed()
        .join("")

    const lineStartIndex = getStartIndex(endingStepStartEnd) + seed.length
    const newStart = start - lineStartIndex

    return finalLine.slice(newStart, newStart + size)
}
