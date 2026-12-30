window.CURRICULUM = [
  {
    "id": "fundamentals",
    "name": "Fundamentals",
    "subtitle": "Build your foundation",
    "description": "Start from scratch and write your first real Python programs.",
    "color": "teal",
    "modules": [
      {
        "id": "intro",
        "title": "Your first Python program",
        "summary": "Python is a general-purpose programming language. A program is a sequence of instructions. The print() function displays values in the output console.",
        "points": [
          "Text enclosed in quotation marks is a string.",
          "Each print() normally starts a new line after its output.",
          "Comments start with # and are ignored by the interpreter."
        ],
        "example": "print(\"Hello, world!\")\n# This is a comment\nprint(2 + 3)",
        "questions": [
          {
            "question": "Which function displays text?",
            "options": [
              "show()",
              "print()",
              "write()",
              "display()"
            ],
            "answer": 1,
            "why": "print() writes values to standard output."
          },
          {
            "question": "What does # introduce in Python?",
            "options": [
              "A comment",
              "A variable",
              "A string",
              "A loop"
            ],
            "answer": 0,
            "why": "A hash starts a comment outside a string."
          }
        ],
        "task": "Write a program that prints Hello, CodeSaathi! on the first line and I am learning Python. on the second line. Match the capitalization and punctuation.",
        "starter": "# Write two print statements\n",
        "cases": [
          {
            "input": "",
            "expected": "Hello, CodeSaathi!\nI am learning Python."
          }
        ],
        "hint": "Use a separate print() call for each line.",
        "kind": "stdout"
      },
      {
        "id": "variables",
        "title": "Variables and assignment",
        "summary": "Variables give names to values. Assignment uses =; Python allows a variable to refer to a new value later.",
        "points": [
          "Names may contain letters, digits and underscores but cannot start with a digit.",
          "Names are case-sensitive: total and Total are different.",
          "Assign a value with =. To update it, assign a new expression."
        ],
        "example": "price = 20\nquantity = 3\ntotal = price * quantity\nprint(total)",
        "questions": [
          {
            "question": "Which is a valid variable name?",
            "options": [
              "2name",
              "student-name",
              "student_name",
              "class"
            ],
            "answer": 2,
            "why": "Underscores are allowed, but names cannot start with a digit or be reserved keywords."
          },
          {
            "question": "What is x after x = 4; x = x + 2?",
            "options": [
              "4",
              "2",
              "6",
              "8"
            ],
            "answer": 2,
            "why": "The right-hand expression uses the previous x, then assigns 6."
          }
        ],
        "task": "Read a starting integer and an increment from separate input lines. Store them in variables and print the updated value (their sum).",
        "starter": "start = int(input())\nincrement = int(input())\n# Update start and print it\n",
        "cases": [
          {
            "input": "10\n5",
            "expected": "15"
          },
          {
            "input": "-3\n7",
            "expected": "4"
          },
          {
            "input": "0\n0",
            "expected": "0"
          }
        ],
        "hint": "Use start = start + increment.",
        "kind": "stdout"
      },
      {
        "id": "types",
        "title": "Data types and conversion",
        "summary": "Values have types, including int, float, str and bool. Conversion functions create a value of another type when possible.",
        "points": [
          "int represents whole numbers; float represents floating-point numbers.",
          "str represents text; bool represents True or False.",
          "input() returns a string; int() converts valid integer text."
        ],
        "example": "text = \"42\"\nnumber = int(text)\nprint(number + 8)\nprint(type(number).__name__)",
        "questions": [
          {
            "question": "What is the type of 3.14?",
            "options": [
              "int",
              "str",
              "float",
              "bool"
            ],
            "answer": 2,
            "why": "3.14 is a floating-point number."
          },
          {
            "question": "What does int(\"12\") + 3 produce?",
            "options": [
              "\"123\"",
              "15",
              "Error",
              "12"
            ],
            "answer": 1,
            "why": "int converts the string to an integer before addition."
          }
        ],
        "task": "Read an integer as text. Print its double on the first line and the type name int on the second line, using type(...).__name__.",
        "starter": "raw = input()\n# Convert, double, and print the type\n",
        "cases": [
          {
            "input": "6",
            "expected": "12\nint"
          },
          {
            "input": "-4",
            "expected": "-8\nint"
          },
          {
            "input": "0",
            "expected": "0\nint"
          }
        ],
        "hint": "Use int(raw) and type(number).__name__.",
        "kind": "stdout"
      },
      {
        "id": "operators",
        "title": "Operators and expressions",
        "summary": "Operators combine or compare values. Arithmetic expressions follow precedence rules, and parentheses make the intended order clear.",
        "points": [
          "Use +, -, *, /, //, % and ** for arithmetic.",
          "// performs floor division; % returns the remainder.",
          "Comparison operators such as == return Boolean results."
        ],
        "example": "a = 17\nb = 5\nprint(a // b)  # 3\nprint(a % b)   # 2",
        "questions": [
          {
            "question": "What is 17 % 5?",
            "options": [
              "3",
              "2",
              "5",
              "0"
            ],
            "answer": 1,
            "why": "17 divided by 5 leaves a remainder of 2."
          },
          {
            "question": "What is 2 + 3 * 4?",
            "options": [
              "20",
              "24",
              "14",
              "9"
            ],
            "answer": 2,
            "why": "Multiplication has higher precedence than addition."
          }
        ],
        "task": "Read two integers a and b on separate lines (b is positive). Print a // b on the first line and a % b on the second.",
        "starter": "a = int(input())\nb = int(input())\n# Print quotient and remainder\n",
        "cases": [
          {
            "input": "17\n5",
            "expected": "3\n2"
          },
          {
            "input": "20\n4",
            "expected": "5\n0"
          },
          {
            "input": "-7\n3",
            "expected": "-3\n2"
          }
        ],
        "hint": "Use the floor division and modulo operators.",
        "kind": "stdout"
      },
      {
        "id": "input",
        "title": "Input and formatted output",
        "summary": "input() reads one line of user input. You can convert it to the type you need, and use f-strings to include values in text.",
        "points": [
          "input() returns text, including spaces within the line.",
          "int(input()) reads an integer.",
          "An f-string starts with f and evaluates expressions inside braces."
        ],
        "example": "name = input()\nmarks = int(input())\nprint(f\"{name} scored {marks} marks.\")",
        "questions": [
          {
            "question": "What does input() return by default?",
            "options": [
              "int",
              "float",
              "str",
              "list"
            ],
            "answer": 2,
            "why": "input() returns a string."
          },
          {
            "question": "Which syntax interpolates a variable name?",
            "options": [
              "\"Hello {name}\"",
              "f\"Hello {name}\"",
              "\"Hello\" + 10",
              "print{name}"
            ],
            "answer": 1,
            "why": "The f prefix enables interpolation."
          }
        ],
        "task": "Read a name and a score (integer), each on a separate line. Print exactly: <name> scored <score> marks. For example, Asha scored 90 marks.",
        "starter": "name = input()\nscore = int(input())\n# Print the formatted sentence\n",
        "cases": [
          {
            "input": "Asha\n90",
            "expected": "Asha scored 90 marks."
          },
          {
            "input": "Ravi Kumar\n75",
            "expected": "Ravi Kumar scored 75 marks."
          },
          {
            "input": "Neha\n0",
            "expected": "Neha scored 0 marks."
          }
        ],
        "hint": "Use an f-string with name and score.",
        "kind": "stdout"
      },
      {
        "id": "conditions",
        "title": "Conditions and decisions",
        "summary": "Conditions allow a program to take different actions based on values. Python uses if, elif and else, and indentation identifies a block.",
        "points": [
          "if checks a Boolean expression.",
          "elif checks an alternative only when previous conditions are false.",
          "else runs when no earlier condition is true."
        ],
        "example": "n = int(input())\nif n > 0:\n    print(\"Positive\")\nelif n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Negative\")",
        "questions": [
          {
            "question": "Which operator checks equality?",
            "options": [
              "=",
              "==",
              "!=",
              "<"
            ],
            "answer": 1,
            "why": "== compares values; = assigns a value."
          },
          {
            "question": "When does else run?",
            "options": [
              "Always",
              "Before if",
              "When preceding conditions are false",
              "Only when if is true"
            ],
            "answer": 2,
            "why": "The else branch is the remaining case."
          }
        ],
        "task": "Read one integer mark from 0 to 100. Print Pass if it is at least 33; otherwise print Fail.",
        "starter": "mark = int(input())\n# Add your condition\n",
        "cases": [
          {
            "input": "33",
            "expected": "Pass"
          },
          {
            "input": "32",
            "expected": "Fail"
          },
          {
            "input": "100",
            "expected": "Pass"
          },
          {
            "input": "0",
            "expected": "Fail"
          }
        ],
        "hint": "The boundary 33 belongs to Pass.",
        "kind": "stdout"
      },
      {
        "id": "loops",
        "title": "Loops and repetition",
        "summary": "Loops repeat instructions. for is useful for iterating over a sequence; while repeats as long as a condition is true.",
        "points": [
          "range(start, stop) excludes stop.",
          "Use an accumulator to collect a running total.",
          "break exits a loop; continue skips the rest of the current iteration."
        ],
        "example": "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)  # 10",
        "questions": [
          {
            "question": "Which values does range(1, 4) produce?",
            "options": [
              "1,2,3,4",
              "0,1,2,3",
              "1,2,3",
              "4"
            ],
            "answer": 2,
            "why": "The stop value 4 is excluded."
          },
          {
            "question": "What does break do?",
            "options": [
              "Skips one iteration",
              "Ends the loop",
              "Restarts the loop",
              "Pauses for input"
            ],
            "answer": 1,
            "why": "break exits the innermost loop."
          }
        ],
        "task": "Read a nonnegative integer n. Use a loop to calculate and print the sum of integers from 1 through n. For n = 0 print 0.",
        "starter": "n = int(input())\ntotal = 0\n# Loop and update total\n",
        "cases": [
          {
            "input": "5",
            "expected": "15"
          },
          {
            "input": "1",
            "expected": "1"
          },
          {
            "input": "0",
            "expected": "0"
          },
          {
            "input": "12",
            "expected": "78"
          }
        ],
        "hint": "The stop value should be n + 1.",
        "kind": "stdout"
      },
      {
        "id": "functions",
        "title": "Functions and return values",
        "summary": "A function groups reusable instructions. Define it with def, pass arguments, and return a result to the calling program.",
        "points": [
          "A parameter is a name in the function definition.",
          "return sends a value back; print displays a value.",
          "A function body must be indented."
        ],
        "example": "def square(n):\n    return n * n\n\nprint(square(4))",
        "questions": [
          {
            "question": "Which keyword defines a function?",
            "options": [
              "function",
              "define",
              "def",
              "fun"
            ],
            "answer": 2,
            "why": "def begins a function definition."
          },
          {
            "question": "What does return do?",
            "options": [
              "Displays text only",
              "Sends a value to the caller",
              "Repeats the function",
              "Creates a global variable"
            ],
            "answer": 1,
            "why": "return ends the function and provides its result."
          }
        ],
        "task": "Define a function rectangle_area(length, width) that returns the product of the two numbers. Do not read input; the evaluator calls the function.",
        "starter": "def rectangle_area(length, width):\n    # Return the area\n    pass\n",
        "cases": [
          {
            "args": [
              5,
              4
            ],
            "expected": 20
          },
          {
            "args": [
              0,
              9
            ],
            "expected": 0
          },
          {
            "args": [
              3,
              7
            ],
            "expected": 21
          }
        ],
        "hint": "Use return length * width.",
        "kind": "function",
        "function": "rectangle_area"
      }
    ]
  },
  {
    "id": "intermediate",
    "name": "Intermediate",
    "subtitle": "Work with real data",
    "description": "Handle collections, files and errors with confidence.",
    "color": "amber",
    "modules": [
      {
        "id": "strings",
        "title": "Strings and text processing",
        "summary": "Strings are immutable sequences of Unicode characters. Indexing, slicing and methods make text processing easier.",
        "points": [
          "Indexing starts at 0; negative indices count from the end.",
          "Slicing uses start:stop where stop is excluded.",
          "Methods such as strip(), lower(), split() and replace() return useful values."
        ],
        "example": "text = \"  Python  \"\nclean = text.strip().lower()\nprint(clean)\nprint(clean[:3])",
        "questions": [
          {
            "question": "What is 'Python'[0]?",
            "options": [
              "P",
              "y",
              "n",
              "Python"
            ],
            "answer": 0,
            "why": "Index 0 selects the first character."
          },
          {
            "question": "What does strip() remove by default?",
            "options": [
              "All spaces",
              "Leading and trailing whitespace",
              "Digits",
              "All punctuation"
            ],
            "answer": 1,
            "why": "strip removes whitespace at the ends."
          }
        ],
        "task": "Write clean_word(text) to strip leading/trailing whitespace and convert the text to lowercase. Return the result.",
        "starter": "def clean_word(text):\n    pass\n",
        "cases": [
          {
            "args": [
              "  PYTHON  "
            ],
            "expected": "python"
          },
          {
            "args": [
              " Mixed Case\n"
            ],
            "expected": "mixed case"
          },
          {
            "args": [
              " "
            ],
            "expected": ""
          }
        ],
        "hint": "Chain strip() and lower().",
        "kind": "function",
        "function": "clean_word"
      },
      {
        "id": "lists",
        "title": "Lists and list methods",
        "summary": "Lists store ordered, mutable collections. You can access items, append new ones, remove items and iterate over them.",
        "points": [
          "Indexing and slicing work similarly to strings.",
          "append adds one item to the end.",
          "Use a new list if you must keep the original unchanged."
        ],
        "example": "marks = [60, 80, 75]\nmarks.append(90)\nprint(marks[0])\nprint(len(marks))",
        "questions": [
          {
            "question": "Which method adds a single item at the end?",
            "options": [
              "add",
              "append",
              "push",
              "insert_end"
            ],
            "answer": 1,
            "why": "append adds one item."
          },
          {
            "question": "Are lists mutable?",
            "options": [
              "Yes",
              "No",
              "Only if empty",
              "Only when sorted"
            ],
            "answer": 0,
            "why": "List items can be changed."
          }
        ],
        "task": "Write passing_marks(marks) to return a list containing only marks of 33 or above, in their original order.",
        "starter": "def passing_marks(marks):\n    result = []\n    # Loop over marks\n    return result\n",
        "cases": [
          {
            "args": [
              [
                12,
                33,
                45,
                20
              ]
            ],
            "expected": [
              33,
              45
            ]
          },
          {
            "args": [
              []
            ],
            "expected": []
          },
          {
            "args": [
              [
                80,
                33,
                100
              ]
            ],
            "expected": [
              80,
              33,
              100
            ]
          }
        ],
        "hint": "Loop over the values; append only passing marks.",
        "kind": "function",
        "function": "passing_marks"
      },
      {
        "id": "tuples",
        "title": "Tuples and unpacking",
        "summary": "Tuples represent ordered sequences whose items cannot be reassigned. They are useful for fixed records and multiple return values.",
        "points": [
          "Use parentheses, or commas, to create a tuple.",
          "A one-item tuple requires a trailing comma.",
          "Unpacking assigns items to separate variables."
        ],
        "example": "student = (\"Bob\", 20, \"CS\")\nname, age, major = student\nprint(name, age)",
        "questions": [
          {
            "question": "Which creates a one-item tuple?",
            "options": [
              "(5)",
              "[5]",
              "(5,)",
              "{5}"
            ],
            "answer": 2,
            "why": "The trailing comma creates a tuple."
          },
          {
            "question": "What is tuple unpacking?",
            "options": [
              "Sorting a tuple",
              "Assigning its items to variables",
              "Deleting all items",
              "Making it mutable"
            ],
            "answer": 1,
            "why": "Unpacking assigns its elements to matching variables."
          }
        ],
        "task": "Write product_label(product). product contains (name, price, quantity). Unpack it and return a string like Pen: 30 for the product (\"Pen\", 10, 3), using price * quantity.",
        "starter": "def product_label(product):\n    # Unpack the three values\n    pass\n",
        "cases": [
          {
            "args": [
              [
                "Pen",
                10,
                3
              ]
            ],
            "expected": "Pen: 30",
            "tuple_args": [
              0
            ]
          },
          {
            "args": [
              [
                "Book",
                80,
                2
              ]
            ],
            "expected": "Book: 160",
            "tuple_args": [
              0
            ]
          },
          {
            "args": [
              [
                "Bag",
                250,
                0
              ]
            ],
            "expected": "Bag: 0",
            "tuple_args": [
              0
            ]
          }
        ],
        "hint": "Unpack name, price, quantity = product. Test data is passed as a tuple.",
        "kind": "function",
        "function": "product_label"
      },
      {
        "id": "sets",
        "title": "Sets and unique values",
        "summary": "A set stores unique hashable elements without a defined order. Sets help remove duplicates and compare groups.",
        "points": [
          "set(items) converts an iterable to a set.",
          "Use | for union, & for intersection, and - for difference.",
          "Use sorted() when you need a predictable list order."
        ],
        "example": "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a & b))",
        "questions": [
          {
            "question": "Which property describes a set?",
            "options": [
              "Allows repeated elements",
              "Always sorted",
              "Unique elements",
              "Uses numeric indices"
            ],
            "answer": 2,
            "why": "A set keeps unique elements."
          },
          {
            "question": "Which operator finds intersection?",
            "options": [
              "|",
              "&",
              "+",
              "%"
            ],
            "answer": 1,
            "why": "& returns members common to both sets."
          }
        ],
        "task": "Write common_items(a, b) to return a sorted list of unique integers appearing in both lists.",
        "starter": "def common_items(a, b):\n    pass\n",
        "cases": [
          {
            "args": [
              [
                1,
                2,
                2,
                3
              ],
              [
                2,
                3,
                4
              ]
            ],
            "expected": [
              2,
              3
            ]
          },
          {
            "args": [
              [],
              [
                1
              ]
            ],
            "expected": []
          },
          {
            "args": [
              [
                7,
                1,
                7
              ],
              [
                7,
                1,
                0
              ]
            ],
            "expected": [
              1,
              7
            ]
          }
        ],
        "hint": "Convert both lists to sets, intersect them, then sort.",
        "kind": "function",
        "function": "common_items"
      },
      {
        "id": "dicts",
        "title": "Dictionaries and counting",
        "summary": "Dictionaries map keys to values. They are mutable and useful for records, lookups and frequency counts.",
        "points": [
          "Use dictionary[key] to access a known key.",
          "get(key, default) supplies a fallback for missing keys.",
          "items() yields key-value pairs."
        ],
        "example": "counts = {}\nfor fruit in [\"apple\", \"pear\", \"apple\"]:\n    counts[fruit] = counts.get(fruit, 0) + 1\nprint(counts)",
        "questions": [
          {
            "question": "Which method provides a default for a missing key?",
            "options": [
              "find",
              "get",
              "keys",
              "append"
            ],
            "answer": 1,
            "why": "get(key, default) avoids a KeyError for an absent key."
          },
          {
            "question": "What does items() provide?",
            "options": [
              "Only keys",
              "Only values",
              "Key-value pairs",
              "Sorted keys"
            ],
            "answer": 2,
            "why": "items returns a view of key-value pairs."
          }
        ],
        "task": "Write count_words(words) to return a dictionary mapping each word to its frequency. Match case exactly.",
        "starter": "def count_words(words):\n    counts = {}\n    # Count each word\n    return counts\n",
        "cases": [
          {
            "args": [
              [
                "a",
                "b",
                "a"
              ]
            ],
            "expected": {
              "a": 2,
              "b": 1
            }
          },
          {
            "args": [
              []
            ],
            "expected": {}
          },
          {
            "args": [
              [
                "Python",
                "python",
                "Python"
              ]
            ],
            "expected": {
              "Python": 2,
              "python": 1
            }
          }
        ],
        "hint": "Update the count using counts.get(word, 0) + 1.",
        "kind": "function",
        "function": "count_words"
      },
      {
        "id": "comprehensions",
        "title": "List comprehensions",
        "summary": "A comprehension builds a collection from an iterable using a compact expression and an optional condition.",
        "points": [
          "The basic form is [expression for item in iterable].",
          "Add if condition to filter elements.",
          "A comprehension can transform and filter at the same time."
        ],
        "example": "nums = [1, 2, 3, 4]\nsquares = [n*n for n in nums if n % 2 == 0]\nprint(squares)",
        "questions": [
          {
            "question": "What does [n*2 for n in [1,2,3]] return?",
            "options": [
              "[1,2,3]",
              "[2,4,6]",
              "[6]",
              "6"
            ],
            "answer": 1,
            "why": "Each item is doubled."
          },
          {
            "question": "Where does the filter go in a simple comprehension?",
            "options": [
              "Before the opening bracket",
              "After the for clause",
              "Inside the expression only",
              "After the closing bracket"
            ],
            "answer": 1,
            "why": "Use [expr for item in items if condition]."
          }
        ],
        "task": "Write small_squares(numbers) using a list comprehension to return squares of numbers strictly less than 5, preserving order.",
        "starter": "def small_squares(numbers):\n    pass\n",
        "cases": [
          {
            "args": [
              [
                1,
                4,
                5,
                6
              ]
            ],
            "expected": [
              1,
              16
            ]
          },
          {
            "args": [
              [
                -3,
                0,
                10
              ]
            ],
            "expected": [
              9,
              0
            ]
          },
          {
            "args": [
              [
                5,
                6
              ]
            ],
            "expected": []
          }
        ],
        "hint": "Filter with if n < 5.",
        "kind": "function",
        "function": "small_squares"
      },
      {
        "id": "exceptions",
        "title": "Exceptions and validation",
        "summary": "Exceptions report problems during execution. try and except allow a program to handle anticipated errors gracefully.",
        "points": [
          "Place potentially failing code in try.",
          "Catch a specific exception rather than every exception.",
          "finally runs after try/except whether or not an exception occurs."
        ],
        "example": "try:\n    n = int(\"abc\")\nexcept ValueError:\n    print(\"Invalid number\")",
        "questions": [
          {
            "question": "Which error is raised by int('abc')?",
            "options": [
              "IndexError",
              "ValueError",
              "KeyError",
              "ZeroDivisionError"
            ],
            "answer": 1,
            "why": "Invalid integer text raises ValueError."
          },
          {
            "question": "Which block runs regardless of an exception?",
            "options": [
              "if",
              "finally",
              "else only",
              "def"
            ],
            "answer": 1,
            "why": "finally runs during normal completion and exception unwinding."
          }
        ],
        "task": "Write safe_int(text) to return int(text) if conversion succeeds, otherwise return None. Catch ValueError.",
        "starter": "def safe_int(text):\n    pass\n",
        "cases": [
          {
            "args": [
              "42"
            ],
            "expected": 42
          },
          {
            "args": [
              "abc"
            ],
            "expected": null
          },
          {
            "args": [
              " -9 "
            ],
            "expected": -9
          },
          {
            "args": [
              "3.5"
            ],
            "expected": null
          }
        ],
        "hint": "Put int(text) in try and return None inside except ValueError.",
        "kind": "function",
        "function": "safe_int"
      },
      {
        "id": "files",
        "title": "File handling",
        "summary": "Files persist data outside a program. open() gives a file object. The with statement closes it automatically.",
        "points": [
          "Use open(path, 'r', encoding='utf-8') to read text.",
          "read() returns all text; iterating yields lines.",
          "Use with so a file closes even when an exception occurs."
        ],
        "example": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Hello\\n\")\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())",
        "questions": [
          {
            "question": "Which mode reads an existing text file?",
            "options": [
              "w",
              "a",
              "r",
              "x"
            ],
            "answer": 2,
            "why": "r opens a file for reading."
          },
          {
            "question": "What is a benefit of with open(...)?",
            "options": [
              "It sorts the file",
              "It closes the file automatically",
              "It always deletes the file",
              "It prevents reading"
            ],
            "answer": 1,
            "why": "The context manager closes the file."
          }
        ],
        "task": "Write count_lines(path) to open the provided text file and return the number of lines. An empty file has zero lines. The evaluator creates small fixture files in its virtual filesystem.",
        "starter": "def count_lines(path):\n    pass\n",
        "cases": [
          {
            "args": [
              "notes.txt"
            ],
            "expected": 3,
            "files": {
              "notes.txt": "One\nTwo\nThree\n"
            }
          },
          {
            "args": [
              "empty.txt"
            ],
            "expected": 0,
            "files": {
              "empty.txt": ""
            }
          },
          {
            "args": [
              "last.txt"
            ],
            "expected": 2,
            "files": {
              "last.txt": "First\nLast"
            }
          }
        ],
        "hint": "Iterate over the file inside with open(...).",
        "kind": "function",
        "function": "count_lines"
      }
    ]
  },
  {
    "id": "advanced",
    "name": "Advanced",
    "subtitle": "Think like a developer",
    "description": "Build reusable, tested programs and complete a final project.",
    "color": "violet",
    "modules": [
      {
        "id": "oop",
        "title": "Object-oriented programming",
        "summary": "Classes define objects with state and behavior. Instances hold their own attributes and methods operate on those attributes.",
        "points": [
          "__init__ initializes a new instance.",
          "self refers to the instance within an instance method.",
          "Inheritance can extend or override behavior from a base class."
        ],
        "example": "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(3, 4).area())",
        "questions": [
          {
            "question": "Which method initializes a new object?",
            "options": [
              "init",
              "__init__",
              "main",
              "constructor()"
            ],
            "answer": 1,
            "why": "Python calls __init__ to initialize an instance."
          },
          {
            "question": "What does self normally refer to?",
            "options": [
              "The current instance",
              "The class name as text",
              "The parent module",
              "A loop counter"
            ],
            "answer": 0,
            "why": "self receives the instance."
          }
        ],
        "task": "Create a Rectangle class with width and height attributes and an area() method. Complete rectangle_area(w, h) so it creates a Rectangle and returns its area.",
        "starter": "class Rectangle:\n    def __init__(self, width, height):\n        pass\n    def area(self):\n        pass\n\ndef rectangle_area(w, h):\n    return Rectangle(w, h).area()\n",
        "cases": [
          {
            "args": [
              3,
              4
            ],
            "expected": 12
          },
          {
            "args": [
              0,
              8
            ],
            "expected": 0
          },
          {
            "args": [
              5,
              7
            ],
            "expected": 35
          }
        ],
        "hint": "Store attributes with self.width and self.height.",
        "kind": "function",
        "function": "rectangle_area"
      },
      {
        "id": "modules",
        "title": "Modules and the standard library",
        "summary": "Modules organize reusable definitions. Import a module or specific names. Python's standard library includes math, statistics, random, json and much more.",
        "points": [
          "import math exposes names such as math.gcd.",
          "from math import gcd imports one name directly.",
          "A package groups related modules; use aliases when helpful."
        ],
        "example": "import math\nprint(math.sqrt(49))\nprint(math.gcd(12, 18))",
        "questions": [
          {
            "question": "Which statement imports the math module?",
            "options": [
              "include math",
              "import math",
              "load math",
              "using math"
            ],
            "answer": 1,
            "why": "Python uses import."
          },
          {
            "question": "What is math.gcd(12, 18)?",
            "options": [
              "12",
              "18",
              "6",
              "36"
            ],
            "answer": 2,
            "why": "6 is the greatest common divisor."
          }
        ],
        "task": "Write gcd_pair(a, b) to return the greatest common divisor of two nonnegative integers using the math standard-library module.",
        "starter": "import math\n\ndef gcd_pair(a, b):\n    pass\n",
        "cases": [
          {
            "args": [
              12,
              18
            ],
            "expected": 6
          },
          {
            "args": [
              13,
              7
            ],
            "expected": 1
          },
          {
            "args": [
              0,
              10
            ],
            "expected": 10
          }
        ],
        "hint": "Call math.gcd(a, b).",
        "kind": "function",
        "function": "gcd_pair"
      },
      {
        "id": "decorators",
        "title": "Decorators and higher-order functions",
        "summary": "Functions are objects: they can be passed to other functions and returned. A decorator wraps a callable to add behavior.",
        "points": [
          "A decorator accepts a callable and returns a callable.",
          "@decorator is shorthand for reassigning a function to decorator(function).",
          "*args and **kwargs can forward arguments to the original function."
        ],
        "example": "def twice_result(fn):\n    def wrapper(*args, **kwargs):\n        return 2 * fn(*args, **kwargs)\n    return wrapper\n\n@twice_result\ndef add(a, b):\n    return a + b\nprint(add(2, 3))",
        "questions": [
          {
            "question": "What does a typical decorator return?",
            "options": [
              "A new callable",
              "Always a string",
              "A list of inputs",
              "An integer only"
            ],
            "answer": 0,
            "why": "A decorator commonly returns a wrapped callable."
          },
          {
            "question": "What does @deco above f mean?",
            "options": [
              "f = deco(f)",
              "f = deco()",
              "f is deleted",
              "f = f(deco)"
            ],
            "answer": 0,
            "why": "Decorator syntax applies deco to the function."
          }
        ],
        "task": "Complete uppercase_result(fn) so the returned wrapper converts the original function’s string result to uppercase. The decorated greet(name) is called by the evaluator.",
        "starter": "def uppercase_result(fn):\n    # Return a wrapper that calls fn and uppercases its result\n    pass\n\n@uppercase_result\ndef greet(name):\n    return f\"Hello, {name}!\"\n",
        "cases": [
          {
            "args": [
              "Asha"
            ],
            "expected": "HELLO, ASHA!"
          },
          {
            "args": [
              "bob"
            ],
            "expected": "HELLO, BOB!"
          },
          {
            "args": [
              ""
            ],
            "expected": "HELLO, !"
          }
        ],
        "hint": "Inside wrapper, return fn(*args, **kwargs).upper().",
        "kind": "function",
        "function": "greet"
      },
      {
        "id": "generators",
        "title": "Generators and lazy iteration",
        "summary": "Generators produce values on demand rather than constructing a whole collection. yield suspends a generator and resumes it on the next iteration.",
        "points": [
          "A function containing yield returns a generator when called.",
          "yield returns one value without ending the generator permanently.",
          "Use list(generator) to collect values for small results."
        ],
        "example": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))",
        "questions": [
          {
            "question": "Which keyword produces the next value in a generator?",
            "options": [
              "return only",
              "yield",
              "nextvalue",
              "pause"
            ],
            "answer": 1,
            "why": "yield produces a value and suspends the generator."
          },
          {
            "question": "Why are generators useful?",
            "options": [
              "They always sort values",
              "They can produce values lazily",
              "They require storing all values",
              "They cannot be iterated"
            ],
            "answer": 1,
            "why": "They can avoid storing an entire sequence."
          }
        ],
        "task": "Write even_numbers(n) as a generator that yields even nonnegative integers from 0 through n, inclusive. Complete collect_evens(n) to return the yielded values as a list.",
        "starter": "def even_numbers(n):\n    # Use yield\n    pass\n\ndef collect_evens(n):\n    return list(even_numbers(n))\n",
        "cases": [
          {
            "args": [
              6
            ],
            "expected": [
              0,
              2,
              4,
              6
            ]
          },
          {
            "args": [
              3
            ],
            "expected": [
              0,
              2
            ]
          },
          {
            "args": [
              0
            ],
            "expected": [
              0
            ]
          }
        ],
        "hint": "Use range(0, n + 1, 2) and yield each number.",
        "kind": "function",
        "function": "collect_evens"
      },
      {
        "id": "regex",
        "title": "Regular expressions",
        "summary": "Regular expressions describe text patterns. Python's re module can search, extract and validate text.",
        "points": [
          "Use a raw string r'...' for regex patterns.",
          "re.findall returns all non-overlapping matches.",
          "\\d matches a digit; + means one or more repetitions."
        ],
        "example": "import re\ntext = \"Room 12, floor 3\"\nprint(re.findall(r\"\\d+\", text))",
        "questions": [
          {
            "question": "What does re.findall return?",
            "options": [
              "All non-overlapping matches",
              "Only the first match",
              "A boolean always",
              "A file"
            ],
            "answer": 0,
            "why": "findall collects the matches."
          },
          {
            "question": "What does \\d+ match?",
            "options": [
              "One or more digits",
              "Any letter",
              "An empty string only",
              "A space"
            ],
            "answer": 0,
            "why": "\\d matches a digit and + repeats it."
          }
        ],
        "task": "Write extract_numbers(text) that returns a list of integers for all contiguous ASCII digit sequences in text, in order. Ignore signs.",
        "starter": "import re\n\ndef extract_numbers(text):\n    pass\n",
        "cases": [
          {
            "args": [
              "Room 12, floor 3"
            ],
            "expected": [
              12,
              3
            ]
          },
          {
            "args": [
              "none"
            ],
            "expected": []
          },
          {
            "args": [
              "A007B9"
            ],
            "expected": [
              7,
              9
            ]
          }
        ],
        "hint": "Use re.findall(r\"[0-9]+\", text), then int().",
        "kind": "function",
        "function": "extract_numbers"
      },
      {
        "id": "json",
        "title": "JSON and API responses",
        "summary": "APIs often exchange structured data as JSON. You can parse JSON strings into Python objects. This lesson uses mocked response bodies locally; no live network request is needed.",
        "points": [
          "json.loads parses a JSON string; json.dumps serializes a Python value.",
          "JSON objects become dictionaries; arrays become lists.",
          "Check fields and handle missing or invalid data when consuming an API."
        ],
        "example": "import json\nresponse = '{\"name\":\"Riya\",\"score\":88}'\nrecord = json.loads(response)\nprint(record[\"score\"])",
        "questions": [
          {
            "question": "Which function parses JSON text?",
            "options": [
              "json.dumps",
              "json.loads",
              "json.open",
              "json.readtext"
            ],
            "answer": 1,
            "why": "json.loads converts a string into Python data."
          },
          {
            "question": "JSON arrays typically become which type?",
            "options": [
              "set",
              "tuple",
              "list",
              "int"
            ],
            "answer": 2,
            "why": "JSON arrays are decoded as lists."
          }
        ],
        "task": "Write total_scores(response) that parses a JSON string with a \"students\" array of objects each containing an integer \"score\". Return the sum of scores.",
        "starter": "import json\n\ndef total_scores(response):\n    pass\n",
        "cases": [
          {
            "args": [
              "{\"students\":[{\"score\":80},{\"score\":75}]}"
            ],
            "expected": 155
          },
          {
            "args": [
              "{\"students\":[]}"
            ],
            "expected": 0
          },
          {
            "args": [
              "{\"students\":[{\"score\":0},{\"score\":100}]}"
            ],
            "expected": 100
          }
        ],
        "hint": "Parse JSON, iterate over students, and sum score.",
        "kind": "function",
        "function": "total_scores"
      },
      {
        "id": "testing",
        "title": "Testing and debugging",
        "summary": "Tests compare actual results with expected behavior. Assertions are a simple way to express expectations while developing a program.",
        "points": [
          "Test ordinary cases, boundary cases and invalid inputs.",
          "Use assert condition to signal an unexpected result.",
          "Keep tests small and repeatable; unit tests exercise individual functions."
        ],
        "example": "def double(n):\n    return 2 * n\n\nassert double(3) == 6\nassert double(0) == 0\nprint(\"Tests passed\")",
        "questions": [
          {
            "question": "What happens when assert False runs normally?",
            "options": [
              "It prints False",
              "It raises AssertionError",
              "It returns zero",
              "It skips the next line"
            ],
            "answer": 1,
            "why": "A failed assertion raises AssertionError."
          },
          {
            "question": "Which is a useful boundary case for a Pass mark of 33?",
            "options": [
              "90 only",
              "50 only",
              "32 and 33",
              "No tests"
            ],
            "answer": 2,
            "why": "Check both sides of the threshold."
          }
        ],
        "task": "Fix the buggy function is_even(n), which should return True for even integers and False otherwise. Add at least two assert statements to your own code to explore boundary cases.",
        "starter": "def is_even(n):\n    return n % 2 == 1  # Fix this\n\n# Write your assertions below\n",
        "cases": [
          {
            "args": [
              0
            ],
            "expected": true
          },
          {
            "args": [
              7
            ],
            "expected": false
          },
          {
            "args": [
              -4
            ],
            "expected": true
          },
          {
            "args": [
              -3
            ],
            "expected": false
          }
        ],
        "hint": "An even integer has remainder zero when divided by two.",
        "kind": "function",
        "function": "is_even"
      },
      {
        "id": "project",
        "title": "Final project: student report",
        "summary": "Combine your skills into an applied project. A report transforms records into meaningful results, using functions, collections, conditions and aggregation.",
        "points": [
          "Break the problem into small steps: count, sum, compute, return.",
          "Handle an empty dataset explicitly to avoid division by zero.",
          "Test boundaries and inspect the report before shipping."
        ],
        "example": "marks = [70, 30, 33]\npassing = sum(1 for m in marks if m >= 33)\nprint({\"total\": len(marks), \"passed\": passing})",
        "questions": [
          {
            "question": "Which design handles an empty list safely?",
            "options": [
              "Divide by zero",
              "Always return None",
              "Check length before computing average",
              "Ignore empty inputs"
            ],
            "answer": 2,
            "why": "Check length to avoid dividing by zero."
          },
          {
            "question": "Why return a dictionary for a report?",
            "options": [
              "It gives named fields",
              "It can store only strings",
              "It must be sorted",
              "It cannot be changed"
            ],
            "answer": 0,
            "why": "Named keys make the report easier to use."
          }
        ],
        "task": "Write student_report(marks) returning a dictionary with total = number of marks, passed = marks at least 33, failed = remaining, and average = arithmetic mean rounded to 2 decimal places (0 if empty). Do not print the report.",
        "starter": "def student_report(marks):\n    # Compute total, passed, failed, and average\n    pass\n",
        "cases": [
          {
            "args": [
              [
                70,
                30,
                33
              ]
            ],
            "expected": {
              "total": 3,
              "passed": 2,
              "failed": 1,
              "average": 44.33
            }
          },
          {
            "args": [
              []
            ],
            "expected": {
              "total": 0,
              "passed": 0,
              "failed": 0,
              "average": 0
            }
          },
          {
            "args": [
              [
                100,
                33,
                32,
                0
              ]
            ],
            "expected": {
              "total": 4,
              "passed": 2,
              "failed": 2,
              "average": 41.25
            }
          },
          {
            "args": [
              [
                33
              ]
            ],
            "expected": {
              "total": 1,
              "passed": 1,
              "failed": 0,
              "average": 33
            }
          }
        ],
        "hint": "Handle the empty list, then return a dictionary using the four exact keys.",
        "kind": "function",
        "function": "student_report"
      }
    ]
  }
];
