const getBarcodes = (input: string): string[][] =>
    input
        .trim()
        .split("\n")
        .map((line) => line.split(""))

const getShortestRepeatable = (barcode: string[], size = 1): number =>
    (
        Map.groupBy(barcode, (_, i) => i % size)
            .values()
            .every(
                (group) =>
                    new Set(group.filter((letter) => letter !== "?")).size <= 1,
            )
    ) ?
        size
    :   getShortestRepeatable(barcode, size + 1)

/* -------------------------------------------------------------------------- */

export const part01 = (input: string): number =>
    getBarcodes(input)
        .map((barcode) => getShortestRepeatable(barcode))
        .reduce((left, right) => left + right)

export const part02 = (input: string): number =>
    getShortestRepeatable(getBarcodes(input).flat())
