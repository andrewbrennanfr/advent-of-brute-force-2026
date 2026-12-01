import { part01, part02 } from "./"
import input from "./input.txt"
import { describe, expect, test } from "bun:test"

const example = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`

describe("part01", () => {
    test("example", () => {
        expect(part01(example)).toEqual(186276)
    })

    test("input", () => {
        expect(part01(input)).toEqual(57062816)
    })
})

describe("part02", () => {
    test("example", () => {
        expect(part02(example)).toEqual(193050)
    })

    test("input", () => {
        expect(part02(input)).toEqual(163021374)
    })
})
