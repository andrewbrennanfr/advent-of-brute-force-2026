const getReachableNumbersShort = (
    buttons: string[],
    current: string,
    press: number = 1,
    reached: Set<string> = new Set(),
): Set<string> => {
    reached.add(current)

    if (press > 3) return reached

    buttons.forEach((button) => {
        getReachableNumbersShort(
            buttons,
            getNextValue(current, button),
            press + 1,
            reached,
        )
    })

    return reached
}

const getReachableNumbersLong = (
    buttons: string[],
    current: string,
    reached: Set<string> = new Set(),
): Set<string> => {
    if (reached.has(current)) return reached

    reached.add(current)

    buttons.forEach((button) => {
        const nextValue = getNextValue(current, button)

        if (nextValue.length <= 4)
            getReachableNumbersLong(buttons, nextValue, reached)
    })

    return reached
}

/* -------------------------------------------------------------------------- */

const getButtons = (input: string): string[] =>
    input.trim().replaceAll(/\[|\]/g, "").split(" ")

const getNextValue = (current: string, button: string): string =>
    button === "bksp" ?
        current.length > 1 ?
            current.slice(0, -1)
        :   "0"
    : button === "oct" ? (+current).toString(8)
    : button.includes("->") ?
        current.replaceAll(button.slice(0, 1), button.slice(-1))
    : button.includes("/") ? `${Math.floor(+current / +button.slice(1))}`
    : button.includes("*") ? `${+current * +button.slice(1)}`
    : current === "0" ? button
    : `${current}${button}`

const getResult = (reached: Set<string>): number =>
    Array.from(reached)
        .map((number) => +number)
        .reduce((left, right) => left + right)

/* -------------------------------------------------------------------------- */

export const part01 = (input: string): number =>
    getResult(getReachableNumbersShort(getButtons(input), "0"))

export const part02 = (input: string): number =>
    getResult(getReachableNumbersLong(getButtons(input), "0"))
