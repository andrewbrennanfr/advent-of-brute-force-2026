import { part01, part02 } from "./"
import input from "./input.txt"
import { describe, expect, test } from "bun:test"

describe("part01", () => {
    test("example", () => {
        expect(
            part01(`
#...#
.....
.....
.....
#...#
        `),
        ).toEqual(1)

        expect(
            part01(`
.#..#
.....
.....
.#..#
.....
        `),
        ).toEqual(1)

        expect(
            part01(`
.....
.....
.##..
.##..
.....
        `),
        ).toEqual(1)

        expect(
            part01(`
#.###
.##.#
##.##
.#.#.
.##.#
        `),
        ).toEqual(1)

        expect(
            part01(`
#..#
.##.
.##.
#..#
        `),
        ).toEqual(2)

        expect(
            part01(`
#...#
.....
..#.#
.....
#.#.#
        `),
        ).toEqual(2)

        expect(
            part01(`
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
        `),
        ).toEqual(2)

        expect(
            part01(`
.##..
.##.#
.....
#.##.
..##.
        `),
        ).toEqual(2)

        expect(
            part01(`
#.#.#
.....
#.#.#
.....
#.#.#
        `),
        ).toEqual(5)

        expect(
            part01(`
#####
#####
#####
#####
#####
        `),
        ).toEqual(30)
    })

    test("input", () => {
        expect(part01(input)).toEqual(400)
    })
})

describe("part02", () => {
    test("example", () => {
        expect(
            part02(`
#...#
.....
.....
.....
#...#
        `),
        ).toEqual(1)

        expect(
            part02(`
.#...
....#
.....
#....
...#.
        `),
        ).toEqual(1)

        expect(
            part02(`
..#..
.....
#...#
.....
..#..
        `),
        ).toEqual(1)

        expect(
            part02(`
....#..
.......
#......
.......
......#
.......
..#....
        `),
        ).toEqual(1)

        expect(
            part02(`
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
        `),
        ).toEqual(6)

        expect(
            part02(`
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
        `),
        ).toEqual(6)

        expect(
            part02(`
#.###
.##.#
##.##
.#.#.
.##.#
        `),
        ).toEqual(5)

        expect(
            part02(`
#######
#######
#######
#######
#######
#######
#######
        `),
        ).toEqual(196)
    })

    test("input", () => {
        expect(part02(input)).toEqual(2228)
    })
})
