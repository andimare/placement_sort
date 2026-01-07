# Placement Sort

## 📌 Overview

**Placement Sort** is a value-based sorting algorithm inspired by a **manual card-sorting technique** and a **real-world document-sorting workflow**.

The idea comes from how humans naturally sort items:

- When given unordered **cards**, we:
  1. Pick cards one by one
  2. Place cards with the same number into the same pile
  3. Rebuild the deck by stacking piles from the smallest number to the largest

- In a similar way, the algorithm was inspired by a **day-to-day work process** of sorting large numbers of documents by **date sent**:
  - Each document is first placed into a group based on its date
  - Once grouped, the documents are reassembled in chronological order

This same *placement-first, reconstruction-later* principle is applied programmatically.

---

## 🧠 Core Idea

Instead of comparing values directly:

1. **Place each element into a position (bucket) determined by its value**
2. **Group identical values together**
3. **Reconstruct the sorted list by reading groups in ascending order**

This mirrors how a human would physically sort cards or paperwork.

---

## ✏️ Example

### Unsorted Input
```js
[5, 3, 7, 3, 5, 10]
```

### Grouped Placement
```
3  → [3, 3]
5  → [5, 5]
7  → [7]
10 → [10]
```

### Final Output
```js
[3, 3, 5, 5, 7, 10]
```

---

## 🔍 Algorithm Breakdown

| Phase           | Description                                         |
|-----------------|-----------------------------------------------------|
| Range detection | Find smallest and largest values                    |
| Placement       | Place each value into a group based on its position |
| Grouping        | Values with the same key are stored together        |
| Reconstruction  | Groups are merged in ascending order                |

---

## ⏱️ Time Complexity

Let:
- `n` = number of elements
- `k` = range of values (`high_value - low_value + 1`)

**Overall Time Complexity**
```
O(n + k)
```

---

## 💾 Space Complexity

- Buckets for value placement: `O(k)`
- Stored elements: `O(n)`

**Overall Space Complexity**
```
O(n + k)
```

---

## ⚠️ Trade-offs & Limitations

- Memory usage increases with large value ranges
- Best suited for integer-based keys
- Not ideal for sparse ranges with very large gaps

---

## ✅ Best Use Cases

- Sorting cards, IDs, or dense numeric ranges
- Sorting documents by date or sequence number
- When stability and grouping matter

---

## 🧪 Versioning

- **v1.0.0** — Initial stable release with full documentation

Future versions may include:
- Range-aware optimizations
- Fallback strategies for sparse data
- Generic key extraction support

---

## 📄 License

MIT License
