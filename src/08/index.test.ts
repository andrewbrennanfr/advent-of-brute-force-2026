import { part01, part02 } from "./"
import input from "./input.txt"
import { describe, expect, test } from "bun:test"

const example = `
Seed: abcde
Password start: 60
Password length: 8
`

describe("part01", () => {
    test("example", () => {
        expect(part01(example)).toEqual("dceacbed")
    })

    test("input", () => {
        expect(part01(input)).toEqual("ckscvtksgnvtkwks")
    })
})

describe("part02", () => {
    test("example", () => {
        expect(part02(example)).toEqual("edebcaac")
    })

    test("input", () => {
        expect(part02(input)).toEqual("kwcgnvvcsgnvtkwc")
    })
})
