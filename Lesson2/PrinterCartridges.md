A wholesaler sells printer cartridges. The minimum order quantity is 5. There is a 20% discount for orders of 100 or more printer cartridges. You have been asked to prepare test cases using various values for the number of printer cartridges ordered.

Use black-box analysis to identify a comprehensive series of test cases:

1. Identify the corresponding equivalence partitions and propose test cases based on them
2. Use 3-value boundary value analysis to identify further test cases
3. Write down the full resulting list of test cases
4. Implement the discount calculation function in code and write the corresponding unit tests in the language and unit test framework of your choice

# Valid Partitions:
1. 5 > 100
2. 100 > infinite

## Partition Tests:
    50 - Order accepted, no discount
    200 - Order accepted, 20% discount

## Invalid partition:
    0 - Order rejected, invalid quantity
    -1 - Order rejected, invalid quantity
    3 - Order rejected, below minimum quantity


# 3-value boundary values:
4-5-6 lower boundary values
99-100-102 upper boundary values

# Full list of test cases


