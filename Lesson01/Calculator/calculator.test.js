import { test, describe } from 'node:test';
import assert from 'node:assert';
import { sum, subtract, multiply, divide } from './calculator.js';

describe("Calculator Functions", () => {
    describe("Addition tests", () => {
        test("adds 1 + 2 to equal 3", () => {
            assert.strictEqual(sum(1,2), 3)
        })
    })

    describe("Substraction tests", () => {
        test("subtract 2 from 3 to equal 1", () => {
            assert.strictEqual(subtract(3,2), 1)
        })
    })

    describe("Multiply tests", () => {
        test("multiply 5 with 5 to equal 25", () => {
            assert.strictEqual(multiply(5,5), 25)
        })
    })

    describe("Division tests", () => {
        test("10 divided with 2 to equal 5", () => {
            assert.strictEqual(divide(10,2), 5)
        })
    })


})