# Projects

Practice projects from the courses.

## Banking System (Deep Dive in C++, Section 25)

A menu-driven console banking system that saves every account to a file, so the data survives between runs.

**Features (menu options):**

1. Open an account (first name, last name, initial balance → auto-generated account number)
2. Balance enquiry
3. Deposit
4. Withdrawal (throws `InsufficientFunds` if the balance would drop below `MIN_BALANCE`, which is 500)
5. Close an account
6. Show all accounts
7. Quit

**Design:**

- `class Account`: account number, first/last name, balance, and a `static long NextAccountNumber` that generates the numbers. `Deposit()` and `Withdraw()` are members. Friend operators `<<`/`>>` write to and read from files (`ofstream`/`ifstream`), plus `<<` for `ostream` to print an account.
- `class Bank`: keeps a `map<long, Account>` keyed by account number.
    - The constructor loads all accounts from `Bank.data`.
    - `OpenAccount`, `BalanceEnquiry`, `Deposit`, `Withdraw`, `CloseAccount` and `ShowAllAccounts` work on that map.
    - The destructor writes every account back to `Bank.data` (`ios::trunc`).
- `main()`: a `do … while` loop around a `switch` menu.

**Concepts practised:**

| Concept | Topic note |
|---|---|
| Classes, objects, `this` | [Classes & Objects](../130_Classes_and_Objects/README.md) |
| Constructors and destructors | [Constructors & Destructors](../140_Constructors_and_Destructors/README.md) |
| Operator overloading with friend functions (`<<`, `>>`) | [Operator Overloading](../150_Operator_Overloading/README.md) |
| Static data members/functions, friends | [Friend, Static & Inner Classes](../180_Friend_Static_and_Inner_Classes/README.md) |
| Throwing a custom exception class | [Exception Handling](../190_Exception_Handling/README.md) |
| `#define` constant | [Constants, Preprocessor & Namespaces](../210_Constants_Preprocessor_Namespaces/README.md) |
| File streams, serialization | [I/O Streams & Files](../220_IO_Streams_and_Files/README.md) |
| `map`, iterators, `pair` | [STL](../230_STL/README.md) |

**Files:**

- Section notes: [Section25-Student-Project-Banking-System.pdf](../990_Sources/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Section25-Student-Project-Banking-System.pdf)
- The course's full solution code (`Banking+System.pdf`) is in the repo at `990_Sources/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Course_Files/`. It is course material, so it isn't published on the website.

> The original Deep Dive markdown for this section contained only the heading. The details above come from the course's project PDF.

## Sources

- Deep Dive in C++ (Udemy) – Section 25: Student Project - Banking System ([PDF notes](../990_Sources/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Section25-Student-Project-Banking-System.pdf))
