# Loops

- If we need to output something 10 times, we need to write that same thing again & again 10 times. Here Loops make things easier for us.

    ```cpp
    // without loop

    cout << "Hello" <<endl;
    cout << "Hello" <<endl;
    cout << "Hello" <<endl;
    ......................
    ......................

    // with loop

    for (int i = 0; i < 10; i++) {
        cout << "Hello" << endl;
    }
    ```

- Loops can execute a block of code as long as a specified condition is met.
- Loops are handy because they save time, reduce errors, and they make code more readable.

## Types of Loops

- While
- Do while
- For
- For each (range-based for)

There are mainly two categories of loops:

### Entry Controlled Loops

- The test condition is tested **before** entering the loop body.
- **for loop & while loop**

### Exit Controlled Loops

- Test condition is tested or evaluated at the end of the loop body.
- Therefore, the loop body will execute **at least once**, irrespective of whether the test condition is true or false.
- **do-while loop**

## Loop Flowcharts

### 1. While Loop

*Entry Controlled Loop: Checks condition **before** execution.*

```mermaid
graph TD
    Start((Start)) --> Cond{Condition}
    Cond -- True --> Proc[Process]
    Proc --> Cond
    Cond -- False --> End((End))
```

### 2. Do-While Loop

*Exit Controlled Loop: Executes body **at least once** before checking condition.*

```mermaid
graph TD
    Start((Start)) --> Proc[Process]
    Proc --> Cond{Condition}
    Cond -- True --> Proc
    Cond -- False --> End((End))
```

- While & Do-While Loop Flow Chart:
<img src="images/while_do_while_flowchart.jpg" alt="While and Do-While Loop Flow Chart" width="400">

## for loop

- The `for` loop is generally used when the number of iterations is known in advance.

    ```cpp
    for (initialization; condition; update) {
        // code to be executed
    }

    for (int i = 0; i < 5; ++i) {
        // code to be executed 5 times
    }

    for (auto element : arr) {
        // code
    }
    ```

- For Loop Flow Chart:
<img src="images/for_loop_flowchart.jpg" alt="For Loop Flow Chart" width="400">

- **Counter-Controlled:** the `for` loop is considered a counter-controlled loop.
    - Usually, a `for` loop is written with a counter `i`.
    - Example: `for(int i = 0; i < n; i++)` where `i` is the counter.
- **Infinite Loop:** a `for` loop can be written with empty parameters to create an infinite loop: `for(;;)`

**Examples:**

```cpp
for(int i = 0; i < 10; i++)
{
    cout << i << " Hello\n";
}
```

```cpp
for (int i = 0; i < 5; i++) {
  cout << i << "\n";
}

// Loop with a step of 2
for (int i = 0; i <= 10; i = i + 2) {
  cout << i << "\n";
}
```

## while loop

- The `while` loop is generally used when the number of iterations is not known in advance, and it continues to execute as long as a specified condition is true.

    ```cpp
    initialization expression;
    while (test_expression) {
        // statements
        update_expression;
    }

    int i = 0;
    while (i < 5) {
        // code to be executed as long as i is less than 5
        ++i;
    }
    ```

**Examples:**

```cpp
int i = 0;
while (i < 10)
{
    cout << "Hello\n";
    i++;
}
```

```cpp
int i = 0;
while (i < 5) {
  cout << i << "\n";
  i++;
}
```

## do-while loop

- The do-while loop is similar to the while loop, but in the do-while loop the condition is tested at the end of the loop body.
- It always executes the code block at least once (before checking if the condition is true), even if the condition is initially false. Then it repeats the loop as long as the condition is true.

    ```cpp
    initialization expression;
    do
    {
        // statements
        update_expression;
    } while (test_expression);

    int i = 0;
    do {
        // code to be executed at least once
        ++i;
    } while (i < 5);
    ```

**Examples:**

```cpp
int i = 0;
do
{
    cout << "Hello\n";
    i++;
} while(i < 10);
```

```cpp
int i = 0;
do {
  cout << i << "\n";
  i++;
}
while (i < 5);
```

## Range-based for loop / for-each loop

- Range-based for loop has been added since C++ 11.
- A convenient and concise way to iterate over elements in a range, such as an array, container, or any sequence of elements.

    ```cpp
    for ( range_declaration : range_expression ) {
        //  loop_statement
    }

    int arr[] = {1, 2, 3, 4, 5};
    for (int value : arr) {
        cout << value << " ";
    }

    vector<int> vec = {1, 2, 3, 4, 5};
    for (int value : vec) {
        cout << value << " ";
    }
    ```

## Nested Loops

Used to iterate over dimensions or create patterns.

```cpp
for(int i = 1; i <= 5; i++)
{
    for(int j = 1; j <= 5; j++)
    {
         cout << "(" << i << ", " << j << ") ";
    }
    cout << endl;
}
```

**Output:**

```text
(1, 1) (1, 2) (1, 3) (1, 4) (1, 5)
(2, 1) (2, 2) (2, 3) (2, 4) (2, 5)
(3, 1) (3, 2) (3, 3) (3, 4) (3, 5)
(4, 1) (4, 2) (4, 3) (4, 4) (4, 5)
(5, 1) (5, 2) (5, 3) (5, 4) (5, 5)
```

## Break statement in loops

- The `break` statement can also be used to jump out of a loop.

    ```cpp
    // This program jumps out of the loop when i is equal to 4:

    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            break;
        }
        cout << i << endl;
    }
    // Outputs 0, 1, 2, 3
    ```
- `break` statement can apply in other loops as well.

## Continue statement in loops

- The `continue` statement breaks one iteration (in the loop) if a specified condition occurs, and continues with the next iteration in the loop.

    ```cpp
    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            continue;
        }
        cout << i << endl;
    }
    // Outputs 0, 1, 2, 3, 5, 6, 7, 8, 9
    ```

- `continue` statement can apply in other loops as well.

## Sources

- Deep Dive in C++ – my section notes: [Section 7: Loops](../000-Archived/Deep-Dive-in-CPP/07-Loops/Section07-Loops.pdf)
- [W3Schools C++ Tutorial](https://www.w3schools.com/cpp/)
