# Eight million integers, least CPU wins

Entry for make.fun "Eight Million Integers, Least CPU Wins".

`main.ts` reads the integers from the one `.in` file in the input
directory and writes four lines to the matching `.out` file: the count,
the sum, the minimum and the maximum.

It reads the whole input as a buffer and parses it in one pass, byte by
byte, with no string splitting and no per-number allocation, so the work
stays linear in the input size and the memory stays flat.
