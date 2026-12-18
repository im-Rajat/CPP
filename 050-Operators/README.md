# Operators

- Operators are used to perform operations on variables and values.
- We use `+` operator to add together two values : `int x = 100 + 50;`

<img src="images/operators.png" alt="Operators" width="400">

## Operator Groups

C++ divides the operators into the following 5 groups:

- Arithmetic operators
- Assignment operators
- Comparison (Relational) operators
- Logical operators
- Bitwise operators

| Type | Symbol | Description |
| :--- | :---: | :--- |
| **Arithmetic** | `+`, `-`, `*`, `/`, `%` | Basic math and modulus (remainder) |
| **Relational** | `<`, `<=`, `>`, `>=`, `==`, `!=` | Comparison |
| **Logical** | `&&`, `||`, `!` | Logical AND, OR, NOT |
| **Bitwise** | `&`, `|`, `^`, `~`, `<<`, `>>` | Bit-level manipulation |
| **Inc/Dec** | `++`, `--` | Increase or decrease value by 1 |
| **Assignment** | `=` | Assigns value from right to left |

## Arithmetic Operators

- Used to perform common mathematical operations.
- `+, -, *, /, %, ++, --`
- Addition, Subtraction, Multiplication, Division, Modulus, Increment, Decrement

## Increment & Decrement Operators

- The increment operator (`++`) adds 1 to the current value of the variable.
- The decrement operator (`--`) subtracts 1 from the current value of the variable.
- It can be used in both postfix and prefix forms.

### 1. Pre-Increment / Pre-Decrement (Prefix: `++variable`)
* **Syntax:** `++x` or `--x`
* **Action:** Change the value **first**, then use it.

```cpp
int x = 5;
int y = ++x; 
// x becomes 6 first
// then y becomes 6
```

### 2. Post-Increment / Post-Decrement (Postfix: `variable++`)
* **Syntax:** `x++` or `x--`
* **Action:** Use the value **first**, then change it.

```cpp
int x = 5;
int y = x++;
// y is assigned 5 (original value)
// x becomes 6 AFTER the assignment
```

### Postfix & Prefix Example

```cpp
// postfix_prefix.cpp

int x = 2;
int resultX = x++;  // Postfix increment
cout << x << ", " << resultX << endl;    // Now, x is 3, and resultX is 2

int y = 5;
int resultY = ++y;  // Prefix increment
cout << y << ", " << resultY << endl;    // Now, y is 6, and resultY is 6
```

## Assignment Operators

- Used to assign values to variables.
- `=, +=, -=, *=, /=, %=, &=, |=, ^=, >>=, <<=`

### Compound Assignment
Shorthand for modifying a variable.

| Operator | Example | Equivalent To |
| :---: | :--- | :--- |
| `+=` | `sum += a` | `sum = sum + a` |
| `-=` | `sum -= b` | `sum = sum - b` |
| `*=` | `prod *= x` | `prod = prod * x` |
| `/=` | `quot /= y` | `quot = quot / y` |
| `%=` | `rem %= z` | `rem = rem % z` |
| `&=` | `bit &= 1` | `bit = bit & 1` |

## Comparison (Relational) Operators

- Used to compare variables (two values).
- The return value of a comparison is either 1 or 0, which means true (1) or false (0).
- These values are known as Boolean values.
- `==, !=, >, <, >=, <=`
- Equal to, Not equal, Greater than, Less than, Greater than or equal to, Less than or equal to

**Example Variables:**
* `a = 10`
* `b = 15`

| Operator | Symbol | Example Expression | Result (Boolean) | Result (Integer) |
| :--- | :---: | :--- | :---: | :---: |
| Less than | `<` | `a < b` | `true` | `1` |
| Less than or equal | `<=` | `a <= b` | `true` | `1` |
| Greater than | `>` | `a > b` | `false` | `0` |
| Greater than or equal | `>=` | `a >= b` | `false` | `0` |
| Equal to | `==` | `a == b` | `false` | `0` |
| Not equal to | `!=` | `a != b` | `true` | `1` |

## Logical Operators

- Used to perform logical operations on boolean values, and to combine conditional statements.
- The result of a logical operation is a boolean value, which can be either true or false.

| Operator Name | Symbol | Description | Example |
| :--- | :---: | :--- | :--- |
| **AND** | `&&` | Returns true if **both** statements are true. | `x < 5 &&  x < 10` |
| **OR** | `||` | Returns true if **one** of the statements is true. | `x < 5 || x < 4` |
| **NOT** | `!` | Reverses the result; returns false if the result is true. | `!(x < 5 && x < 10)` |

- These logical operators can be combined to create more complex logical expressions.
- Short circuit evaluation of `&&` and `||` is covered in [Conditional Statements](../060-Conditional-Statements/README.md).

## Bitwise Operators

- Used to perform operations at the bit level (0 and 1).
- These operators work on the individual bits of binary numbers.

**Truth Table:**

| A | B | A & B (AND) | A \| B (OR) | A ^ B (XOR) |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

**Operators:**
* `&` (AND)
* `|` (OR)
* `^` (XOR)
* `~` (NOT / One's Complement)
* `<<` (Left Shift)
* `>>` (Right Shift)

### AND (&)
- Performs a bitwise AND operation between each pair of corresponding bits of a and b.
- **Syntax : `x & y`. The result is 1 only if both bits are 1.**

### OR (|)
- Performs a bitwise OR operation between each pair of corresponding bits of a and b.
- **Syntax : `x | y` : The result is 1 if at least one of the bits is 1.**

### XOR (^)
- Performs a bitwise exclusive OR (XOR) operation between each pair of corresponding bits of a and b.
- **Syntax : `x ^ y`. The result is 1 if the bits are different.**

### NOT (~)
- Performs a bitwise NOT (one's complement) operation on each bit of a.
- **Syntax : `~a`. It flips each bit, changing 1s to 0s and vice versa.**

### Left Shift (<<)
- **Syntax : `x << n`. Shifts the bits of x to the left by n positions.**
- The vacant positions on the right are filled with zeros.

### Right Shift (>>)
- **Syntax : `x >> n`. Shifts the bits of x to the right by n positions.**
- The vacant positions on the left are filled based on the sign bit for signed integers (arithmetic shift), or with zeros for unsigned integers (logical shift).
- **Right Shift with Unsigned Integers (Logical Shift) :**
    - When you right-shift an unsigned integer, the behavior is called a logical shift.
    - In a logical shift, vacant positions are filled with zeros, regardless of the sign bit.
    - `unsigned int num = 8;  // Binary: ...0000000000001000`
    - `unsigned int result = num >> 1;  // Result: ...0000000000000100 (zeros filled)`
- **Right Shift with Signed Integers (Arithmetic Shift) :**
    - When you right-shift a signed integer, the behavior is called an arithmetic shift.
    - In an arithmetic shift, the sign bit (the leftmost bit) is used to fill the vacant positions created by the shift.
    - If the sign bit is 1 (indicating a negative number), it will be replicated to fill the empty positions.
    - `int num = -8;  // Binary: ...1111111111111000`
    - `int result = num >> 1;  // Result: ...1111111111111100 (sign bit replicated)`

### Bitwise Example

```cpp
// bitwise_operators.cpp

unsigned int a = 5;  // Binary: 0101
unsigned int b = 3;  // Binary: 0011

// Bitwise AND
cout << (a & b) << endl;  // Output: 1 (Binary: 0001)

// Bitwise OR
cout << (a | b) << endl;  // Output: 7 (Binary: 0111)

// Bitwise XOR
cout << (a ^ b) << endl;  // Output: 6 (Binary: 0110)

// Bitwise NOT
cout << (~a) << endl;  // Output: 4294967290 (Binary: 11111111111111111111111111111010)

// Left Shift
cout << (a << 1) << endl;  // Output: 10 (Binary: 1010)

// Right Shift (a is unsigned so it's Logical Shift)
cout << (a >> 1) << endl;  // Output: 2 (Binary: 0010)

// Right Shift (num is signed so it's Arithmetic Shift)
int num = -8;  // Binary: ...1111111111111000
cout << (num >> 1) << endl;  // Output: -4 (Binary: ...1111111111111100, sign bit replicated)
```

## Operator Precedence

- Operator precedence determines the order in which operators are evaluated (which operator is performed first) in an expression.
- When an expression contains multiple operators, the one with higher precedence is evaluated first.
- If two operators have the same precedence, their associativity (left-to-right or right-to-left) determines the order of evaluation.

<img src="images/operator_precedence_associativity.png" alt="Operator Precedence and Associativity" width="350">

**Expression:** $x = a + b * c - d / e$

**Evaluation Order:**
1.  `*` and `/` have higher precedence than `+` and `-`.
2.  $b * c$ happens first.
3.  $d / e$ happens second.
4.  Then addition/subtraction happens from Left to Right.

**Precedence Table (Simplified):**

| Priority | Operator | Associativity |
| :---: | :---: | :--- |
| **1 (High)** | `( )` | Left to Right |
| **2** | `*`, `/`, `%` | Left to Right |
| **3** | `+`, `-` | Left to Right |
| **4 (Low)** | `=` | Right to Left |

## Math Functions

The `<cmath>` library contains several useful math functions.

- `max(x,y)`: finds the highest value between `x` and `y`.
- `min(x,y)`: finds the lowest value between `x` and `y`.

```cpp
// Include the cmath library
#include <cmath>

cout << sqrt(64);    // Square root
cout << round(2.6);  // Rounds to the nearest integer
cout << log(2);      // Natural logarithm
```

## Code Files

- [bitwise_operators.cpp](code/bitwise_operators.cpp) – AND, OR, XOR, NOT, left shift and logical/arithmetic right shift on `unsigned int` and `int`, with output
- [postfix_prefix.cpp](code/postfix_prefix.cpp) – difference between postfix (`x++`) and prefix (`++y`) increment, with output

## Related Topics

- [Essential Fundamentals](../010-Essential-Fundamentals/README.md) – binary numbers used by the bitwise operators
- [Data Types and Variables](../040-Data-Types-and-Variables/README.md) – `signed` / `unsigned` types
- [Conditional Statements](../060-Conditional-Statements/README.md) – using relational/logical operators in `if`, short circuit evaluation
- [Operator Overloading](../150-Operator-Overloading/README.md) – defining operators for your own classes

## Sources

- Deep Dive in C++ (Udemy) – Section 5: C++ Basics ([PDF notes](../000-Archived/Deep-Dive-in-CPP/05-CPP-Basics/Section05-CPP-Basics.pdf); course files in the repo at `000-Archived/Deep-Dive-in-CPP/05-CPP-Basics/Course_Files/`, not published)
- Deep Dive in C++ (Udemy) – Section 6: Conditional Statements – Relational and Logical Operators ([PDF notes](../000-Archived/Deep-Dive-in-CPP/06-Conditional-Statements/Section06-Conditional-Statements.pdf))
- W3Schools C++ Tutorial (personal summary) – [https://www.w3schools.com/cpp/](https://www.w3schools.com/cpp/)
- PrepBytes – [https://www.prepbytes.com/blog/cpp-programming/cpp-operator-precedence/](https://www.prepbytes.com/blog/cpp-programming/cpp-operator-precedence/)
