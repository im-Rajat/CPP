# Projects

Practice projects from the courses.

## Banking System

Student project from the Deep Dive in C++ course (Section 25).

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
| Classes, objects, `this` | [Classes & Objects](../130-OOPS-Classes-and-Objects/README.md) |
| Constructors and destructors | [Constructors & Destructors](../140-Constructors-and-Destructors/README.md) |
| Operator overloading with friend functions (`<<`, `>>`) | [Operator Overloading](../150-Operator-Overloading/README.md) |
| Static data members/functions, friends | [Friend, Static Members & Nested Classes](../180-Friend-Static-Members-Nested-Classes/README.md) |
| Throwing a custom exception class | [Exception Handling](../190-Exception-Handling/README.md) |
| `#define` constant | [Preprocessor Directives](../210-Preprocessor-Directives/README.md) |
| File streams, serialization | [I/O Streams & Files](../220-IO-Streams-and-Files/README.md) |
| `map`, iterators, `pair` | [STL](../230-STL/README.md) |

**Files:**

- Section notes: [Section25-Student-Project-Banking-System.pdf](../000-Archived/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Section25-Student-Project-Banking-System.pdf)
- The course's full solution code (`Banking+System.pdf`) is in the repo at `000-Archived/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Course_Files/`. It is course material, so it isn't published on the website.

> The original Deep Dive markdown for this section contained only the heading. The details above come from the course's project PDF.

## Sources

- Deep Dive in C++ – my section notes: [Section 25: Student Project - Banking System](../000-Archived/Deep-Dive-in-CPP/25-Student-Project-Banking-System/Section25-Student-Project-Banking-System.pdf)
