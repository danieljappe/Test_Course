
import { test, describe } from 'node:test';
import assert from 'node:assert';
import { order } from './printerCartridges.js';

describe("Printer Cartridges Order Tests", () => {

    describe("Positive Test Cases - Valid Orders", () => {
        const positiveTestCases = [
            // Equivalence Partition 1: 5-99 quantities (no discount)
            { quantity: 5, expected: 50, description: "minimum order quantity" },
            { quantity: 6, expected: 60, description: "just above minimum" },
            { quantity: 25, expected: 250, description: "middle of no-discount range" },
            { quantity: 50, expected: 500, description: "partition 1 representative" },
            { quantity: 99, expected: 990, description: "just below discount threshold" },
            
            // Equivalence Partition 2: 100+ quantities (20% discount)
            { quantity: 100, expected: 800, description: "exactly at discount threshold" },
            { quantity: 101, expected: 808, description: "just above discount threshold" },
            { quantity: 150, expected: 1200, description: "partition 2 representative" },
            { quantity: 200, expected: 1600, description: "higher quantity with discount" }
        ];

        positiveTestCases.forEach(({ quantity, expected, description }) => {
            test(`${quantity} quantities should equal ${expected} (${description})`, () => {
                assert.strictEqual(order(quantity), expected);
            });
        });
    });

    describe("Negative Test Cases - Invalid Orders", () => {
        const negativeTestCases = [
            { 
                quantity: -10, 
                expectedError: { name: 'Error', message: 'Minimum order quantity is 5' },
                description: "negative quantity" 
            },
            { 
                quantity: 0, 
                expectedError: { name: 'Error', message: 'Minimum order quantity is 5' },
                description: "zero quantity" 
            },
            { 
                quantity: 1, 
                expectedError: { name: 'Error', message: 'Minimum order quantity is 5' },
                description: "below minimum order" 
            },
            { 
                quantity: 4, 
                expectedError: { name: 'Error', message: 'Minimum order quantity is 5' },
                description: "just below minimum order" 
            }
        ];

        negativeTestCases.forEach(({ quantity, expectedError, description }) => {
            test(`${quantity} quantities should throw error (${description})`, () => {
                assert.throws(() => order(quantity), expectedError);
            });
        });
    });

    describe("Edge Cases and Additional Validation", () => {
        const edgeCases = [
            {
                name: "very large quantity",
                test: () => {
                    const result = order(10000);
                    assert.strictEqual(result, 80000); // 10000 * 10 * 0.8
                }
            },
            {
                name: "decimal quantity should be handled",
                test: () => {
                    // The function actually accepts decimals and processes them
                    // 5.5 cartridges should equal 55 (5.5 * 10)
                    assert.strictEqual(order(5.5), 55);
                }
            }
        ];

        edgeCases.forEach(({ name, test: testFn }) => {
            test(name, testFn);
        });
    });

    describe("Boundary Value Analysis - Comprehensive", () => {
        const boundaryTestCases = [
            // Lower boundary (around minimum order of 5)
            { quantity: 4, isValid: false, description: "below minimum boundary" },
            { quantity: 5, isValid: true, expected: 50, description: "at minimum boundary" },
            { quantity: 6, isValid: true, expected: 60, description: "above minimum boundary" },
            
            // Upper boundary (around discount threshold of 100)
            { quantity: 99, isValid: true, expected: 990, description: "below discount boundary" },
            { quantity: 100, isValid: true, expected: 800, description: "at discount boundary" },
            { quantity: 101, isValid: true, expected: 808, description: "above discount boundary" }
        ];

        boundaryTestCases.forEach(({ quantity, isValid, expected, description }) => {
            if (isValid) {
                test(`Boundary: ${quantity} quantities should equal ${expected} (${description})`, () => {
                    assert.strictEqual(order(quantity), expected);
                });
            } else {
                test(`Boundary: ${quantity} quantities should throw error (${description})`, () => {
                    assert.throws(() => order(quantity), {
                        name: 'Error',
                        message: 'Minimum order quantity is 5'
                    });
                });
            }
        });
    });
});