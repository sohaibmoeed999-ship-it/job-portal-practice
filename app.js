// Mock Database for CareerSprint with ORIGINAL / REAL Resources & Recommended Tutors

const jobsData = [
    {
        id: 1,
        title: "Frontend Engineer - React",
        company: "Google",
        location: "San Francisco",
        salary: "$145,000 - $180,000",
        type: "Full-time",
        tags: ["React", "TypeScript", "UX Design"],
        logoText: "G",
        description: "Join the Google Search Experience team building fluid, high-performance web applications that serve billions of users worldwide.",
        requirements: [
            "3+ years experience with React, TypeScript, and modern JS execution.",
            "Strong understanding of web vitals, performance tuning, and cross-browser quirks.",
            "Experience building accessibility-compliant (WCAG) interactive interfaces."
        ],
        responsibilities: [
            "Collaborate with Designers and Product Managers to define new interactive features.",
            "Optimize frontend rendering paths for latency-sensitive services.",
            "Maintain high test coverage with Jest and React Testing Library."
        ]
    },
    {
        id: 2,
        title: "Backend Architect - Distributed Systems",
        company: "Amazon",
        location: "Remote",
        salary: "$160,000 - $210,000",
        type: "Remote",
        tags: ["Go", "AWS", "gRPC", "Kubernetes"],
        logoText: "A",
        description: "Scale next-generation supply-chain systems supporting high-volume order flows. Focus on fault tolerance and ultra-low latency transaction layers.",
        requirements: [
            "5+ years engineering reliable, scalable cloud backend systems.",
            "Advanced experience with microservices design patterns using Go, Java, or Rust.",
            "Deep hands-on expertise in database engines (PostgreSQL, DynamoDB) and messaging queues (Kafka)."
        ],
        responsibilities: [
            "Architect, deploy, and maintain core services processing millions of global API calls.",
            "Lead engineering designs, perform reviews, and mentor junior colleagues.",
            "Conduct capacity planning and failure injection tests."
        ]
    },
    {
        id: 3,
        title: "Cloud Infrastructure Specialist",
        company: "Microsoft",
        location: "Bangalore",
        salary: "₹24,00,000 - ₹32,00,000",
        type: "Hybrid",
        tags: ["Azure", "Terraform", "Docker", "Python"],
        logoText: "M",
        description: "Accelerate development velocity and infrastructure health by designing stable Continuous Delivery tooling for Azure enterprise operations.",
        requirements: [
            "Experience building Infrastructure-as-Code using Terraform, Pulumi, or CloudFormation.",
            "Proficient in scripting languages (Bash, Python) and container virtualization.",
            "Azure certifications (AZ-104 or AZ-305/400) are a strong plus."
        ],
        responsibilities: [
            "Build automated CI/CD deployment configurations via GitHub Actions.",
            "Monitor cloud workloads, coordinate security remediation strategies, and trim cost redundancies.",
            "Maintain operational runbooks and respond to system reliability alerts."
        ]
    },
    {
        id: 4,
        title: "Systems Engineer (NQT Track)",
        company: "TCS",
        location: "Bangalore",
        salary: "₹3,60,000 - ₹7,00,000",
        type: "Full-time",
        tags: ["Java", "SQL", "HTML5", "Spring Boot"],
        logoText: "T",
        description: "Begin your engineering journey in our enterprise consulting services. Get exposed to real-world cloud migrations and big data solutions.",
        requirements: [
            "Bachelor's degree in CS, IT, or Allied Engineering (2025/2026 batches).",
            "Familiarity with core Java concepts, database querying, and data structures.",
            "Good verbal reasoning and command-line operating basics."
        ],
        responsibilities: [
            "Assist in writing code patches and resolving user-reported software exceptions.",
            "Execute system migration checklists and draft functional technical notes.",
            "Participate in agile sprint assemblies and cross-training."
        ]
    },
    {
        id: 5,
        title: "Associate Software Developer",
        company: "Infosys",
        location: "Bangalore",
        salary: "₹4,00,000 - ₹6,50,000",
        type: "Full-time",
        tags: ["JavaScript", "Node.js", "MySQL"],
        logoText: "I",
        description: "Work inside our customer-centric delivery centers designing enterprise workflow modules and supporting REST integration projects.",
        requirements: [
            "B.E./B.Tech/M.C.A. with aggregate marks above 60% with no active backlogs.",
            "Basic understanding of MVC architectures, REST APIs, and database normalization.",
            "Excellent team presentation and collaboration skills."
        ],
        responsibilities: [
            "Construct and test logic endpoints using Node.js and Express.",
            "Deploy schema migrations on staging SQL instances.",
            "Document code structures and API contracts in Swagger/Postman format."
        ]
    },
    {
        id: 6,
        title: "Machine Learning Intern",
        company: "Netflix",
        location: "San Francisco",
        salary: "$9,00,000 / year",
        type: "Internship",
        tags: ["PyTorch", "NLP", "Python", "SQL"],
        logoText: "N",
        description: "Work with the personalization algorithms team to optimize content recommendation grids based on multi-modal viewer engagement.",
        requirements: [
            "Currently pursuing a MS or Ph.D. in Computer Science with focus on ML/NLP/CV.",
            "Strong programming skills in Python and machine learning toolkits (PyTorch, TensorFlow, Jax).",
            "Published research papers at major AI conferences (NeurIPS, ICML, CVPR) are highly valued."
        ],
        responsibilities: [
            "Explore novel algorithmic training tricks for sparse sequence transformers.",
            "Design offline scoring algorithms and run A/B testing simulators.",
            "Write clean pipelines feeding features into the recommendation framework."
        ]
    },
    {
        id: 7,
        title: "Product Design Associate",
        company: "Uber",
        location: "London",
        salary: "£65,000 - £85,000",
        type: "Hybrid",
        tags: ["Figma", "UI/UX", "Prototyping"],
        logoText: "U",
        description: "Re-imagine global logistics interfaces and driver dispatch controls. Work closely with researchers to bridge usability gaps across global markets.",
        requirements: [
            "Portfolio showing highly complex systems design and solid typography principles.",
            "Fluency with modern design kits (Figma, Framer) and design token variables.",
            "Empathy-led designer comfortable validating assumptions via user tests."
        ],
        responsibilities: [
            "Design responsive layouts, wireframes, and prototype user experiences.",
            "Maintain consistency with Uber's global design system components.",
            "Present design proposals to senior product executives."
        ]
    },
    {
        id: 8,
        title: "Graduate Consultant (ELITE Track)",
        company: "Wipro",
        location: "Bangalore",
        salary: "₹3,50,000 - ₹6,00,000",
        type: "Full-time",
        tags: ["C#", ".NET", "SQL Server"],
        logoText: "W",
        description: "Gain domain knowledge in fintech, retail, or healthcare. Support cloud deployment, web interfaces, and enterprise server APIs.",
        requirements: [
            "Graduates in CS, IT, ECE, or related science streams.",
            "Fundamentals of Object-Oriented Programming (OOP) and SQL query creation.",
            "Logical reasoning and structured troubleshooting aptitude."
        ],
        responsibilities: [
            "Implement bug fixes in enterprise ASP.NET applications.",
            "Validate QA testing scripts and document system behaviors.",
            "Coordinate with offshore team leads during client sync meetings."
        ]
    }
];

const dsaRoadmapData = [
    {
        id: "arrays",
        title: "Arrays & Dynamic Arrays",
        difficulty: "Easy",
        summary: "The building block of DSA. Understand contiguous memory layout, pointer math, and sliding window filters.",
        syllabus: [
            "Contiguous memory layouts and resizing vectors.",
            "Two Pointers & Sliding Window techniques.",
            "Prefix Sums & Kadane's Algorithm."
        ],
        questions: [
            { name: "Two Sum (LeetCode 1)", url: "https://leetcode.com/problems/two-sum/" },
            { name: "Maximum Subarray / Kadane's (LeetCode 53)", url: "https://leetcode.com/problems/maximum-subarray/" },
            { name: "Container With Most Water (LeetCode 11)", url: "https://leetcode.com/problems/container-with-most-water/" }
        ],
        code: `// Sliding Window Example: Find maximum sum subarray of size K
int maxSubarraySum(vector<int>& arr, int k) {
    int max_sum = 0, window_sum = 0;
    for (int i = 0; i < k; i++) window_sum += arr[i];
    max_sum = window_sum;
    for (int i = k; i < arr.size(); i++) {
        window_sum += arr[i] - arr[i - k];
        max_sum = max(max_sum, window_sum);
    }
    return max_sum;
}`,
        resources: "https://www.geeksforgeeks.org/array-data-structure/"
    },
    {
        id: "strings",
        title: "Strings & String Manipulation",
        difficulty: "Easy",
        summary: "Handling immutable vs mutable structures, palindromes, substring searches, and anagram hashing.",
        syllabus: [
            "ASCII representation and character frequency maps.",
            "Substring searches & Rabin-Karp / KMP algorithms.",
            "Anagram detection and sorting heuristics."
        ],
        questions: [
            { name: "Valid Anagram (LeetCode 242)", url: "https://leetcode.com/problems/valid-anagram/" },
            { name: "Longest Substring Without Repeating Characters (LeetCode 3)", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
            { name: "Group Anagrams (LeetCode 49)", url: "https://leetcode.com/problems/group-anagrams/" }
        ],
        code: `// Check if two strings are Anagrams
bool isAnagram(string s, string t) {
    if (s.length() != t.length()) return false;
    int counts[26] = {0};
    for (int i = 0; i < s.length(); i++) {
        counts[s[i] - 'a']++;
        counts[t[i] - 'a']--;
    }
    for (int i = 0; i < 26; i++) {
        if (counts[i] != 0) return false;
    }
    return true;
}`,
        resources: "https://www.geeksforgeeks.org/string-data-structure/"
    },
    {
        id: "linkedlists",
        title: "Linked Lists",
        difficulty: "Medium",
        summary: "Managing node allocations, list reversals, Floyd's Cycle detection, and complex pointer rewiring.",
        syllabus: [
            "Singly vs Doubly Linked Lists.",
            "Slow & Fast Pointers (Tortoise & Hare).",
            "In-place Reversals and merging techniques."
        ],
        questions: [
            { name: "Reverse a Linked List (LeetCode 206)", url: "https://leetcode.com/problems/reverse-linked-list/" },
            { name: "Linked List Cycle Detection (LeetCode 141)", url: "https://leetcode.com/problems/linked-list-cycle/" },
            { name: "Merge Two Sorted Lists (LeetCode 21)", url: "https://leetcode.com/problems/merge-two-sorted-lists/" }
        ],
        code: `// Reverse Singly Linked List In-Place
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
        resources: "https://visualgo.net/en/list"
    },
    {
        id: "trees",
        title: "Trees & Binary Search Trees (BST)",
        difficulty: "Medium",
        summary: "Hierarchical data modeling. Master Depth-First (DFS) and Breadth-First (BFS) tree traversals.",
        syllabus: [
            "Binary Tree properties and height validation.",
            "Inorder, Preorder, and Postorder traversals.",
            "Binary Search Tree insertion, deletion, and balancing concepts."
        ],
        questions: [
            { name: "Maximum Depth of Binary Tree (LeetCode 104)", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
            { name: "Invert Binary Tree (LeetCode 226)", url: "https://leetcode.com/problems/invert-binary-tree/" },
            { name: "Binary Tree Level Order Traversal (LeetCode 102)", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" }
        ],
        code: `// BFS - Level Order Traversal using Queue
vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        for (int i = 0; i < sz; i++) {
            TreeNode* curr = q.front(); q.pop();
            level.push_back(curr->val);
            if (curr->left) q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        res.push_back(level);
    }
    return res;
}`,
        resources: "https://www.geeksforgeeks.org/binary-tree-data-structure/"
    },
    {
        id: "graphs",
        title: "Graphs & Search Algorithms",
        difficulty: "Hard",
        summary: "Representing adjacency configurations. Solve complex cycle searches, shortest paths, and island counts.",
        syllabus: [
            "Adjacency Lists vs Matrix models.",
            "Breadth-First (BFS) & Depth-First Search (DFS) on Graphs.",
            "Dijkstra's Shortest Path & Topological Sorting (Kahn's algorithm)."
        ],
        questions: [
            { name: "Number of Islands (LeetCode 200)", url: "https://leetcode.com/problems/number-of-islands/" },
            { name: "Clone Graph (LeetCode 133)", url: "https://leetcode.com/problems/clone-graph/" },
            { name: "Course Schedule / Cycle Search (LeetCode 207)", url: "https://leetcode.com/problems/course-schedule/" }
        ],
        code: `// DFS to count islands in a grid matrix
void dfs(vector<vector<char>>& grid, int r, int c) {
    int nr = grid.size(), nc = grid[0].size();
    if (r < 0 || c < 0 || r >= nr || c >= nc || grid[r][c] == '0') return;
    grid[r][c] = '0'; // mark as visited
    dfs(grid, r - 1, c);
    dfs(grid, r + 1, c);
    dfs(grid, r, c - 1);
    dfs(grid, r, c + 1);
}`,
        resources: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/"
    },
    {
        id: "dp",
        title: "Dynamic Programming",
        difficulty: "Hard",
        summary: "Optimizing recursions by identifying overlapping subproblems. Master memoization (top-down) and tabulation (bottom-up).",
        syllabus: [
            "Fibonacci-type and 1D memoization templates.",
            "Knapsack (0/1) and Matrix Grid paths.",
            "Longest Common Subsequence (LCS) and Edit Distance."
        ],
        questions: [
            { name: "Climbing Stairs (LeetCode 70)", url: "https://leetcode.com/problems/climbing-stairs/" },
            { name: "Coin Change (LeetCode 322)", url: "https://leetcode.com/problems/coin-change/" },
            { name: "Longest Common Subsequence (LeetCode 1143)", url: "https://leetcode.com/problems/longest-common-subsequence/" }
        ],
        code: `// Coin Change: Bottom-up Tabulation
int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (i - coin >= 0) {
                dp[i] = min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
        resources: "https://www.geeksforgeeks.org/dynamic-programming/"
    }
];

const hrPrepData = [
    {
        question: "Tell me about yourself.",
        tips: "Use the Present-Past-Future formula. Talk about your current role/studies, key technical milestones, and why you are excited about this specific opportunity.",
        starAnswer: {
            situation: "I am a graduating computer science student with a core focus on frontend engineering and modular backend systems.",
            task: "During my academic projects, I realized I wanted to build production-grade web systems rather than just standard school assignments.",
            action: "I worked as an engineering intern at Tech Solutions where I rebuilt their telemetry dashboard using React and custom CSS variables, streamlining rendering lags by 30%.",
            result: "This interface was deployed for internal developer diagnostics, and I am excited to apply these optimization skills to this development role."
        }
    },
    {
        question: "Why do you want to join our company?",
        tips: "Do not give a generic answer. Showcase that you researched their core products, their business models, and how your personal developer aspirations align with their engineering growth.",
        starAnswer: {
            situation: "I have been following how your cloud team handles real-time scaling for digital transactions.",
            task: "I have always aimed to engineer microservices that withstand massive surge spikes without dropping database writes.",
            action: "I studied your open-source cloud architectures, built a mock scale replica utilizing Docker containers locally, and analyzed throughput bottlenecks.",
            result: "Joining this team gives me the opportunity to contribute directly to the production environment that serves millions of clients daily."
        }
    },
    {
        question: "Describe a challenging project and how you resolved conflicts.",
        tips: "Avoid complaining. Emphasize standard communication, objective tradeoffs (perf vs time), and standard resolution mechanisms.",
        starAnswer: {
            situation: "During our graduation project, the team disagreed on database selections. Half wanted MongoDB (fast startup) and half wanted PostgreSQL (strict schema compliance).",
            task: "As the system lead, I needed to make an objective choice that satisfied the timeline and the scalability needs of our API layer.",
            action: "I set up a benchmark suite checking write speeds and schema validation. I scheduled a peer-review session where I presented the empirical data.",
            result: "We objectively decided to use PostgreSQL due to relational data dependencies, which avoided design arguments and helped us submit the project two weeks ahead of schedule."
        }
    },
    {
        question: "What are your strengths and weaknesses?",
        tips: "Strengths should be backed by a short fact. Weakness must be an authentic professional skill you are actively improving (e.g. public speaking, delegating task weights).",
        starAnswer: {
            situation: "My strength is analytical troubleshooting under pressure. My primary weakness is a tendency to dive too deep into refactoring early code blocks.",
            task: "I noticed that spending too much time optimizing early components can impact the deadline of the broader project prototype.",
            action: "To combat this, I started setting strict 'functional milestones' first, postponing micro-optimizations until the entire software loop runs successfully.",
            result: "This structured discipline helped me balance code quality and deliverable targets during my last backend internship."
        }
    }
];

const pastPapersData = [
    {
        id: 1,
        title: "Google Software Developer Exam Pattern & Sample Paper",
        source: "https://careers.google.com/",
        fileSize: "2.4 MB",
        type: "PDF",
        tags: ["Google", "DSA", "System Design"]
    },
    {
        id: 2,
        title: "Microsoft Codility Entrance Exam Pattern 2025",
        source: "https://careers.microsoft.com/",
        fileSize: "1.8 MB",
        type: "PDF",
        tags: ["Microsoft", "Codility", "Algorithms"]
    },
    {
        id: 3,
        title: "TCS National Qualifier Test (NQT) Full Syllabus & Mock",
        source: "https://www.tcs.com/careers",
        fileSize: "4.1 MB",
        type: "PDF",
        tags: ["TCS", "Aptitude", "Coding"]
    },
    {
        id: 4,
        title: "Infosys Certification Prep Mock and Interview Questions",
        source: "https://www.infosys.com/careers.html",
        fileSize: "3.5 MB",
        type: "PDF",
        tags: ["Infosys", "DBMS", "Java", "OOPs"]
    },
    {
        id: 5,
        title: "Dynamic Programming Classic Problems & Solutions Cheat Sheet",
        source: "https://ocw.mit.edu/",
        fileSize: "1.2 MB",
        type: "PDF",
        tags: ["DP", "Cheat Sheet", "DSA"]
    },
    {
        id: 6,
        title: "System Design Cheat Sheet - Fundamentals to Scale",
        source: "https://github.com/donnemartin/system-design-primer",
        fileSize: "5.6 MB",
        type: "PDF",
        tags: ["System Design", "Scalability", "Notes"]
    }
];

const companiesData = [
    {
        name: "Google",
        eligibility: "B.E. / B.Tech / M.Tech / MCA or equivalent with strong core coding skills. No absolute GPA cutoff, but standard 7.5+ is recommended.",
        syllabus: "Heavy emphasis on Data Structures & Algorithms (Trees, Graphs, DP, Heaps). Good system design skills (for L4+ roles).",
        rounds: [
            { title: "Online Coding Assessment (OA)", desc: "2 complex algorithmic challenges on a timed custom editor (90 minutes)." },
            { title: "Technical Interview 1 (DSA)", desc: "Deep dive into graphs, arrays, or sorting algorithms. Expect optimization suggestions." },
            { title: "Technical Interview 2 (DSA)", desc: "Dynamic programming or tree design scenarios with code complexity (Big O) validation." },
            { title: "Googleyness & Leadership", desc: "Behavioral interview checking team synergy, conflict management, and ethical engineering decisions." }
        ]
    },
    {
        name: "Microsoft",
        eligibility: "B.Tech / M.Tech in CS/IT or related streams. Minimal CGPA requirement of 7.0/10.0 without active backlogs.",
        syllabus: "DSA (Linked Lists, Binary Trees, Strings), Systems programming concepts (Concurrency, Memory structures), and OOPs.",
        rounds: [
            { title: "Online Coding Round", desc: "3 coding questions hosted on Codility platform testing edge cases (120 minutes)." },
            { title: "Technical Round 1", desc: "Design systems or optimize binary search tree operations. Hand-written code verification." },
            { title: "Technical Round 2", desc: "Concurrency, OS concepts (threads, semaphores), and system scaling questions." },
            { title: "AA Round (As-Appropriate)", desc: "Final validation checking design depth, problem-solving passion, and cultural alignment." }
        ]
    },
    {
        name: "Amazon",
        eligibility: "Bachelor's / Master's degree in Engineering with solid CS fundamentals. 65% aggregate score standard constraint.",
        syllabus: "Data Structures (Hashing, Arrays, Trees, Queues) and Microsoft/Amazon Leadership Principles (customer obsession, ownership).",
        rounds: [
            { title: "Online Assessment (OA)", desc: "2 coding questions, followed by a simulated work scenario test and logic reasoning." },
            { title: "Technical Interview 1", desc: "Code implementation of medium-level algorithms. Be prepared to explain execution traces." },
            { title: "Technical Interview 2", desc: "System design basics (e.g., design TinyURL or a parking lot) alongside OOP structures." },
            { title: "Bar Raiser Interview", desc: "Stress-testing your technical capability and leadership principles integration." }
        ]
    },
    {
        name: "TCS",
        eligibility: "B.E / B.Tech / M.E / M.Tech / MCA / M.Sc with 60% standard throughout school and college aggregates.",
        syllabus: "Quantitative Aptitude, Verbal ability, Reasoning, and foundation coding (loops, functions, arrays, recursion).",
        rounds: [
            { title: "TCS NQT National Exam", desc: "Part A (Foundation: Cognitive & Math), Part B (Advanced: Technical coding & CS basics)." },
            { title: "Technical Interview", desc: "Discussion of resume projects, DBMS queries (joins, indexes), and basic coding logic." },
            { title: "Managerial & HR Interview", desc: "Behavioral check, background checks, willingness to relocate, and salary policies." }
        ]
    },
    {
        name: "Infosys",
        eligibility: "B.E / B.Tech / M.E / M.Tech / MCA or related branches. 60% minimum aggregate grade requirement.",
        syllabus: "Database Management (DBMS), Object Oriented Systems, basics of programming languages (Java, Python, or C++).",
        rounds: [
            { title: "Infosys Certification Exam", desc: "Objective questions on DBMS, Java/Python, and 2 algorithms problems." },
            { title: "Technical Interview", desc: "Review of certifications, project implementations, and core OOP fundamentals." },
            { title: "HR Interview", desc: "Standard discussion about background details, aspirations, and relocation conditions." }
        ]
    }
];

// Recommended Tutors Dataset
const tutorsData = [
    {
        name: "Striver (takeUforward)",
        avatarText: "S",
        channel: "takeUforward YouTube",
        focus: "DSA A2Z Roadmap, Core Sheets",
        summary: "Famous for the 'Striver's A2Z Sheet'. Provides high-quality animations and visual breakdowns of arrays, graphs, trees, and dynamic programming.",
        url: "https://takeuforward.org/strivers-a2z-dsa-course/"
    },
    {
        name: "NeetCode",
        avatarText: "N",
        channel: "NeetCode.io",
        focus: "LeetCode Patterns, FAANG Guides",
        summary: "Renowned for coding visualizers and solving the Blind 75 / NeetCode 150 lists. Ideal for mastering patterns like sliding window and tree traversals.",
        url: "https://neetcode.io/"
    },
    {
        name: "Abdul Bari",
        avatarText: "A",
        channel: "Abdul Bari YouTube Channel",
        focus: "Core Algorithm Theory, Big O Math",
        summary: "The master of academic algorithms. Known for step-by-step whiteboard derivations of Divide & Conquer, Greedy method, and Dynamic Programming.",
        url: "https://www.youtube.com/@abdul_bari"
    },
    {
        name: "Love Babbar (CodeHelp)",
        avatarText: "L",
        channel: "CodeHelp - Love Babbar",
        focus: "Full-Stack Web Dev & Placement Core",
        summary: "Highly structured DSA course for university graduates. Focuses on base arrays, recursion structures, systems OOPs, and placement mock exams.",
        url: "https://www.youtube.com/@CodeHelp"
    },
    {
        name: "Kunal Kushwaha",
        avatarText: "K",
        channel: "Kunal Kushwaha Channel",
        focus: "Git, Java, DevOps & System Design",
        summary: "Offers excellent tutorials on Java, Git, Docker, and DevOps methodologies, with clear, student-friendly visual diagrams.",
        url: "https://www.youtube.com/@KunalKushwaha"
    },
    {
        name: "Alex Xu (ByteByteGo)",
        avatarText: "B",
        channel: "ByteByteGo & System Design Primer",
        focus: "System Design, Microservices, Scale",
        summary: "The ultimate reference guide for scaling databases, caching systems, message brokers, and designing premium backend architectures.",
        url: "https://bytebytego.com/"
    }
];

// Interactive Mock Test Papers Database
const mockTestsData = [
    {
        id: "dsa-basic",
        title: "DSA Foundation Mock Challenge",
        duration: "60 minutes",
        questionsCount: 2,
        difficulty: "Easy-Medium",
        description: "Test your skills on dynamic arrays, character frequencies, sliding windows, and integer search systems.",
        questions: [
            {
                title: "1. Maximum Sum Subarray of Size K",
                description: "Given an array of positive integers and a positive number 'K', find the maximum sum of any contiguous subarray of size 'K'.",
                input: "arr = [2, 1, 5, 1, 3, 2], k = 3",
                output: "9 (Subarray [5, 1, 3] gives maximum sum)",
                cppSolution: `int maxSubarraySum(const vector<int>& arr, int k) {
    int max_sum = 0, window_sum = 0;
    for (int i = 0; i < k; i++) window_sum += arr[i];
    max_sum = window_sum;
    for (int i = k; i < arr.size(); i++) {
        window_sum += arr[i] - arr[i - k];
        max_sum = max(max_sum, window_sum);
    }
    return max_sum;
}`,
                pySolution: `def max_subarray_sum(arr, k):
    if len(arr) < k:
        return 0
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum`,
                complexity: "Time Complexity: O(N) since we run a single pass through the array. Space Complexity: O(1) auxiliary space."
            },
            {
                title: "2. Two Sum - Sorted Input Array",
                description: "Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.",
                input: "numbers = [2, 7, 11, 15], target = 9",
                output: "[1, 2] (numbers[0] + numbers[1] == 9)",
                cppSolution: `vector<int> twoSum(vector<int>& numbers, int target) {
    int left = 0, right = numbers.size() - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) return {left + 1, right + 1};
        else if (sum < target) left++;
        else right--;
    }
    return {};
}`,
                pySolution: `def twoSum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        curr_sum = numbers[left] + numbers[right]
        if curr_sum == target:
            return [left + 1, right + 1]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
    return []`,
                complexity: "Time Complexity: O(N) using two pointer convergence. Space Complexity: O(1) as pointer indices are handled locally."
            }
        ]
    },
    {
        id: "faang-advanced",
        title: "FAANG Advanced Coding Assessment",
        duration: "90 minutes",
        questionsCount: 2,
        difficulty: "Hard",
        description: "Covers grid algorithms, BFS island traversals, memoized recursions, and bottom-up tabulation maps.",
        questions: [
            {
                title: "1. Number of Islands (Grid BFS/DFS)",
                description: "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
                input: "grid = [\n  ['1','1','0','0','0'],\n  ['1','1','0','0','0'],\n  ['0','0','1','0','0'],\n  ['0','0','0','1','1']\n]",
                output: "3 (Three distinct landmass components)",
                cppSolution: `void dfs(vector<vector<char>>& grid, int r, int c) {
    if (r < 0 || c < 0 || r >= grid.size() || c >= grid[0].size() || grid[r][c] == '0') return;
    grid[r][c] = '0'; // Mark visited
    dfs(grid, r - 1, c);
    dfs(grid, r + 1, c);
    dfs(grid, r, c - 1);
    dfs(grid, r, c + 1);
}

int numIslands(vector<vector<char>>& grid) {
    if (grid.empty()) return 0;
    int count = 0;
    for (int r = 0; r < grid.size(); r++) {
        for (int c = 0; c < grid[0].size(); c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }
    return count;
}`,
                pySolution: `def numIslands(grid):
    if not grid:
        return 0
    count = 0
    rows, cols = len(grid), len(grid[0])
    
    def dfs(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] == '0':
            return
        grid[r][c] = '0' # Mark visited
        dfs(r - 1, c)
        dfs(r + 1, c)
        dfs(r, c - 1)
        dfs(r, c + 1)
        
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
                complexity: "Time Complexity: O(M x N) where M is rows and N is columns. Space Complexity: O(M x N) recursive stack depth."
            },
            {
                title: "2. Coin Change (DP Tabulation)",
                description: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount.",
                input: "coins = [1, 2, 5], amount = 11",
                output: "3 (11 = 5 + 5 + 1)",
                cppSolution: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (i - coin >= 0) {
                dp[i] = min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
                pySolution: `def coinChange(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for coin in coins:
            if i - coin >= 0:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] <= amount else -1`,
                complexity: "Time Complexity: O(Amount x len(Coins)). Space Complexity: O(Amount) for dynamic table storage."
            }
        ]
    }
];

// App State Management
let currentView = "dashboard";
let selectedRoadmapNode = dsaRoadmapData[0];
let selectedCompany = companiesData[0];
let searchKeyword = "";
let filterJobType = "";
let filterJobLoc = "";
let paperSearchKeyword = "";

// Auth state
let currentUser = null;

// Theme state
let isLightTheme = false;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initAuth();
    setupNavigation();
    setupFilters();
    renderAllViewContents();
    
    // Default select first DSA Roadmap Node
    selectRoadmapNode("arrays");
    // Default select first Company Prep
    selectCompanyGuide("Google");
});

// Theme Logic
function initTheme() {
    try {
        const storedTheme = localStorage.getItem("careersprint_light_theme");
        isLightTheme = storedTheme === "true";
        applyTheme();
    } catch(e) {
        isLightTheme = false;
    }
    
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            isLightTheme = !isLightTheme;
            try {
                localStorage.setItem("careersprint_light_theme", isLightTheme.toString());
            } catch(e) {}
            applyTheme();
        });
    }
}

function applyTheme() {
    const btn = document.getElementById("theme-toggle");
    if (isLightTheme) {
        document.body.classList.add("light-theme");
        if (btn) {
            btn.innerHTML = `<i class="fa-solid fa-sun"></i> <span>Light Mode</span>`;
        }
    } else {
        document.body.classList.remove("light-theme");
        if (btn) {
            btn.innerHTML = `<i class="fa-solid fa-moon"></i> <span>Dark Mode</span>`;
        }
    }
}

// Authentication Logic
function initAuth() {
    try {
        const storedUser = localStorage.getItem("careersprint_auth_user");
        if (storedUser) {
            currentUser = JSON.parse(storedUser);
        }
    } catch(e) {
        currentUser = null;
    }
    renderAuthUI();
}

function renderAuthUI() {
    const footer = document.getElementById("sidebar-footer");
    if (!footer) return;
    
    if (currentUser) {
        // Logged In
        footer.innerHTML = `
            <div class="profile-card" style="margin-bottom: 0.5rem;">
                <div class="profile-avatar">${currentUser.username.substring(0, 1).toUpperCase()}</div>
                <div class="profile-info">
                    <h4>${currentUser.username}</h4>
                    <p>${currentUser.email}</p>
                </div>
            </div>
            <button class="auth-btn auth-btn-logout" onclick="handleLogout()">
                <i class="fa-solid fa-right-from-bracket"></i> Logout
            </button>
        `;
    } else {
        // Guest
        footer.innerHTML = `
            <div class="auth-buttons-container">
                <button class="auth-btn auth-btn-login" onclick="openAuthModal('login')">
                    <i class="fa-solid fa-right-to-bracket"></i> Login
                </button>
                <button class="auth-btn auth-btn-signup" onclick="openAuthModal('signup')">
                    <i class="fa-solid fa-user-plus"></i> Sign Up
                </button>
            </div>
        `;
    }
}

function openAuthModal(mode) {
    const modal = document.getElementById("auth-modal");
    const title = document.getElementById("auth-modal-title");
    const submitBtn = document.getElementById("auth-submit-btn");
    const usernameGroup = document.getElementById("auth-username-group");
    const usernameInput = document.getElementById("auth-username");
    const actionInput = document.getElementById("auth-action-type");
    const toggleLink = document.getElementById("auth-toggle-link");
    
    modal.style.display = "flex";
    actionInput.value = mode;
    
    if (mode === "signup") {
        title.textContent = "Create Account";
        submitBtn.textContent = "Sign Up";
        usernameGroup.style.display = "block";
        usernameInput.setAttribute("required", "required");
        toggleLink.textContent = "Already have an account? Sign In";
    } else {
        title.textContent = "Sign In";
        submitBtn.textContent = "Login";
        usernameGroup.style.display = "none";
        usernameInput.removeAttribute("required");
        toggleLink.textContent = "Don't have an account? Sign Up";
    }
}

// Global Modal Closes
function closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) modal.style.display = "none";
}

function toggleAuthAction(event) {
    event.preventDefault();
    const actionInput = document.getElementById("auth-action-type");
    const currentMode = actionInput.value;
    openAuthModal(currentMode === "login" ? "signup" : "login");
}

function handleAuthSubmit(event) {
    event.preventDefault();
    
    const action = document.getElementById("auth-action-type").value;
    const email = document.getElementById("auth-email").value;
    const password = document.getElementById("auth-password").value;
    let username = "";
    
    if (action === "signup") {
        username = document.getElementById("auth-username").value;
        if (username.length < 3) {
            showToast("Signup Error", "Username must be at least 3 characters.", true);
            return;
        }
    } else {
        username = email.split('@')[0];
    }
    
    if (password.length < 4) {
        showToast("Auth Error", "Password must be at least 4 characters.", true);
        return;
    }
    
    currentUser = { email, username };
    try {
        localStorage.setItem("careersprint_auth_user", JSON.stringify(currentUser));
    } catch(e) {}
    
    closeAuthModal();
    renderAuthUI();
    showToast(
        action === "signup" ? "Account Created! 🎉" : "Welcome Back! 👋", 
        `Logged in successfully as ${username}.`, 
        false
    );
    
    document.getElementById("auth-form").reset();
}

function handleLogout() {
    currentUser = null;
    try {
        localStorage.removeItem("careersprint_auth_user");
    } catch(e) {}
    renderAuthUI();
    showToast("Logged Out", "You have successfully signed out.", false);
}

// Navigation Routines
function setupNavigation() {
    const navItems = document.querySelectorAll(".sidebar .nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            const viewName = item.getAttribute("data-view");
            navigateToView(viewName);
        });
    });

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) {
        const matchedItem = document.querySelector(`.sidebar .nav-item[data-view="${initialHash}"]`);
        if (matchedItem) {
            navItems.forEach(i => i.classList.remove("active"));
            matchedItem.classList.add("active");
            navigateToView(initialHash);
        }
    }
}

function navigateToView(viewName) {
    currentView = viewName;
    window.location.hash = viewName;
    
    const views = document.querySelectorAll(".view-section");
    views.forEach(view => view.classList.remove("active"));
    
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) targetView.classList.add("active");
    
    const headerTitle = document.getElementById("header-title");
    const headerSub = document.getElementById("header-subtitle");
    
    switch(viewName) {
        case "dashboard":
            headerTitle.textContent = "Welcome to CareerSprint";
            headerSub.textContent = "Your gateway to dream jobs and rigorous technical interview prep.";
            break;
        case "jobs":
            headerTitle.textContent = "Explore Job Opportunities";
            headerSub.textContent = "Find software engineering, design, and analyst roles tailored for you.";
            break;
        case "roadmap":
            headerTitle.textContent = "DSA Preparation Roadmap";
            headerSub.textContent = "Step-by-step path to master data structures and algorithms with code templates.";
            break;
        case "prep":
            headerTitle.textContent = "Preparation Resource Hub";
            headerSub.textContent = "Unlock study notes, standard past papers, and interactive HR questions.";
            break;
        case "companies":
            headerTitle.textContent = "Company Interview Patterns";
            headerSub.textContent = "Get the exact syllabus, eligibility rules, and selection rounds of top firms.";
            break;
    }

    renderAllViewContents();
}

// Search & Filter Bindings
function setupFilters() {
    const jobSearch = document.getElementById("job-search");
    const filterType = document.getElementById("filter-type");
    const filterLoc = document.getElementById("filter-location");
    const paperSearch = document.getElementById("paper-search");
    
    if (jobSearch) {
        jobSearch.addEventListener("input", (e) => {
            searchKeyword = e.target.value.toLowerCase();
            renderJobs();
        });
    }
    
    if (filterType) {
        filterType.addEventListener("change", (e) => {
            filterJobType = e.target.value;
            renderJobs();
        });
    }
    
    if (filterLoc) {
        filterLoc.addEventListener("change", (e) => {
            filterJobLoc = e.target.value;
            renderJobs();
        });
    }

    if (paperSearch) {
        paperSearch.addEventListener("input", (e) => {
            paperSearchKeyword = e.target.value.toLowerCase();
            renderPastPapers();
        });
    }

    const tabBtns = document.querySelectorAll("#prep-view .tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const tabId = btn.getAttribute("data-tab");
            const tabContents = document.querySelectorAll("#prep-view .tab-content");
            tabContents.forEach(content => content.classList.remove("active"));
            
            const targetContent = document.getElementById(`${tabId}-tab`);
            if (targetContent) targetContent.classList.add("active");
        });
    });
}

// Global View Render Dispatcher
function renderAllViewContents() {
    updateDashboardStats();
    
    if (currentView === "dashboard") {
        renderDashboardJobs();
        renderDashboardRoadmap();
    } else if (currentView === "jobs") {
        renderJobs();
    } else if (currentView === "roadmap") {
        renderRoadmapFlow();
        renderRoadmapDetails();
    } else if (currentView === "prep") {
        renderDsaTheory();
        renderHRFaq();
        renderPastPapers();
        renderMockTests();
        renderTutors();
    } else if (currentView === "companies") {
        renderCompanyGuides();
    }
}

// Stats & Dashboard Logic
function updateDashboardStats() {
    const jobsCountEl = document.getElementById("stat-jobs-count");
    if (jobsCountEl) jobsCountEl.textContent = jobsData.length;
    
    const completed = getCompletedNodes();
    const progress = Math.round((completed.length / dsaRoadmapData.length) * 100);
    const progressEl = document.getElementById("stat-roadmap-progress");
    if (progressEl) progressEl.textContent = `${progress}%`;
    
    const notesCountEl = document.getElementById("stat-notes-count");
    if (notesCountEl) notesCountEl.textContent = pastPapersData.length;
}

function getCompletedNodes() {
    try {
        const stored = localStorage.getItem("careersprint_completed_nodes");
        return stored ? JSON.parse(stored) : [];
    } catch(e) {
        return [];
    }
}

function renderDashboardJobs() {
    const container = document.getElementById("dashboard-jobs-list");
    if (!container) return;
    
    const sampleJobs = jobsData.slice(0, 3);
    container.innerHTML = sampleJobs.map(job => `
        <div class="dash-item">
            <div class="dash-item-info">
                <h4>${job.title}</h4>
                <p>${job.company} &bull; ${job.location} &bull; ${job.salary}</p>
            </div>
            <button class="btn btn-primary" onclick="openJobModal(${job.id})">Apply</button>
        </div>
    `).join("");
}

function renderDashboardRoadmap() {
    const container = document.getElementById("dashboard-roadmap-quick");
    if (!container) return;
    
    const completedList = getCompletedNodes();
    const sampleNodes = dsaRoadmapData.slice(0, 3);
    
    container.innerHTML = sampleNodes.map(node => {
        const isDone = completedList.includes(node.id);
        return `
            <div class="dash-item">
                <div class="dash-item-info">
                    <h4>${node.title}</h4>
                    <p>Difficulty: <span style="color: ${node.difficulty === 'Easy' ? 'var(--color-success)' : node.difficulty === 'Medium' ? 'var(--color-warning)' : 'var(--color-accent)'}">${node.difficulty}</span></p>
                </div>
                <div class="node-checkbox ${isDone ? 'completed' : ''}" onclick="toggleRoadmapCompleteDirect('${node.id}', event)">
                    <i class="fa-solid fa-check"></i>
                </div>
            </div>
        `;
    }).join("") + `
        <button class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" onclick="navigateToView('roadmap')">
            Open Roadmap Flow <i class="fa-solid fa-arrow-right"></i>
        </button>
    `;
}

// Jobs Grid Rendering
function renderJobs() {
    const container = document.getElementById("jobs-listings-container");
    if (!container) return;
    
    const filteredJobs = jobsData.filter(job => {
        const matchesKeyword = job.title.toLowerCase().includes(searchKeyword) ||
                               job.company.toLowerCase().includes(searchKeyword) ||
                               job.tags.some(t => t.toLowerCase().includes(searchKeyword));
        const matchesType = filterJobType === "" || job.type === filterJobType;
        const matchesLoc = filterJobLoc === "" || job.location === filterJobLoc;
        
        return matchesKeyword && matchesType && matchesLoc;
    });
    
    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0; color: var(--text-secondary);">
                <i class="fa-solid fa-hourglass-empty" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-muted);"></i>
                <h3>No jobs found</h3>
                <p>Try resetting filters or changing your keywords.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredJobs.map(job => `
        <div class="glass-card job-card">
            <div>
                <div class="job-card-header">
                    <div class="company-logo">${job.logoText}</div>
                    <span class="tag ${job.type === 'Remote' ? 'secondary' : 'primary'}">${job.type}</span>
                </div>
                <div class="job-title">${job.title}</div>
                <div class="job-company">${job.company}</div>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0.5rem 0 1rem; line-height: 1.5;">
                    ${job.description.substring(0, 100)}...
                </p>
                <div class="job-tags">
                    ${job.tags.map(t => `<span class="tag">${t}</span>`).join("")}
                </div>
            </div>
            <div class="job-salary-loc">
                <div>
                    <div><i class="fa-solid fa-location-dot"></i> ${job.location}</div>
                    <div style="font-weight: 700; margin-top: 0.25rem; color: var(--text-primary);">${job.salary}</div>
                </div>
                <button class="btn btn-primary" onclick="openJobModal(${job.id})">Details & Apply</button>
            </div>
        </div>
    `).join("");
}

// DSA Roadmap View Methods
function renderRoadmapFlow() {
    const container = document.getElementById("roadmap-flow-container");
    if (!container) return;
    
    const completedList = getCompletedNodes();
    
    container.innerHTML = dsaRoadmapData.map(node => {
        const isDone = completedList.includes(node.id);
        const isActive = selectedRoadmapNode && selectedRoadmapNode.id === node.id;
        
        return `
            <div class="roadmap-node ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" onclick="selectRoadmapNode('${node.id}')">
                <div class="node-dot"></div>
                <div class="node-card">
                    <div class="node-details">
                        <h4>${node.title}</h4>
                        <p>Difficulty: <span style="color: ${node.difficulty === 'Easy' ? 'var(--color-success)' : node.difficulty === 'Medium' ? 'var(--color-warning)' : 'var(--color-accent)'}">${node.difficulty}</span></p>
                    </div>
                    <div class="node-checkbox" onclick="toggleRoadmapComplete('${node.id}', event)">
                        <i class="fa-solid fa-check"></i>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function selectRoadmapNode(nodeId) {
    const node = dsaRoadmapData.find(n => n.id === nodeId);
    if (!node) return;
    
    selectedRoadmapNode = node;
    
    const nodes = document.querySelectorAll(".roadmap-node");
    nodes.forEach(n => n.classList.remove("active"));
    
    renderRoadmapDetails();
    renderRoadmapFlow();
}

function renderRoadmapDetails() {
    const pane = document.getElementById("roadmap-detail-pane");
    if (!pane || !selectedRoadmapNode) return;
    
    pane.innerHTML = `
        <div class="topic-meta">
            <span class="tag secondary">${selectedRoadmapNode.difficulty} Topic</span>
            <span class="tag">DSA Track</span>
        </div>
        <h2 style="font-family: var(--font-heading); font-weight: 800; margin-bottom: 0.5rem;">${selectedRoadmapNode.title}</h2>
        <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 1.5rem;">${selectedRoadmapNode.summary}</p>
        
        <h4 style="margin-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Core Syllabus Concepts</h4>
        <ul style="padding-left: 1.25rem; margin-bottom: 1.5rem; color: var(--text-secondary); line-height: 1.6;">
            ${selectedRoadmapNode.syllabus.map(s => `<li style="margin-bottom: 0.25rem;">${s}</li>`).join("")}
        </ul>

        <h4 style="margin-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Top Interview Questions</h4>
        <ul style="list-style: none; margin-bottom: 1.5rem;">
            ${selectedRoadmapNode.questions.map(q => `
                <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem;">
                    <i class="fa-solid fa-code" style="color: var(--color-secondary);"></i>
                    <a href="${q.url}" target="_blank" style="color: var(--text-primary); text-decoration: none; font-weight: 500; transition: var(--transition);" onmouseover="this.style.color='var(--color-secondary)'" onmouseout="this.style.color='var(--text-primary)'">${q.name} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.7rem; margin-left: 0.2rem;"></i></a>
                </li>
            `).join("")}
        </ul>

        <h4 style="margin-bottom: 0.5rem;">Code Template / Cheat Sheet</h4>
        <div class="code-block-wrapper">
            <div class="code-block-header">
                <span>C++ / Vector Template</span>
                <span onclick="copyCodeTemplate()" style="cursor: pointer;"><i class="fa-regular fa-copy"></i> Copy</span>
            </div>
            <pre><code style="color: #67e8f9; font-family: monospace;">${selectedRoadmapNode.code}</code></pre>
        </div>

        <a href="${selectedRoadmapNode.resources}" target="_blank" class="btn btn-accent" style="width: 100%; margin-top: 1.5rem; text-decoration: none;">
            Read Comprehensive Guide <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
    `;
}

function toggleRoadmapComplete(nodeId, event) {
    if (event) event.stopPropagation();
    
    let completed = getCompletedNodes();
    if (completed.includes(nodeId)) {
        completed = completed.filter(id => id !== nodeId);
        showToast("Progress Updated", "Topic marked as incomplete.", true);
    } else {
        completed.push(nodeId);
        showToast("Topic Complete! 🎉", "Fantastic! You are moving closer to your job targets.", false);
    }
    
    localStorage.setItem("careersprint_completed_nodes", JSON.stringify(completed));
    updateDashboardStats();
    renderRoadmapFlow();
}

function toggleRoadmapCompleteDirect(nodeId, event) {
    toggleRoadmapComplete(nodeId, event);
    renderDashboardRoadmap();
}

function copyCodeTemplate() {
    if (!selectedRoadmapNode) return;
    navigator.clipboard.writeText(selectedRoadmapNode.code).then(() => {
        showToast("Copied!", "Code template saved to your clipboard.", false);
    });
}

// Study Prep Hub Methods
function renderDsaTheory() {
    const grid = document.getElementById("dsa-hub-grid");
    if (!grid) return;
    
    grid.innerHTML = dsaRoadmapData.map(node => `
        <div class="glass-card">
            <h4 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: space-between;">
                <span>${node.title} Notes</span>
                <span class="tag secondary">${node.difficulty}</span>
            </h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 1rem;">
                Detailed guide containing time complexity reviews, space complexity profiles, and optimization notes.
            </p>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn btn-secondary btn-sm" onclick="navigateToRoadmapNode('${node.id}')" style="padding: 0.5rem 1rem; font-size: 0.8rem;">View Code</button>
                <a href="${node.resources}" target="_blank" class="btn btn-primary btn-sm" style="padding: 0.5rem 1rem; font-size: 0.8rem; text-decoration: none;"><i class="fa-solid fa-up-right-from-square"></i> Read Docs</a>
            </div>
        </div>
    `).join("");
}

function renderHRFaq() {
    const container = document.getElementById("hr-faq-list");
    if (!container) return;
    
    container.innerHTML = hrPrepData.map((item, idx) => `
        <div class="hr-faq-item" id="hr-faq-${idx}">
            <div class="hr-question" onclick="toggleHRFaq(${idx})">
                <span>Q: ${item.question}</span>
                <i class="fa-solid fa-chevron-down"></i>
            </div>
            <div class="hr-answer">
                <p style="margin-bottom: 0.75rem;"><strong>Pro Tip:</strong> ${item.tips}</p>
                <div class="star-framework">
                    <div class="star-title">STAR Method Response Template</div>
                    <div style="margin-bottom: 0.5rem;"><strong>Situation:</strong> ${item.starAnswer.situation}</div>
                    <div style="margin-bottom: 0.5rem;"><strong>Task:</strong> ${item.starAnswer.task}</div>
                    <div style="margin-bottom: 0.5rem;"><strong>Action:</strong> ${item.starAnswer.action}</div>
                    <div><strong>Result:</strong> ${item.starAnswer.result}</div>
                </div>
            </div>
        </div>
    `).join("");
}

function toggleHRFaq(idx) {
    const el = document.getElementById(`hr-faq-${idx}`);
    if (!el) return;
    
    const isOpen = el.classList.contains("open");
    
    document.querySelectorAll(".hr-faq-item").forEach(item => {
        item.classList.remove("open");
        const ans = item.querySelector(".hr-answer");
        if (ans) ans.style.maxHeight = null;
    });
    
    if (!isOpen) {
        el.classList.add("open");
        const ans = el.querySelector(".hr-answer");
        if (ans) ans.style.maxHeight = ans.scrollHeight + "px";
    }
}

function renderPastPapers() {
    const grid = document.getElementById("past-papers-grid");
    if (!grid) return;
    
    const filteredPapers = pastPapersData.filter(paper => {
        return paper.title.toLowerCase().includes(paperSearchKeyword) || 
               paper.tags.some(t => t.toLowerCase().includes(paperSearchKeyword));
    });
    
    if (filteredPapers.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem 0; color: var(--text-secondary);">
                <p>No papers match your search keywords.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredPapers.map(paper => `
        <div class="glass-card resource-card">
            <div class="resource-meta">
                <div class="resource-icon"><i class="fa-regular fa-file-pdf"></i></div>
                <div>
                    <h4 style="font-weight: 700; font-size: 0.95rem; line-height: 1.4;">${paper.title}</h4>
                    <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">
                        Source: <a href="${paper.source}" target="_blank" style="color: var(--color-secondary); text-decoration: none;">${paper.source.split('//')[1].split('/')[0]} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.6rem;"></i></a> &bull; Size: ${paper.fileSize}
                    </p>
                    <div style="margin-top: 0.5rem; display: flex; gap: 0.25rem;">
                        ${paper.tags.map(t => `<span class="tag" style="font-size: 0.65rem; padding: 0.1rem 0.5rem;">${t}</span>`).join("")}
                    </div>
                </div>
            </div>
            <button class="btn btn-secondary" onclick="mockDownload('${paper.title}.pdf')"><i class="fa-solid fa-download"></i></button>
        </div>
    `).join("");
}

// Recommended Tutors Render
function renderTutors() {
    const grid = document.getElementById("tutors-grid");
    if (!grid) return;
    
    grid.innerHTML = tutorsData.map(tutor => `
        <div class="glass-card tutor-card">
            <div>
                <div class="tutor-header">
                    <div class="tutor-avatar">${tutor.avatarText}</div>
                    <div class="tutor-info">
                        <h4>${tutor.name}</h4>
                        <p>${tutor.channel}</p>
                    </div>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 1rem;">
                    ${tutor.summary}
                </p>
                <div style="font-size: 0.8rem; font-weight: 700; margin-bottom: 0.5rem;">Focus: <span style="font-weight: 500; color: var(--color-secondary);">${tutor.focus}</span></div>
            </div>
            <a href="${tutor.url}" target="_blank" class="btn btn-secondary" style="width: 100%; margin-top: auto; font-size: 0.85rem; text-decoration: none;">
                Visit Creator Portal <i class="fa-solid fa-up-right-from-square" style="font-size: 0.75rem;"></i>
            </a>
        </div>
    `).join("");
}

// Mock Test Papers Render
function renderMockTests() {
    const container = document.getElementById("mock-exams-grid");
    if (!container) return;
    
    container.innerHTML = mockTestsData.map(exam => `
        <div class="glass-card mock-exam-card">
            <div>
                <h4 style="font-family: var(--font-heading); font-weight: 700; font-size: 1.2rem; margin-bottom: 0.5rem;">${exam.title}</h4>
                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">
                    ${exam.description}
                </p>
                <div class="exam-meta-line">
                    <span><i class="fa-regular fa-clock"></i> Duration: ${exam.duration}</span>
                    <span><i class="fa-solid fa-list-check"></i> Questions: ${exam.questionsCount}</span>
                    <span class="tag secondary">${exam.difficulty}</span>
                </div>
            </div>
            <button class="btn btn-primary" onclick="startMockTest('${exam.id}')" style="width: 100%;">
                Start Mock Test Workspace
            </button>
        </div>
    `).join("");
}

// Mock Exam Workspace Solver modal logic
function startMockTest(testId) {
    const exam = mockTestsData.find(e => e.id === testId);
    if (!exam) return;
    
    const modal = document.getElementById("exam-modal");
    const titleEl = document.getElementById("exam-modal-title");
    const bodyEl = document.getElementById("exam-modal-body");
    
    titleEl.textContent = exam.title;
    modal.style.display = "flex";
    
    bodyEl.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
                Welcome to the test environment. Solve the algorithms below on your IDE and toggle the collapsible code blocks to verify optimal solutions.
            </p>
        </div>

        <form id="mock-exam-workspace-form" onsubmit="submitMockExam(event, '${exam.title}')">
            ${exam.questions.map((q, idx) => `
                <div class="question-solver-card">
                    <h4 style="font-family: var(--font-heading); font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--color-secondary);">
                        ${q.title}
                    </h4>
                    <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-primary); margin-bottom: 0.75rem;">
                        ${q.description}
                    </p>
                    
                    <div style="background: rgba(0, 0, 0, 0.2); padding: 0.75rem 1rem; border-radius: 8px; border: 1px solid var(--border-color); font-family: monospace; font-size: 0.85rem; margin-bottom: 1rem;">
                        <div><strong>Sample Input:</strong> ${q.input}</div>
                        <div style="margin-top: 0.25rem;"><strong>Sample Output:</strong> ${q.output}</div>
                    </div>

                    <div class="form-group">
                        <label for="code-submit-${idx}">Write your pseudocode or solution script here (optional):</label>
                        <textarea id="code-submit-${idx}" class="form-textarea" placeholder="Paste your C++ / Python / JS solution..." style="font-family: monospace; font-size: 0.85rem;"></textarea>
                    </div>

                    <!-- Collapsible Solution Block -->
                    <button type="button" class="solution-collapse-btn" onclick="toggleSolutionCollapse(${idx})">
                        <span><i class="fa-solid fa-lightbulb"></i> Reveal Optimal Solutions & Explanations</span>
                        <i class="fa-solid fa-chevron-down" id="solution-chevron-${idx}"></i>
                    </button>
                    
                    <div class="solution-content" id="solution-content-${idx}">
                        <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 1rem;">
                            <div class="code-block-wrapper">
                                <div class="code-block-header">C++ Code Solution</div>
                                <pre><code style="color: #67e8f9; font-family: monospace;">${q.cppSolution}</code></pre>
                            </div>
                            <div class="code-block-wrapper">
                                <div class="code-block-header">Python Code Solution</div>
                                <pre><code style="color: #a7f3d0; font-family: monospace;">${q.pySolution}</code></pre>
                            </div>
                            <div style="padding: 1rem; background: rgba(255, 255, 255, 0.02); border-radius: 8px; border: 1px solid var(--border-color); font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">
                                <strong>Complexity Breakdown:</strong><br>${q.complexity}
                            </div>
                        </div>
                    </div>
                </div>
            `).join("")}

            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                <button type="button" class="btn btn-secondary" onclick="closeExamModal()">Close workspace</button>
                <button type="submit" class="btn btn-primary">Complete Test Assessment</button>
            </div>
        </form>
    `;
}

function closeExamModal() {
    const modal = document.getElementById("exam-modal");
    if (modal) modal.style.display = "none";
}

function toggleSolutionCollapse(idx) {
    const content = document.getElementById(`solution-content-${idx}`);
    const chevron = document.getElementById(`solution-chevron-${idx}`);
    if (!content) return;
    
    const isOpen = content.classList.contains("open");
    if (isOpen) {
        content.classList.remove("open");
        content.style.maxHeight = null;
        if (chevron) chevron.style.transform = "rotate(0deg)";
    } else {
        content.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
        if (chevron) chevron.style.transform = "rotate(180deg)";
        
        // Adjust parent form heights if needed, standard CSS handles transition
    }
}

function submitMockExam(event, examTitle) {
    event.preventDefault();
    closeExamModal();
    showToast(
        "Assessment Submitted! 💯", 
        `You have successfully finished the "${examTitle}". Solution logs have been saved for review.`, 
        false
    );
}

// Company Specific Preparations View
function renderCompanyGuides() {
    const tabsContainer = document.getElementById("company-tabs-container");
    if (!tabsContainer) return;
    
    tabsContainer.innerHTML = companiesData.map(company => {
        const isActive = selectedCompany && selectedCompany.name === company.name;
        return `
            <button class="company-tab-btn ${isActive ? 'active' : ''}" onclick="selectCompanyGuide('${company.name}')">
                ${company.name}
            </button>
        `;
    }).join("");
    
    const detailsContainer = document.getElementById("company-guide-details");
    if (!detailsContainer || !selectedCompany) return;
    
    detailsContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div>
                <h3 style="font-family: var(--font-heading); font-size: 1.6rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.5rem;">
                    ${selectedCompany.name} Recruitment Process
                </h3>
                <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
                    Follow the exact round structures and expectations for ${selectedCompany.name} technical placements.
                </p>
            </div>
            
            <div class="glass-card" style="padding: 1.25rem;">
                <h4 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 0.75rem;"><i class="fa-solid fa-user-graduate" style="color: var(--color-primary);"></i> Eligibility Criteria</h4>
                <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">${selectedCompany.eligibility}</p>
            </div>

            <div class="glass-card" style="padding: 1.25rem;">
                <h4 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 0.75rem;"><i class="fa-solid fa-book" style="color: var(--color-secondary);"></i> Syllabus Focus Areas</h4>
                <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">${selectedCompany.syllabus}</p>
            </div>
        </div>

        <div class="glass-card">
            <h4 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Selection Rounds</h4>
            <div class="round-timeline">
                ${selectedCompany.rounds.map((round, idx) => `
                    <div class="round-step">
                        <h5>Round ${idx + 1}: ${round.title}</h5>
                        <p>${round.desc}</p>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function selectCompanyGuide(companyName) {
    const guide = companiesData.find(c => c.name === companyName);
    if (!guide) return;
    
    selectedCompany = guide;
    renderCompanyGuides();
}

// Modals Controller
function openJobModal(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    const modal = document.getElementById("job-modal");
    const body = document.getElementById("modal-job-body");
    
    modal.style.display = "flex";
    
    body.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <h2 style="font-family: var(--font-heading); font-weight: 800; margin-bottom: 0.25rem;">${job.title}</h2>
            <div style="color: var(--color-secondary); font-weight: 600;">${job.company} &bull; ${job.location} &bull; ${job.type}</div>
            <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;">Salary Scope: ${job.salary}</div>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h4 style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.5rem;">Role Description</h4>
            <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">${job.description}</p>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h4 style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.5rem;">Requirements</h4>
            <ul style="padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                ${job.requirements.map(req => `<li>${req}</li>`).join("")}
            </ul>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.5rem;">Responsibilities</h4>
            <ul style="padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                ${job.responsibilities.map(res => `<li>${res}</li>`).join("")}
            </ul>
        </div>

        <!-- Application Form -->
        <form id="job-application-form" onsubmit="submitJobApplication(event, '${job.title}', '${job.company}')">
            <h3 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 1rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem;">Apply for this Position</h3>
            
            <div class="form-group">
                <label for="apply-name">Full Name *</label>
                <input type="text" id="apply-name" class="form-input" required placeholder="e.g. John Doe" value="${currentUser ? currentUser.username : ''}">
            </div>
            
            <div class="form-group">
                <label for="apply-email">Email Address *</label>
                <input type="email" id="apply-email" class="form-input" required placeholder="e.g. john@example.com" value="${currentUser ? currentUser.email : ''}">
            </div>

            <div class="form-group">
                <label for="apply-resume">Upload Resume (PDF/DOCX) *</label>
                <input type="file" id="apply-resume" class="form-input" required style="padding: 0.5rem;">
            </div>

            <div class="form-group">
                <label for="apply-cover">Cover Letter / Note *</label>
                <textarea id="apply-cover" class="form-textarea" required placeholder="Brief summary of why you are a good match..."></textarea>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button type="button" class="btn btn-secondary" onclick="closeJobModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Submit Application</button>
            </div>
        </form>
    `;
}

function closeJobModal() {
    const modal = document.getElementById("job-modal");
    if (modal) modal.style.display = "none";
}

function submitJobApplication(event, role, company) {
    event.preventDefault();
    closeJobModal();
    showToast("Application Submitted! 🚀", `Your credentials have been successfully delivered to ${company} HR for "${role}".`, false);
}

// Toast System
function showToast(title, message, isError = false) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = `toast ${isError ? 'error' : ''}`;
    
    toast.innerHTML = `
        <div style="font-size: 1.5rem; color: ${isError ? 'var(--color-accent)' : 'var(--color-success)'}">
            <i class="fa-solid ${isError ? 'fa-circle-xmark' : 'fa-circle-check'}"></i>
        </div>
        <div class="toast-content">
            <h5>${title}</h5>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 5000);
}
