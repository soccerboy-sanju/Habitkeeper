# HabitKeeper - A Functional Habit Reminder System

A command-line application built with Haskell to help users track daily habits such as exercise, reading, drinking water, or meditation. The program allows users to add habits, view them, mark them as completed, and delete them. The data is persisted in a local text file `habits.txt` so that the information is saved between runs.

## Program Logic

The application follows functional programming principles using **pure functions**, **pattern matching**, and **list processing**:

1. **Data Types**: The application defines a custom algebraic data type `Status` (`Pending` or `Completed`) and a `Habit` record type that holds the habit's name and its status.
2. **File Handling**: It uses standard Haskell IO (`System.IO`, `System.Directory`) to read from and write to `habits.txt`. Strict evaluation (`seq`) is used when reading the file to ensure the entire contents are read into memory, preventing file-locking issues when attempting to save updates back to the same file.
3. **Core Operations**: 
    - `addHabit`: Prompts the user for a new habit name and appends a new `Pending` habit to the existing list.
    - `viewHabits`: Formats and displays the current list of habits, numbering them for easy reference and showing their completion status with an `[X]` for completed or `[ ]` for pending.
    - `completeHabit`: Updates a specific habit's status to `Completed` by splitting the list at the chosen index, modifying the target atom, and concatenating the updated list back together.
    - `deleteHabit`: Removes a habit from the list by splitting the list appropriately and concatenating the parts omitting the deleted element.
4. **Execution Loop**: The program uses a recursive action `mainMenu` to continually display the menu and read options from the user until they choose to exit.

## Prerequisites

- Ensure you have **GHC** (Glasgow Haskell Compiler) installed. It usually comes bundled with the **Haskell Platform** or **GHCup**. 

## How to Compile and Run

1. Open a terminal or command prompt.
2. Navigate to the folder containing `Main.hs`.
3. Compile the program using GHC by running:
   ```bash
   ghc -o HabitKeeper Main.hs
   ```
4. Run the compiled executable:
   - On Windows:
     ```bash
     .\HabitKeeper.exe
     ```
   - On macOS/Linux:
     ```bash
     ./HabitKeeper
     ```

Alternatively, you can run the program directly without compiling using `runhaskell`:
```bash
runhaskell Main.hs
```

## Sample Output

```text
Welcome to HabitKeeper!

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 1
Enter new habit: Drink water
Habit added successfully!

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 1
Enter new habit: Read 10 pages
Habit added successfully!

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 2

--- Your Habits ---
1. [ ] Drink water
2. [ ] Read 10 pages
-------------------

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 3

--- Your Habits ---
1. [ ] Drink water
2. [ ] Read 10 pages
-------------------
Enter the number of the habit to mark as completed: 1
Habit marked as completed!

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 2

--- Your Habits ---
1. [X] Drink water
2. [ ] Read 10 pages
-------------------

=== HabitKeeper ===
1. Add a new habit
2. View all habits
3. Mark a habit as completed
4. Delete a habit
5. Exit program
Choose an option: 5
Goodbye! Keep up the good habits.
```

## Project Structure

```
HabitKeeper/
├── Main.hs      # The main Haskell source code containing logic and menu operations
├── README.md    # Instructions and program logic details
└── habits.txt   # Auto-generated text file to store habit states persistently
```
