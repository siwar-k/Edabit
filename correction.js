// ============================================================
// Level 1 : Bitwise Operations
// ============================================================

function bitwiseAND(n1, n2) {
  return n1 & n2;
}

function bitwiseOR(n1, n2) {
  return n1 | n2;
}

function bitwiseXOR(n1, n2) {
  return n1 ^ n2;
}

// Tests
console.log("=== Level 1 : Bitwise Operations ===");
console.log(bitwiseAND(7, 12)); // ➞ 4
console.log(bitwiseOR(7, 12));  // ➞ 15
console.log(bitwiseXOR(7, 12)); // ➞ 11


// ============================================================
// Level 2 : A Redundant Function
// ============================================================

function redundant(str) {
  return () => str;
}

// Tests
console.log("\n=== Level 2 : A Redundant Function ===");
const f1 = redundant("apple");
console.log(f1()); // ➞ "apple"

const f2 = redundant("pear");
console.log(f2()); // ➞ "pear"

const f3 = redundant("");
console.log(f3()); // ➞ ""


// ============================================================
// Level 3 : Get Notes Distribution
// ============================================================

function getNotesDistribution(students) {
  return students
    .flatMap(s => s.notes)
    .filter(n => n >= 1 && n <= 5)
    .reduce((acc, n) => {
      acc[n] = (acc[n] || 0) + 1;
      return acc;
    }, {});
}

// Tests
console.log("\n=== Level 3 : Get Notes Distribution ===");
console.log(getNotesDistribution([
  { name: "Steve", notes: [5, 5, 3, -1, 6] },
  { name: "John",  notes: [3, 2, 5,  0, -3] }
]));
// ➞ { '5': 3, '3': 2, '2': 1 }
