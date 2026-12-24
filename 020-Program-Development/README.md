# Program Development

Programming paradigms, flow charts, the steps from writing code to running it, and how main memory is organised for a running program.

## Programming Paradigm

- There are many type of Programming Paradigm, like Imperative, procedural, functional, declarative, object oriented, etc.

<img src="images/programming_paradigm.png" alt="Programming Paradigm" width="700">

*Evolution of coding styles:*

| Paradigm | Structure | Characteristics |
| :--- | :--- | :--- |
| **Monolithic** | Single block | • Data and instructions are mixed.<br>• Hard to manage for large programs. |
| **Procedural / Modular** | Divided into **Functions** | • Example: **C** Language.<br>• Action-oriented.<br>• `main()` calls `function1()`, `function2()`, etc. |
| **Object-Oriented** | Divided into **Classes** | • Example: **C++**, **Java**.<br>• **Encapsulation**: Data and functions are bundled together.<br>• `main()` creates Objects and calls functions on them. |

## Flow Chart

- A flowchart is a type of diagram that represents a workflow or process.
- A flowchart can also be defined as a diagrammatic representation of an algorithm.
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
2.  **Preprocessing:** Handling `#` directives, e.g. `#include` copies the contents of header files into the source.
3.  **Compiling:** Converting source code (to machine code, an object file).
4.  **Linking:** Joining the object files with the library code (e.g. the standard library) into one executable.
5.  **Loading:** Bringing program from **Hard Disk** to **Main Memory**.
6.  **Execution:** Running the program.

## Main Memory Architecture

When a program runs, the **Main Memory (RAM)** is logically divided into sections. It has 4 sections: Stack, Heap, Code (Text) Section and Data Section.

### Stack
- Used to store local variables and function call information (automatic local variables whose size is known at compile time, e.g. `a, b, c`). Static and global variables are not on the stack; they live in the Data Section.
- Each function call creates a new stack frame, and local variables are allocated within that frame.
- Memory allocated on the stack is automatically reclaimed when a function exits.

### Heap
- Used for dynamic memory allocation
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
- **Read-only Data Section (`.rodata`) :**
    - Holds string literals (like `"A"`) and usually `const` global variables.
    - These values can't be changed. Changing them is undefined behavior (usually a crash).
    - It sits next to the Code Section; both are read-only.

```cpp
int totalStudents = 50;         // global with a value      -> Initialized Data Section
int attendanceCount;            // global without a value   -> BSS Section (starts as 0)
const int maxMarks = 100;       // const global             -> Read-only Data Section

int main() {                    // the machine code of main -> Code Section
    int marks = 90;             // local variable           -> Stack
    static int callCount = 0;   // static variable          -> Initialized Data Section
    int *ratings = new int(5);  // pointer ratings -> Stack, the int it points to -> Heap
    const char *grade = "A";    // pointer grade -> Stack, the text "A" -> Read-only Data Section
    delete ratings;             // free the Heap memory
}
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

## Sources

- Deep Dive in C++ – my section notes: [Section 3: Program Development](../000-Archived/Deep-Dive-in-CPP/03-Program-Development/Section03-Program-Development.pdf)
