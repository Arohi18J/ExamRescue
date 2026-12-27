import type { Doc, Lesson, Question, Settings, Topic } from "./types";
import { addDays } from "./planner";

/** A made-up exam. Every paper and note here was written for this demo. */

export const sampleSettings = (today: string): Settings => ({
  subject: "Database Systems",
  examDate: addDays(today, 2),
  hoursPerDay: 2.5,
  totalMarks: 60,
  target: 42,
});

export const sampleDocs: Doc[] = [
  {
    id: "paper-2023",
    name: "Sample paper 2023",
    kind: "paper",
    text: `DATABASE SYSTEMS (sample paper) 2023. Maximum marks: 60

Q1. Explain third normal form. Decompose the relation R(StudentID, CourseID, Instructor, Office) into 3NF, showing each step. [12]

Q2. Write SQL queries using inner and left joins to list every student with the courses they take. [10]

Q3. State the ACID properties and explain serializability with an example schedule. [12]

Q4. Draw an ER diagram for a college library, marking keys and cardinalities. [10]

Q5. Explain the structure of a B+ tree index and how a search works. [8]

Q6. Write relational algebra expressions for the given queries using selection, projection and join. [8]`,
  },
  {
    id: "paper-2024",
    name: "Sample paper 2024",
    kind: "paper",
    text: `DATABASE SYSTEMS (sample paper) 2024. Maximum marks: 60

Q1. Differentiate 3NF and BCNF. Test the given relation for BCNF and decompose it if needed. [12]

Q2. Write SQL queries with joins, GROUP BY and HAVING for the given sales schema. [12]

Q3. Explain two-phase locking. How can it lead to deadlock? [10]

Q4. Draw an ER diagram for a hospital and convert it into tables. [10]

Q5. Compare hash indexes with B+ tree indexes for range queries. [6]

Q6. Explain log-based recovery and the use of checkpoints. [10]`,
  },
  {
    id: "paper-2025",
    name: "Sample paper 2025",
    kind: "paper",
    text: `DATABASE SYSTEMS (sample paper) 2025. Maximum marks: 60

Q1. Find all candidate keys from the functional dependencies given, then normalise the relation up to 3NF. [14]

Q2. Write nested and correlated SQL queries for the employee schema. [10]

Q3. Check whether the given schedule is conflict serializable using a precedence graph. [10]

Q4. Explain weak entities and draw an ER diagram for an online store. [8]

Q5. Insert the keys 5, 15, 25, 35, 45 into a B+ tree of order 3, showing each split. [8]

Q6. Express the given SQL queries in relational algebra, including division. [10]`,
  },
  {
    id: "syllabus",
    name: "Sample syllabus",
    kind: "syllabus",
    text: `DATABASE SYSTEMS syllabus (sample)
Unit 1: ER modelling, weak entities, converting ER diagrams to tables
Unit 2: Relational algebra, SQL, joins, grouping, nested queries
Unit 3: Functional dependencies, candidate keys, 1NF, 2NF, 3NF, BCNF
Unit 4: Transactions, ACID, serializability, locking, deadlock, log-based recovery
Unit 5: File organisation, hashing, B+ tree indexes`,
  },
  {
    id: "notes",
    name: "Sample class notes",
    kind: "notes",
    text: `Normalisation. A relation is in 3NF if every non-key attribute depends on the key, the whole key, and nothing but the key. Partial dependencies break 2NF. Transitive dependencies break 3NF. In BCNF, the left side of every non-trivial functional dependency must be a superkey.

SQL. An inner join keeps only matching rows. A left join keeps every row of the left table and fills missing values with NULL. WHERE filters rows before grouping. HAVING filters groups after grouping.

Transactions. ACID means atomicity, consistency, isolation and durability. A schedule is conflict serializable if its precedence graph has no cycle. In two-phase locking, a transaction cannot acquire a new lock after it releases one.

ER modelling. A weak entity has no key of its own and is identified through its owner entity. A many-to-many relationship becomes its own table holding both keys.

Indexing. In a B+ tree, all data pointers sit in the leaves, and the leaves are linked. This makes range queries fast. Hash indexes suit equality searches only.

Relational algebra. Selection picks rows. Projection picks columns. Division answers questions that contain the words "for all".

Recovery. Log records are written to disk before the data itself. This is write-ahead logging. A checkpoint limits how far back recovery must go.`,
  },
];

const topic = (
  id: string,
  name: string,
  minutes: number,
  evidence: [string, string, number][],
): Topic => ({
  id,
  name,
  minutes,
  marks: Math.round((evidence.reduce((s, e) => s + e[2], 0) / 3) * 10) / 10,
  evidence: evidence.map(([docId, quote, marks]) => ({ docId, quote, marks })),
  mastery: null,
  priority: "normal",
  extraMinutes: 0,
  done: false,
});

export const sampleTopics: Topic[] = [
  topic("normalisation", "Normalisation", 90, [
    ["paper-2023", "Decompose the relation R(StudentID, CourseID, Instructor, Office) into 3NF", 12],
    ["paper-2024", "Differentiate 3NF and BCNF", 12],
    ["paper-2025", "Find all candidate keys from the functional dependencies given", 14],
  ]),
  topic("sql", "SQL joins and grouping", 75, [
    ["paper-2023", "Write SQL queries using inner and left joins", 10],
    ["paper-2024", "Write SQL queries with joins, GROUP BY and HAVING", 12],
    ["paper-2025", "Write nested and correlated SQL queries", 10],
  ]),
  topic("transactions", "Transactions and locking", 80, [
    ["paper-2023", "State the ACID properties and explain serializability", 12],
    ["paper-2024", "Explain two-phase locking. How can it lead to deadlock?", 10],
    ["paper-2025", "Check whether the given schedule is conflict serializable", 10],
  ]),
  topic("er", "ER diagrams", 60, [
    ["paper-2023", "Draw an ER diagram for a college library", 10],
    ["paper-2024", "Draw an ER diagram for a hospital and convert it into tables", 10],
    ["paper-2025", "Explain weak entities and draw an ER diagram for an online store", 8],
  ]),
  topic("indexing", "B+ trees and indexing", 60, [
    ["paper-2023", "Explain the structure of a B+ tree index", 8],
    ["paper-2024", "Compare hash indexes with B+ tree indexes for range queries", 6],
    ["paper-2025", "Insert the keys 5, 15, 25, 35, 45 into a B+ tree of order 3", 8],
  ]),
  topic("algebra", "Relational algebra", 50, [
    ["paper-2023", "Write relational algebra expressions for the given queries", 8],
    ["paper-2025", "Express the given SQL queries in relational algebra, including division", 10],
  ]),
  topic("recovery", "Crash recovery", 50, [
    ["paper-2024", "Explain log-based recovery and the use of checkpoints", 10],
  ]),
];

type Q = [prompt: string, options: string[], answer: number, why: string];
const bank: Record<string, Q[]> = {
  normalisation: [
    ["Which problem does third normal form remove?", ["Transitive dependencies", "Duplicate table names", "Missing indexes", "Multi-table joins"], 0, "3NF removes cases where a non-key attribute depends on another non-key attribute."],
    ["In R(A, B, C) with key A and dependencies A → B and B → C, what is the highest normal form?", ["1NF", "2NF", "3NF", "BCNF"], 1, "The key is one attribute, so 2NF holds. A → B → C is transitive, so 3NF fails."],
    ["A partial dependency can only occur when the candidate key is…", ["a foreign key", "made of several attributes", "numeric", "unique"], 1, "Depending on part of a key needs a key with more than one part."],
    ["For BCNF, the left side of every non-trivial dependency must be…", ["a foreign key", "a non-key attribute", "a superkey", "a single attribute"], 2, "That is the definition of BCNF, and it is stricter than 3NF."],
  ],
  sql: [
    ["Which join keeps every row from the first table, even without a match?", ["Inner join", "Left join", "Self join", "Natural join"], 1, "A left join keeps all left rows and fills the gaps with NULL."],
    ["Which clause filters groups by COUNT(*) after GROUP BY?", ["WHERE", "ORDER BY", "HAVING", "DISTINCT"], 2, "WHERE runs before grouping. HAVING runs on the finished groups."],
    ["Table A has 3 rows and B has 4 rows. How many rows does A CROSS JOIN B return?", ["3", "4", "7", "12"], 3, "Every row of A pairs with every row of B: 3 × 4 = 12."],
    ["What makes a subquery correlated?", ["It uses a value from the outer query", "It returns one row", "It contains a join", "It sits in the FROM clause"], 0, "It refers to the outer row, so in principle it is evaluated for each one."],
  ],
  transactions: [
    ["Which ACID property means “all or nothing”?", ["Consistency", "Isolation", "Atomicity", "Durability"], 2, "Atomicity means that a transaction completes fully or leaves no effect."],
    ["A schedule is conflict serializable when its precedence graph has…", ["no cycle", "one node", "no edges", "at least one cycle"], 0, "A graph without a cycle gives a valid serial order."],
    ["In two-phase locking, what can't a transaction do after releasing a lock?", ["Commit", "Read data it holds a lock on", "Acquire a new lock", "Release another lock"], 2, "The first release starts the shrinking phase, when no new locks are allowed."],
    ["T1 holds A and waits for B. T2 holds B and waits for A. What is this?", ["A dirty read", "Deadlock", "A checkpoint", "Cascading rollback"], 1, "Each waits for the other, so neither can continue."],
  ],
  er: [
    ["How do you turn a many-to-many relationship into tables?", ["Add a column to either table", "Merge both tables", "Create a new table with both keys", "Drop the relationship"], 2, "A separate table holds one row for each pair, using both keys."],
    ["What identifies a weak entity?", ["Its own primary key", "Its owner's key plus a partial key", "Any foreign key", "Its name alone"], 1, "A weak entity has no full key, so it borrows its owner's."],
    ["One department has many employees. Where does the foreign key go?", ["In Department", "In Employee", "In both tables", "In a third table only"], 1, "It goes on the “many” side, so each employee row points to one department."],
    ["In a standard ER diagram, what does a double oval show?", ["A derived attribute", "A key attribute", "A multivalued attribute", "A weak entity"], 2, "A double oval is multivalued, like several phone numbers. A dashed oval is derived."],
  ],
  indexing: [
    ["In a B+ tree, where are the data pointers?", ["Only in the root", "In every node", "Only in the leaves", "In a separate hash table"], 2, "Internal nodes only guide the search. The leaves hold the data pointers."],
    ["Which index is best for finding marks between 60 and 80?", ["Hash index", "B+ tree index", "No index can help", "Any index equally"], 1, "Linked, sorted leaves let you scan straight through a range."],
    ["A B+ tree leaf overflows on insert. What happens?", ["The key is rejected", "The leaf splits and a key goes to the parent", "The tree is rebuilt", "The root is deleted"], 1, "The leaf splits in two and a separator key is copied to the parent."],
    ["Why do B+ tree searches need few disk reads?", ["Each node has many children, so the tree is short", "The data is compressed", "It only stores numbers", "It keeps all data in the root"], 0, "High fan-out keeps the height low, and each level costs about one read."],
  ],
  algebra: [
    ["Which operation picks certain columns from a relation?", ["Selection", "Projection", "Union", "Division"], 1, "Projection picks columns. Selection picks rows."],
    ["“Find students who took all courses” is a typical use of…", ["division", "union", "projection only", "renaming"], 0, "The words “all” or “for every” usually point to division."],
    ["Two relations can be combined with union only if they…", ["share a primary key", "have the same number of rows", "have matching attributes and domains", "are both sorted"], 2, "They must be union compatible: same number of attributes with matching domains."],
    ["A join is the same as a cross product followed by…", ["a projection", "a selection", "a division", "a union"], 1, "The selection keeps only the pairs that meet the join condition."],
  ],
  recovery: [
    ["What does write-ahead logging require?", ["Data is written before the log", "The log is written before the data", "Logs are kept only in memory", "Logs are written once a day"], 1, "The log must reach disk first so changes can be undone or redone."],
    ["What is the main benefit of a checkpoint?", ["Faster queries", "Less log to process after a crash", "Fewer locks", "Smaller tables"], 1, "Recovery needn't scan the whole log from the start."],
    ["A transaction committed just before a crash. What may recovery need to do?", ["Undo it", "Redo it", "Ignore the log", "Ask the user"], 1, "Committed changes must survive, so they are redone if they hadn't reached disk."],
    ["A transaction was still running at the crash. What happens to its changes?", ["They are undone", "They are committed", "They are archived", "They are locked"], 0, "It never committed, so atomicity means its effects are removed."],
  ],
};

const build = (id: string, qs: Q[]): Question[] =>
  qs.map(([prompt, options, answer, why]) => ({ topicId: id, prompt, options, answer, why }));

export const sampleCheck: Question[] = Object.entries(bank)
  .slice(0, 6)
  .flatMap(([id, qs]) => build(id, qs.slice(0, 1)));

export const sampleQuiz = (id: string): Question[] => build(id, (bank[id] ?? []).slice(1));

const lesson = (
  topicId: string,
  idea: string,
  points: string[],
  example: string,
  trap: string,
  quote: string,
): Lesson => ({ topicId, idea, points, example, trap, source: { docId: "notes", quote } });

const lessons: Lesson[] = [
  lesson(
    "normalisation",
    "Normalisation splits a table so that each fact is stored once. You find the key first, then remove dependencies that don't rely on the whole key.",
    ["2NF: nothing depends on only part of the key.", "3NF: no non-key attribute depends on another non-key attribute.", "BCNF: the left side of every dependency is a superkey.", "Always write down the candidate keys before you test anything."],
    "R(StudentID, CourseID, Instructor, Office), where each course has one instructor and each instructor has one office.\n1. Key: (StudentID, CourseID).\n2. CourseID → Instructor is partial, so 2NF fails.\n3. Instructor → Office is transitive, so 3NF fails.\n4. Split into Enrol(StudentID, CourseID), Course(CourseID, Instructor) and Staff(Instructor, Office).",
    "Naming the normal form without showing which dependency breaks it. The steps earn marks.",
    "Partial dependencies break 2NF. Transitive dependencies break 3NF.",
  ),
  lesson(
    "sql",
    "Most SQL questions come down to two choices: which rows to keep when you join, and whether to filter before or after grouping.",
    ["Inner join: matching rows only.", "Left join: every left row, with NULL where nothing matches.", "WHERE filters rows. HAVING filters groups.", "A correlated subquery refers to the outer row."],
    "Customers with more than 3 orders:\nSELECT c.name, COUNT(*)\nFROM customers c JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nHAVING COUNT(*) > 3;",
    "Writing WHERE COUNT(*) > 3. Groups don't exist yet when WHERE runs.",
    "HAVING filters groups after grouping.",
  ),
  lesson(
    "transactions",
    "A transaction is a group of steps treated as one. The database lets many run together but must give a result as if they ran one at a time.",
    ["ACID: atomicity, consistency, isolation, durability.", "Conflict: same item, different transactions, at least one write.", "No cycle in the precedence graph means conflict serializable.", "Two-phase locking: grow, then shrink. It can still deadlock."],
    "Schedule: R1(A), W2(A), W1(A).\n1. R1(A) comes before W2(A), so draw T1 → T2.\n2. W2(A) comes before W1(A), so draw T2 → T1.\n3. That is a cycle, so it is not conflict serializable.",
    "Drawing an edge for two reads. Two reads never conflict.",
    "A schedule is conflict serializable if its precedence graph has no cycle.",
  ),
  lesson(
    "er",
    "An ER diagram shows the things you store and how they relate. The cardinality on each line decides which tables you end up with.",
    ["Rectangle: entity. Diamond: relationship. Oval: attribute.", "One-to-many: put the foreign key on the “many” side.", "Many-to-many: make a new table with both keys.", "A weak entity uses its owner's key plus a partial key."],
    "Library: Member borrows Book.\n1. A member borrows many books, and a book is borrowed by many members over time.\n2. That is many-to-many.\n3. Tables: Member(id), Book(id), Loan(member_id, book_id, loan_date).",
    "Leaving out cardinalities and underlined keys. They are easy marks to lose.",
    "A many-to-many relationship becomes its own table holding both keys.",
  ),
  lesson(
    "indexing",
    "An index is a shortcut to rows. A B+ tree keeps keys sorted in linked leaves, so it is good at both exact and range searches.",
    ["Internal nodes guide the search. Leaves point to data.", "When a leaf overflows, it splits and copies a key up.", "When an internal node overflows, its middle key moves up.", "Hash indexes only suit equality searches."],
    "Order 3, so at most 2 keys in a node. Insert 5, 15, 25.\n1. The leaf holds 5, 15.\n2. Adding 25 overflows it.\n3. Split into [5] and [15, 25], and copy 15 up as the root.",
    "Moving a leaf key up instead of copying it. It must stay in the leaf too.",
    "all data pointers sit in the leaves, and the leaves are linked",
  ),
  lesson(
    "algebra",
    "Relational algebra writes a query as a chain of small operations, each taking tables in and giving a table back.",
    ["Selection (σ) picks rows.", "Projection (π) picks columns.", "Join (⋈) is a cross product followed by a selection.", "Division (÷) answers “for all” questions."],
    "Names of students in the CS department:\n1. Pick rows: σ dept='CS' (Student)\n2. Pick the column: π name (σ dept='CS' (Student))",
    "Projecting too early. If you drop dept first, you can't select on it.",
    "Division answers questions that contain the words \"for all\".",
  ),
  lesson(
    "recovery",
    "After a crash, the database uses its log to bring back committed work and remove unfinished work.",
    ["The log reaches disk before the data does.", "Redo transactions that committed.", "Undo transactions that didn't.", "A checkpoint cuts how much log must be read."],
    "Log: T1 start, T1 writes A, T1 commit, T2 start, T2 writes B, crash.\n1. T1 committed, so redo it.\n2. T2 didn't, so undo it.",
    "Mixing up undo and redo. Look for the commit record first.",
    "Log records are written to disk before the data itself.",
  ),
];
export const sampleLesson = (id: string) => lessons.find((l) => l.topicId === id)!;
