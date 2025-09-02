Suppose you have a bank account that offers variable interest rates:

0.5 per cent for the first 10000 kr credit
1 per cent for the next 10000 kr
1.5 per cent for the rest
If you wanted to check that the bank was handling your account correctly:

What input partitions might you use?
What test case values could be inferred from said partitions?


Valid Partitions:
1. 1 => 10.000kr
2. 10.000kr => 20.000kr
3. 20.000kr => Infinite

Invalid partitions:
< 0kr

Test cases:
Partition 1:
    Test:
    5000kr

    Expected:
    5000 * 0.5% = 25kr

    Test (Boundary):
    Test:
    10.000kr

    Expected: 10.000kr * 0.5% = 50kr

Partition 2:
    Test:
    15.000kr

    Expected:
    (10.000kr * 0.5%) + (5000kr * 1%) = 50 + 50 = 100kr

    Test (Boundary):
    Test:
    20.000kr

    Expected:
    (10.000kr * 0.5%) + (10.000kr * 1%) = 50 + 100 = 150kr

Partition 3:
    Test:
    25.000kr

    Expected:
    (25.000kr * 0.5%) + (10.000kr * 1%) + (5000 * 1.5%) = 50 + 100 + 75 = 225kr
