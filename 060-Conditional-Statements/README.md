# Conditional Statements

- C++ has the following conditional statements:
    - `if, else, else if, switch`
- We use **Relational operators** for conditions :
    - `<, <=, >, >=, ==, !=`
- We can have multiple conditions using **Logical operators** :
    - `&&, ||` AND, OR

> The full tables of relational and logical operators are in [Operators](../050-Operators/README.md).

## if Statement

- The `if` statement is used to execute a block of code only if the specified condition is true.
    ```cpp
    if (condition) {
        // Code to be executed if the condition is true
    }
    ```

## if-else Statement

- The `if-else` statement allows you to specify two blocks of code.
- One to be executed if the condition is true and another to be executed if the condition is false.
    ```cpp
    if (condition) {
        // Code to be executed if the condition is true
    } else {
        // Code to be executed if the condition is false
    }
    ```

**Example:**

```cpp
// Check if age is NOT between 12 and 50
if(age < 12 || age > 50)
{
    cout << "Eligible";
}
else
{
    cout << "Not Eligible";
}
```

## if-else if-else Statement

- The `if-else if-else` statement allows you to check multiple conditions.
- And execute the corresponding block of code for the first true condition.
    ```cpp
    if (condition1 && condition2) {
        // Code to be executed if both condition1 and condition2 are true
    } else if (condition1 || condition2) {
        // Code to be executed if either condition1 or condition2 is true
    } else {
        // Code to be executed if none of the conditions is true
    }
    ```

Example: Finding the maximum of three numbers (a, b, c).

```cpp
if(a > b && a > c)
    cout << a << endl;
else if(b > c)
    cout << b << endl;
else
    cout << c << endl;
```

**Example: time of day**

```cpp
int time = 22;
if (time < 10) {
  cout << "Good morning.";
} else if (time < 20) {
  cout << "Good day.";
} else {
  cout << "Good evening.";
}
// Outputs "Good evening."
```

### Simple Example of Conditional Statement

```cpp
// conditional_statements.cpp

int num;
cout << "Enter a Number : ";
cin >> num;

if (num > 0) {
    cout << "Number is positive." << endl;
} else if (num < 0) {
    cout << "Number is negative." << endl;
} else {
    cout << "Number is zero." << endl;
}
```

## Short Hand If...Else (Ternary Operator)

- Used to replace multiple lines of code with a single line.
- It is often used to replace simple if else statements.
- Syntax : `variable = (condition) ? expressionTrue : expressionFalse;`
    ```cpp
    int marks = 45;
    string result = (marks >= 33) ? "passed" : "failed";
    ```
    ```cpp
    // variable = (condition) ? expressionTrue : expressionFalse;
    int time = 20;
    string result = (time < 18) ? "Good day." : "Good evening.";
    cout << result;
    ```

## Short-Circuit Evaluation

- Behavior of logical operators (like `&&` and `||`) where the evaluation of the second operand is skipped if the result can be determined by the value of the first operand alone.
- This can be especially useful in conditional statements.

### Logical AND (`&&`)

- If the left operand of `&&` is **false**, the right operand is not evaluated because the overall result will be false regardless of the value of the right operand.
- **Visual:** `if ( False && X )` $\rightarrow$ Result is False (X is not checked).
    ```cpp
    if (num > 0 && num < 10) {
        // In the first if statement, if num is not greater than 0, the right operand (num < 10) will not be evaluated due to short-circuiting.
    }
    ```
- **Example:** `if ( a > b && a > c )`
    - If `a=3, b=5`: `a > b` is **False**.
    - The compiler **stops** here. `a > c` is never executed.

### Logical OR (`||`)

- If the left operand of `||` is **true**, the right operand is not evaluated because the overall result will be true regardless of the value of the right operand.
- **Visual:** `if ( True || X )` $\rightarrow$ Result is True (X is not checked).
    ```cpp
    if (num > 0 || num < 10) {
        // In the second if statement, if num is greater than 0, the right operand (num < 10) will not be evaluated due to short-circuiting.
    }
    ```
- **Example:** `if ( a > b || a > c )`
    - If `a=5, b=2`: `a > b` is **True**.
    - The compiler **stops** here. `a > c` is never executed.

## Dynamic Declaration

- If a variable is declared in a block, its memory will be deleted after the program come out from the block.
- Its memory limited to that block only.

**1. Scope within a block:**

```cpp
if (condition)
{
    int m; // 'm' exists only inside these curly braces
}
// 'm' cannot be accessed here; memory is released.
```

**2. Declaration within condition (C++17 feature):**

```cpp
// Initialize 'c', then check the condition
if(int c = a + b; c > 10)
{
    // 'c' is valid here
    // execution
}
```

## Switch Statements

- Switch statement is another way to handle multiple cases or conditions.
- A control statement that allows a variable to be tested for equality against a list of values (cases).
- Useful when we have a variable that can take on different values, and we want to perform different actions based on the value of that variable.
    ```cpp
    switch (expression) {
        case value1:
            // Code to be executed if expression is equal to value1
            break;
        case value2:
            // Code to be executed if expression is equal to value2
            break;
        // ... more cases ...
        default:
            // Code to be executed if none of the cases match
    }
    ```
- The `break` statement is used to exit the switch statement after a case is matched.
- **The `default` keyword:** if no match is found, the code under the `default` label (if present) is executed. It is usually written last, where it does not need a `break`. It can appear anywhere in the `switch`, but if it is not last and has no `break`, execution falls through into the next case.
- **Fall-thru** means executing next case also. (Happens when there is no `break` after case).
- Only **integral type data** is allowed in case statement. `char` and `int` are integral type data.
- **Integral Types Only:** The `switch` expression must result in an integral type data.
    - Allowed: `int`, `char`, `long`, `enum`.
    - **Not** allowed: `float`, `string`.

### Switch Examples

```cpp
int x = 2;
switch(x)
{
    case 1:
        cout << "One";
        break;
    case 2:
        cout << "Two";
        break;
    case 3:
        cout << "Three";
        break;
    default:
        cout << "Invalid number";
}
```

```cpp
int day = 4;
switch (day) {
  case 1:
    cout << "Monday";
    break;
  case 2:
    cout << "Tuesday";
    break;
  case 3:
    cout << "Wednesday";
    break;
  case 4:
    cout << "Thursday";
    break;
  case 5:
    cout << "Friday";
    break;
  case 6:
    cout << "Saturday";
    break;
  case 7:
    cout << "Sunday";
    break;
}
// Outputs "Thursday" (day 4)
```

```cpp
// switch_statement.cpp

char grade;

cout << "Enter your grade (A, B, C, D, or F): ";
cin >> grade;

switch (grade) {
    case 'A':
        cout << "Excellent!\n";
        break;
    case 'B':
        cout << "Good job!\n";
        break;
    case 'C':
        cout << "Satisfactory.\n";
        break;
    case 'D':
        cout << "Needs improvement.\n";
        break;
    case 'F':
        cout << "Fail.\n";
        break;
    default:
        cout << "Invalid grade entered.\n";
}
```

## Code Files

- [conditional_statements.cpp](conditional_statements.cpp) – reads a number and prints whether it is positive, negative or zero using `if` / `else if` / `else`.
- [switch_statement.cpp](switch_statement.cpp) – reads a grade (`A`–`F`) and prints a message using a `switch` with `break` and `default`.

## Sources

- Deep Dive in C++ – my section notes: [Section 6: Conditional Statements](../000-Archived/Deep-Dive-in-CPP/06-Conditional-Statements/Section06-Conditional-Statements.pdf)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)
