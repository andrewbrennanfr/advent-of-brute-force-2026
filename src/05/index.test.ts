import { part01, part02 } from "./"
import input from "./input.txt"
import { describe, expect, test } from "bun:test"

const example = `
[9] [*9] [/2] [1->9] [oct] [bksp]
`

describe("part01", () => {
    test("example", () => {
        expect(part01(example)).toEqual(4268)
    })

    test("input", () => {
        expect(part01(input)).toEqual(24710)
    })
})

describe("part02", () => {
    test("example", () => {
        expect(part02(example)).toEqual(35332647)
    })

    test("input", () => {
        expect(part02(input)).toEqual(41211994)
    })
})
