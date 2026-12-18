# Program Development

Programming paradigms, flow charts, the steps from writing code to running it, and how main memory is organised for a running program.

## Programming Paradigm

- There are many types of Programming Paradigm, like Imperative, procedural, functional, declarative, object oriented, etc.

<img src="images/programming_paradigm.png" alt="Programming Paradigm" width="700">

*Evolution of coding styles:*

| Paradigm | Structure | Characteristics |
| :--- | :--- | :--- |
| **Monolithic** | Single block | • Data and instructions are mixed.<br>• Hard to manage for large programs. |
| **Procedural / Modular** | Divided into **Functions** | • Example: **C** Language.<br>• Action-oriented.<br>• `main()` calls `function1()`, `function2()`, etc. |
| **Object-Oriented** | Divided into **Classes** | • Example: **C++**, **Java**.<br>• **Encapsulation**: Data and functions are bundled together.<br>• `main()` creates Objects and calls functions on them. |

## Flow Chart

- A flowchart is a type of diagram that represents a workflow or process.
- A flowchart can also be defined as a diagrammatic representation of an algorithm (a graphical representation of logic).
- It's a step-by-step approach to solving a task.

### Standard Symbols
* **Oval:** Start / Stop
* **Parallelogram:** Input / Output (Read / Print)
* **Rectangle:** Process (Calculations)
* **Diamond:** Condition (Decision `Yes/No`)

### Example

<img src="images/flow_chart.png" alt="Flow Chart" width="400">

### 1. Sequential Logic (Sum of 2 Numbers)
```mermaid
flowchart TD
    Start([Start]) --> Input[/"Print 'Enter 2 nos' <br> Read a, b"/]
    Input --> Process["c = a + b"]
    Process --> Output[/"Print 'sum is', c"/]
    Output --> Stop([Stop])
```

### 2. Conditional Logic (Check if a > b)

```mermaid
flowchart TD
    Start([Start]) --> Input[/"Read a, b"/]
    Input --> Condition{"If a > b?"}
    Condition -- True --> PrintA[/"Print a"/]
    Condition -- False --> PrintB[/"Print b"/]
    PrintA --> Stop([Stop])
    PrintB --> Stop
```

### 3. Iterative Logic (Loop Example)

```mermaid
flowchart TD
    Start([Start]) --> Init["i = 1"]
    Init --> Print[/"Print i"/]
    Print --> Inc["i = i + 1"]
    Inc --> Check{"If i <= 10?"}
    Check -- True --> Print
    Check -- False --> Stop([Stop])
```

## Steps for Program Development and Execution

1.  **Coding / Editing:** Writing the code.
2.  **Compiling:** Converting source code (to machine code).
3.  **Linking:** Linking Libraries (Header Files).
4.  **Loading:** Bringing program from **Hard Disk** to **Main Memory**.
5.  **Execution:** Running the program.

## Main Memory Architecture

When a program runs, the **Main Memory (RAM)** is logically divided into sections. The course describes 3 sections (Stack, Heap, Code Section); a more complete picture also includes the Data Section, giving 4 sections:

### Stack
- Used to store local variables and function call information (all variables and data with static allocation, e.g. `a, b, c`).
- Each function call creates a new stack frame, and local variables are allocated within that frame.
- Memory allocated on the stack is automatically reclaimed when a function exits.

### Heap
- Used for **dynamic memory allocation**.
- Memory allocated on the heap persists until explicitly deallocated by the programmer.

### Code Section (Text Section)
- Machine code copied into code section.
- Holds the executable code of a program.

### Data Section
- Contains global and static variables used by the program.
- **Initialized Data Section :**
    - Holds initialized global and static variables.
    - The values of these variables are set at compile time.
- **Uninitialized Data Section (BSS - Block Started by Symbol) :**
    - Holds uninitialized global and static variables.
    - The values of these variables are initialized to zero during program startup.

```cpp
int initializedVariable = 42;   // Goes to the Initialized Data Section
int uninitializedVariable;      // Goes to the BSS Section
```

<img src="images/main_memory.png" alt="Main Memory" width="400">

### Visualizing Memory Loading

*How code moves from HDD to RAM:*

```mermaid
flowchart TD
    %% Definitions
    subgraph HDD ["Hard Disk Drive (HDD)"]
        Source["Source Code <br> (First.cpp)"]
        Exe["Executable <br> (First.exe)"]
    end

    subgraph RAM ["Main Memory (RAM)"]
        direction BT
        CodeSec["Code Section <br> (Machine Code copied here)"]
        Heap["Heap <br> (Dynamic Memory)"]
        Stack["Stack <br> (Variables: a, b, c)"]
    end

    %% Styles
    classDef storage fill:#f9f9f9,stroke:#333;
    classDef memory fill:#e3f2fd,stroke:#333;

    HDD:::storage
    RAM:::memory

    %% Flow
    Source -->|Compiler| Exe
    Exe -->|Loader copies to| CodeSec
    
    %% Formatting helper to stack RAM sections visually
    CodeSec ~~~ Heap ~~~ Stack
```

## Related Topics

- [Computer Fundamentals](../010-Computer-Fundamentals/README.md) – how a computer works, compiler vs interpreter
- [C++ Basics](../030-CPP-Basics/README.md) – the `First.cpp` program and the online IDE
- [Pointers and References](../090-Pointers-and-References/README.md) – using heap memory with `new` / `delete`
- [Functions](../110-Functions/README.md) – function calls and stack frames

## Sources

- Deep Dive in C++ (Udemy) – Section 3: Program Development ([PDF notes](../000-Archived/Deep-Dive-in-CPP/03-Program-Development/Section03-Program-Development.pdf))
