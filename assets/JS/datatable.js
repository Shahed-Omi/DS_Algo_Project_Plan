$(document).ready(function() {

    var tableData = [
    { category: "Basic Structures", algo: "Array", project: "Word counter", concept: "Loops, indexing, iteration" },
    { category: "Basic Structures", algo: "2D Array / Matrix", project: "Tic-Tac-Toe / Minesweeper grid", concept: "Nested loops, grid manipulation" },
    { category: "Basic Structures", algo: "String", project: "Caesar cipher / Text manipulator", concept: "String operations, slicing, concatenation" },
    { category: "Basic Structures", algo: "Sorting", project: "Leaderboard / Arrange cards", concept: "Bubble/Insertion/Selection sort" },
    { category: "Basic Structures", algo: "Searching", project: "Find player in leaderboard", concept: "Linear/Binary search" },

    { category: "Stacks & Queues", algo: "Stack", project: "Undo/Redo text editor", concept: "LIFO principle, push/pop" },
    { category: "Stacks & Queues", algo: "Queue", project: "Task scheduler / Printer queue", concept: "FIFO principle, enqueue/dequeue" },
    { category: "Stacks & Queues", algo: "Deque", project: "Sliding window / Browser history", concept: "Double-ended operations" },

    { category: "Linked Lists", algo: "Singly Linked List", project: "Music playlist manager", concept: "Dynamic insertion/deletion, traversal" },
    { category: "Linked Lists", algo: "Doubly Linked List", project: "Playlist with back & forward navigation", concept: "Bi-directional traversal" },
    { category: "Linked Lists", algo: "Circular Linked List", project: "Round robin scheduling", concept: "Circular traversal" },

    { category: "Trees", algo: "Binary Tree", project: "Expression evaluation", concept: "Tree traversal (inorder, preorder, postorder)" },
    { category: "Trees", algo: "Binary Search Tree (BST)", project: "Dictionary / Phonebook", concept: "Efficient search & insertion" },
    { category: "Trees", algo: "Heap", project: "Priority queue / Leaderboard", concept: "Heapify, max/min-heap" },
    { category: "Trees", algo: "Trie", project: "Autocomplete system", concept: "Prefix search, dictionary storage" },

    { category: "Graphs", algo: "Graph Representation", project: "Social network graph", concept: "Adjacency list/matrix" },
    { category: "Graphs", algo: "DFS", project: "Maze solver", concept: "Recursive stack traversal" },
    { category: "Graphs", algo: "BFS", project: "Shortest path in unweighted graph", concept: "Queue-based traversal" },
    { category: "Graphs", algo: "Dijkstra", project: "GPS shortest path", concept: "Greedy algorithm, priority queue" },
    { category: "Graphs", algo: "Bellman-Ford", project: "Network routing", concept: "Dynamic programming, negative weights" },
    { category: "Graphs", algo: "Floyd-Warshall", project: "All pairs shortest paths", concept: "Dynamic programming, adjacency matrix" },
    { category: "Graphs", algo: "Minimum Spanning Tree (Prim/Kruskal)", project: "Network cable optimization", concept: "Greedy algorithm" },

    { category: "Advanced", algo: "Dynamic Programming", project: "Knapsack problem / Fibonacci", concept: "Optimal substructure, memoization" },
    { category: "Advanced", algo: "Greedy Algorithms", project: "Activity selection / Huffman coding", concept: "Local vs global optimum" },
    { category: "Advanced", algo: "Backtracking", project: "N-Queens / Sudoku solver", concept: "DFS with constraint checks" },
    { category: "Advanced", algo: "Divide and Conquer", project: "Merge Sort / Quick Sort", concept: "Recursion, subproblem breakdown" },
    { category: "Advanced", algo: "Graph Coloring", project: "Map coloring problem", concept: "Backtracking, constraints" }
    ];


    $('#dtable').DataTable({
        data: tableData,
        columns: [
        { data: "category", title: "Category" },
        { data: "algo", title: "Data Structure / Algorithm" },
        { data: "project", title: "Project / Example" },
        { data: "concept", title: "Key Concepts" }],
        responsive: true,
        paging: true,
        searching: true,
        ordering: true,
        pageLength: 5,
        lengthMenu: [5, 10, 25, 50],
        language: {
            search: "Filter table:",
            lengthMenu: "Show _MENU_ entries",
            info: "Showing _START_ to _END_ of _TOTAL_ entries",
            paginate: {
                first: "First",
                last: "Last",
                next: "Next",
                previous: "Previous"
            }
        }
    });
});