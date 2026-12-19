# Computer Fundamentals

> Called "Essential Fundamentals" in the Deep Dive course and in my old `01_Fundamentals` notes.

How a computer works, number systems and their conversions, types of programming languages, compiler vs interpreter, and the operating system.

## How Computer Works

Computer works on binary number system. Because it's based on electronic, and in electronic, signals are low or high which means 0 or 1.

* **0** (Low / Off)
* **1** (High / On)

### System Block Diagram

<img src="images/block_diagram.png" alt="Block Diagram" width="500"/>

```mermaid
flowchart TD
    %% Styling
    classDef memory fill:#f9f,stroke:#333,stroke-width:2px;
    classDef storage fill:#ff9,stroke:#333,stroke-width:2px;
    
    subgraph CPU_Block [CPU]
        direction TB
        ALU[ALU]
        CU[CU]
    end

    subgraph Input_Flow [Input Process]
        IP[I/P Device] --> IB[I/P Buffer]
    end

    subgraph Output_Flow [Output Process]
        OB[O/P Buffer] --> OP[O/P Device]
    end

    MM[Main Memory]:::memory
    HDD[("HDD <br> (notepad.exe - Prog) <br> (My.txt - Data)")]:::storage

    %% Connections
    IB --> MM
    MM --> OB
    CPU_Block <--> MM
    HDD -->|Loads Data & Instructions| MM
```

### Basic Concepts

* Computer is a programmable computation device.
* A Program contains Data and set of Instructions.
* **Intermediate language between human language and machine language is called programming language.**

## Number Systems

* Binary = {0, 1}
* Octal = {0, 1, 2, 3, 4, 5, 6, 7}
* Decimal = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}
* HexaDecimal = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}

### Conversion / Comparison Table

| Decimal | Binary | Octal | Hexadecimal |
| :---: | :---: | :---: | :---: |
| **0** | 0 | 0 | 0 |
| **1** | 1 | 1 | 1 |
| **2** | 10 | 2 | 2 |
| **3** | 11 | 3 | 3 |
| **4** | 100 | 4 | 4 |
| **5** | 101 | 5 | 5 |
| **6** | 110 | 6 | 6 |
| **7** | 111 | 7 | 7 |
| **8** | 1000 | 10 | 8 |
| **9** | 1001 | 11 | 9 |
| **10** | 1010 | 12 | A |
| **11** | 1011 | 13 | B |
| **12** | 1100 | 14 | C |
| **13** | 1101 | 15 | D |
| **14** | 1110 | 16 | E |
| **15** | 1111 | 17 | F |
| **16** | 10000 | 20 | 10 |

!!! note
    How to write octal (`012`) and hexadecimal (`0xA`) literals in C++ code is covered in [Data Types and Variables](../040-Data-Types-and-Variables/README.md).

## Conversion of Number Systems

### 1. Decimal to Binary
**Method:** Divide by 2 and take the remainder from end (bottom) to start (top).

**Example:** $50_{10} \rightarrow (?)_{2}$

$$
\begin{array}{r|l}
2 & 50 \\
\hline
2 & 25 \rightarrow 0 \\
\hline
2 & 12 \rightarrow 1 \\
\hline
2 & 6 \rightarrow 0 \\
\hline
2 & 3 \rightarrow 0 \\
\hline
2 & 1 \rightarrow 1 \\
\hline
& 0 \rightarrow 1
\end{array}
$$

**Result:** $50_{10} = 110010_{2}$

### 2. Decimal to Octal
**Method:** Divide by 8 and take the remainder from end to start.

**Example:** $50_{10} \rightarrow (?)_{8}$

$$
\begin{array}{r|l}
8 & 50 \\
\hline
8 & 6 \rightarrow 2 \\
\hline
& 0 \rightarrow 6
\end{array}
$$

**Result:** $50_{10} = 62_{8}$

### 3. Decimal to Hexadecimal
**Method:** Divide by 16 and take the remainder from end to start.

**Example:** $50_{10} \rightarrow (?)_{16}$

$$
\begin{array}{r|l}
16 & 50 \\
\hline
16 & 3 \rightarrow 2 \\
\hline
& 0 \rightarrow 3
\end{array}
$$

**Result:** $50_{10} = 32_{16}$

### 4. Binary to Decimal
**Method:** Sum of (Digit $\times$ Base$^{\text{position}}$).

**Example:** $11110_{2} \rightarrow (?)_{10}$

$$
\begin{aligned}
& 1 \times 2^4 + 1 \times 2^3 + 1 \times 2^2 + 1 \times 2^1 + 0 \times 2^0 \\
= & 16 + 8 + 4 + 2 + 0 \\
= & 30
\end{aligned}
$$

**Result:** $11110_{2} = 30_{10}$

### 5. Octal to Decimal
**Example:** $34_{8} \rightarrow (?)_{10}$

$$
\begin{aligned}
& 3 \times 8^1 + 4 \times 8^0 \\
= & 24 + 4 \\
= & 28
\end{aligned}
$$

**Result:** $34_{8} = 28_{10}$

### 6. Hexadecimal to Decimal
**Example:** $1E_{16} \rightarrow (?)_{10}$

$$
\begin{aligned}
& 1 \times 16^1 + E(14) \times 16^0 \\
= & 16 + 14 \\
= & 30
\end{aligned}
$$

**Result:** $1E_{16} = 30_{10}$

### 7. Octal to Binary
**Method:** Convert each octal digit to a 3-bit binary number.

**Example:** $72_{8} \rightarrow (?)_{2}$

* $7 \rightarrow 111$
* $2 \rightarrow 010$

**Result:** $72_{8} = 111010_{2}$

### 8. Binary to Octal
**Method:** Group bits in 3s from right to left (LSB to MSB).

**Example:** $10110110_{2} \rightarrow (?)_{8}$

* $110 \rightarrow 6$
* $110 \rightarrow 6$
* $010 \rightarrow 2$ (added padding zero)

**Result:** $10110110_{2} = 266_{8}$

### 9. Hexadecimal to Binary
**Method:** Convert each hex digit to a 4-bit binary number.

**Example:** $3C4_{16} \rightarrow (?)_{2}$

* $3 \rightarrow 0011$
* $C \rightarrow 1100$
* $4 \rightarrow 0100$

**Result:** $3C4_{16} = 1111000100_{2}$ (Leading zeros can be omitted)

### 10. Binary to Hexadecimal
**Method:** Group bits in 4s from right to left.

**Example:** $10011001010_{2} \rightarrow (?)_{16}$

* $1010 \rightarrow A$
* $1100 \rightarrow C$
* $0100 \rightarrow 4$ (added padding zeros)

**Result:** $10011001010_{2} = 4CA_{16}$

### 11. Octal to Hexadecimal
**Note:** There is no direct method.
**Strategy:** Octal $\rightarrow$ Binary $\rightarrow$ Hexadecimal.

**Example:** $276_{8} \rightarrow (?)_{16}$

1.  **Octal to Binary:**
    * $2 \rightarrow 010$
    * $7 \rightarrow 111$
    * $6 \rightarrow 110$
    * *Binary:* $010111110_{2}$

2.  **Binary to Hexadecimal:**
    * Group by 4s: `0000` `1011` `1110`
    * $1110 \rightarrow E$
    * $1011 \rightarrow B$
    * $0 \rightarrow 0$

**Result:** $276_{8} = BE_{16}$

### 12. Hexadecimal to Octal
**Note:** No direct method.
**Strategy:** Hexadecimal $\rightarrow$ Binary $\rightarrow$ Octal.

**Example:** $276_{16} \rightarrow (?)_{8}$

1.  **Hexadecimal to Binary:**
    * $2 \rightarrow 0010$
    * $7 \rightarrow 0111$
    * $6 \rightarrow 0110$
    * *Binary:* $001001110110_{2}$

2.  **Binary to Octal:**
    * Group by 3s: `001` `001` `110` `110`
    * $110 \rightarrow 6$
    * $110 \rightarrow 6$
    * $001 \rightarrow 1$
    * $001 \rightarrow 1$

**Result:** $276_{16} = 1166_{8}$

## Low-level, High-level & Hybrid Languages

### Translation Flow

```mermaid
flowchart LR
    Prog[Programmer] --> HL["High-Level Language"]
    HL --> Assembly["Assembly Language"]
    Assembly --> Machine["Machine Language <br> 10110111000 <br> (Binary)"]
    Machine --> Comp[Computer]
```

### 1. Low-level Language

* **Machine Language:** Binary code directly understood by hardware.
* **Assembly:** Uses mnemonic codes (Low-Level).

### 2. High-level Languages

C, C++, Java, Python, C#, etc

* Compiler based languages : C++
* Interpreter based languages : Javascript
* **Hybrid languages:** e.g., Java, C\#

### 3. Hybrid Languages

Java, dot net languages - C#

* They have both compiler and interpreter.
* It's 2 step stages.
* Compiler just check for error, not generate machine code, it's just byte code. JVM (interpreter) will generate machine code and also execute.

> Interpreter for byte code not for source code.

## Compiler vs Interpreter

### Compiler

* Compiler converts source code to machine code (only if no error).
* Generates an **executable file** (`.exe`).
* For running program we don’t require compiler.
* Compiler programs are faster, run independently.

### Interpreter

* Chrome works as an interpreter for JavaScript.
* Chrome translate one line and execute it also.
* Line by line translation as well execution.
* Will not create exe file.
* Interpreter languages are easier compared to compiler based languages.

> Example : Preparing a Chinese dish from reading a Chinese recipe book.

## Operating System (OS)

**Definition:** A master program.

<img src="images/operating_system.png" alt="Operating System" width="700"/>

### OS Hierarchy

```mermaid
flowchart TD
    User((User))
    
    subgraph Computer_System ["Computer System"]
        App["Application <br> (Browser, Word, etc.)"]
        
        OS["Operating System <br> (System Calls / API)"]
        
        HW["Hardware <br> (CPU, RAM, HDD, I/O)"]
    end

    User --> App
    App -->|Requests Resources| OS
    OS -->|Controls| HW
```

### Common Operating Systems

1.  Windows
2.  Linux
3.  Mac OS X
4.  Android
5.  iOS

### OS Review Questions

**Q: Which assertion is mainly associated with the feature of Spooling?**

* Maintenance of a queue of jobs to be printed.

**Q: Where is the root directory of a disk placed?**

* At a fixed location on the system disk.

## Sources

- Deep Dive in C++ – my section notes: [Section 2: Essential Fundamentals](../000-Archived/Deep-Dive-in-CPP/02-Essential-Fundamentals/Section02-Essential-Fundamentals.pdf) · [Section 26: Miscellaneous #1 – Number Systems and conversions](../000-Archived/Deep-Dive-in-CPP/26-Miscellaneous-1/Section26-Miscellaneous-1.pdf)
