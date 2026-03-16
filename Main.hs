import System.IO
import System.Directory
import Data.List

-- | Define our Status type (Pending or Completed)
data Status = Pending | Completed deriving (Show, Eq)

-- | Define our Habit data type
data Habit = Habit { name :: String, status :: Status } deriving (Show)

-- | File to store habits
dataFile :: String
dataFile = "habits.txt"

-- | Parses a single line from the text file into a Habit type
-- Format: <Habit Name>|<Pending/Completed>
parseHabit :: String -> Habit
parseHabit line = 
    case break (== '|') line of
        (n, '|':s) -> Habit n (if s == "Completed" then Completed else Pending)
        (n, _)     -> Habit n Pending -- fallback

-- | Converts a Habit type back to a string for saving into the text file
showHabit :: Habit -> String
showHabit (Habit n s) = n ++ "|" ++ show s

-- | Reads the file strictly to avoid locking issues when writing back
strictReadFile :: FilePath -> IO String
strictReadFile path = do
    withFile path ReadMode $ \handle -> do
        contents <- hGetContents handle
        -- Evaluate the string's length to force the entire file to be read
        length contents `seq` return contents

-- | Reads habits from the data file
readHabits :: IO [Habit]
readHabits = do
    exists <- doesFileExist dataFile
    if exists
        then do
            contents <- strictReadFile dataFile
            return (map parseHabit (lines contents))
        else return []

-- | Writes a list of habits to the data file
writeHabits :: [Habit] -> IO ()
writeHabits habits = do
    let contents = unlines (map showHabit habits)
    writeFile dataFile contents

-- | Adds a new habit
addHabit :: IO ()
addHabit = do
    putStr "Enter new habit: "
    hFlush stdout
    habitName <- getLine
    if null habitName
        then putStrLn "Habit name cannot be empty!"
        else do
            habits <- readHabits
            let newHabit = Habit habitName Pending
            writeHabits (habits ++ [newHabit])
            putStrLn "Habit added successfully!"

-- | Displays all habits
viewHabits :: IO ()
viewHabits = do
    habits <- readHabits
    if null habits
        then putStrLn "No habits found. Start adding some!"
        else do
            putStrLn "\n--- Your Habits ---"
            let displayHabit i (Habit n s) = 
                  let checkMark = if s == Completed then "X" else " "
                  in show i ++ ". [" ++ checkMark ++ "] " ++ n
            mapM_ putStrLn (zipWith displayHabit [(1::Int)..] habits)
            putStrLn "-------------------"

-- | Marks a habit as completed
completeHabit :: IO ()
completeHabit = do
    habits <- readHabits
    if null habits
        then putStrLn "No habits to complete."
        else do
            viewHabits
            putStr "Enter the number of the habit to mark as completed: "
            hFlush stdout
            numStr <- getLine
            case reads numStr :: [(Int, String)] of
                [(num, "")] ->
                    if num > 0 && num <= length habits
                        then do
                            let (before, target:after) = splitAt (num - 1) habits
                            let updatedHabit = target { status = Completed }
                            writeHabits (before ++ [updatedHabit] ++ after)
                            putStrLn "Habit marked as completed!"
                        else putStrLn "Habit number out of range."
                _ -> putStrLn "Please enter a valid number."

-- | Deletes a habit
deleteHabit :: IO ()
deleteHabit = do
    habits <- readHabits
    if null habits
        then putStrLn "No habits to delete."
        else do
            viewHabits
            putStr "Enter the number of the habit to delete: "
            hFlush stdout
            numStr <- getLine
            case reads numStr :: [(Int, String)] of
                [(num, "")] ->
                    if num > 0 && num <= length habits
                        then do
                            let (before, _:after) = splitAt (num - 1) habits
                            writeHabits (before ++ after)
                            putStrLn "Habit deleted successfully!"
                        else putStrLn "Habit number out of range."
                _ -> putStrLn "Please enter a valid number."

-- | Displays the main menu and handles user input
mainMenu :: IO ()
mainMenu = do
    putStrLn "\n=== HabitKeeper ==="
    putStrLn "1. Add a new habit"
    putStrLn "2. View all habits"
    putStrLn "3. Mark a habit as completed"
    putStrLn "4. Delete a habit"
    putStrLn "5. Exit program"
    putStr "Choose an option: "
    hFlush stdout
    choice <- getLine
    case choice of
        "1" -> addHabit >> mainMenu
        "2" -> viewHabits >> mainMenu
        "3" -> completeHabit >> mainMenu
        "4" -> deleteHabit >> mainMenu
        "5" -> putStrLn "Goodbye! Keep up the good habits."
        _   -> putStrLn "Invalid choice, please try again." >> mainMenu

-- | Program entry point
main :: IO ()
main = do
    putStrLn "Welcome to HabitKeeper!"
    mainMenu
