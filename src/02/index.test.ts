import { part01, part02 } from "./"
import input from "./input.txt"
import { describe, expect, test } from "bun:test"

describe("part01", () => {
    test("example", () => {
        expect(part01("obbvb")).toEqual(16)

        expect(part01("roygbv")).toEqual(11)

        expect(part01("vbgyor")).toEqual(30)

        expect(part01("vvvvvv")).toEqual(35)
    })

    test("input", () => {
        expect(part01(input)).toEqual(3577)
    })
})

describe("part02", () => {
    test("example", () => {
        expect(part02("rybryb")).toEqual(32)

        expect(part02("vrvbvg")).toEqual(33)

        expect(part02("groovyyoyo")).toEqual(55)

        expect(part02("roygbvroygbvroygbv")).toEqual(103)
    })

    test("input", () => {
        expect(part02(input)).toEqual(5947)
    })
})
