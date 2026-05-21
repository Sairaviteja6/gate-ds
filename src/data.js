export const syllabus = [
  { section: 'General Aptitude', topics: 'Verbal Aptitude, Quantitative Aptitude, Analytical Aptitude, Spatial Aptitude.' },
  { section: 'Probability and Statistics', topics: 'Counting, probability axioms, sample space, events, independent events, mutually exclusive events, marginal, conditional and joint probability, Bayes Theorem, probability distributions, random variables.' },
  { section: 'Linear Algebra', topics: 'Vector space, subspaces, linear dependence and independence, matrices, projection matrix, orthogonal matrix, idempotent matrix, partition matrix, systems of linear equations, eigenvalues, eigenvectors.' },
  { section: 'Calculus and Optimization', topics: 'Functions of a single variable, limit, continuity and differentiability, Taylor series, maxima and minima, optimization involving a single variable.' },
  { section: 'Programming, Data Structures and Algorithms', topics: 'Programming in Python, basic data structures (stacks, queues, linked lists, trees, hash tables), Search algorithms (linear, binary), Sorting algorithms (selection, bubble, insertion, merge, quick).' },
  { section: 'Database Management and Warehousing', topics: 'ER-model, relational model, tuple calculus, SQL, integrity constraints, normal forms, Data warehousing, schemas, dimensional modeling.' },
  { section: 'Machine Learning', topics: 'Supervised Learning: regression and classification, Ridge and Lasso regression, Logistic regression, K-Nearest Neighbors, Naive Bayes, Decision trees, Support vector machines. Unsupervised Learning: Clustering, K-means, PCA.' },
  { section: 'Artificial Intelligence', topics: 'Search (A* search), logic, proposition and predicate logic, reasoning under uncertainty, Markov decision process, reinforcement learning.' }
];

export const resources = [
  {
    id: 1,
    title: 'NPTEL Data Science & AI',
    type: 'Video Lectures (English)',
    desc: 'Official IIT lectures covering ML, AI, and Mathematics in depth.',
    link: 'https://nptel.ac.in/course.html',
  },
  {
    id: 2,
    title: 'GATE Smashers / Amit Khurana',
    type: 'Video Lectures (Hindi/English)',
    desc: 'Simplified explanations for core subjects like DBMS, Math, Python.',
    link: 'https://www.youtube.com/c/GATESmashers',
  },
  {
    id: 3,
    title: 'Krish Naik (Data Science)',
    type: 'Video Lectures (Hindi/English)',
    desc: 'Excellent practical and theoretical ML/AI/Stats coverage.',
    link: 'https://www.youtube.com/user/krishnaik06',
  },
  {
    id: 4,
    title: 'GeeksforGeeks GATE DA',
    type: 'Reading Material',
    desc: 'Comprehensive topic-wise notes for the new GATE DA syllabus.',
    link: 'https://www.geeksforgeeks.org/gate-data-science-and-ai-syllabus/',
  },
  {
    id: 5,
    title: 'GATE Overflow (DA)',
    type: 'PYQ Database',
    desc: 'The best resource for authentic GATE previous year questions with detailed explanations.',
    link: 'https://gateoverflow.in/',
  },
  {
    id: 6,
    title: 'Previous Year Papers (Official)',
    type: 'PDFs & Mock Tests',
    desc: 'Direct link to IISc GATE 2024 Question Papers archive.',
    link: 'https://gate2024.iisc.ac.in/question-papers/',
  }
];

const plan = [
  // JUNE: Math Foundations (Linear Algebra & Calculus)
  { title: 'Vector Spaces & Matrices', subject: 'Linear Algebra', days: 6 },
  { title: 'Eigenvalues, Eigenvectors & Projections', subject: 'Linear Algebra', days: 6 },
  { title: 'Limits, Continuity & Differentiability', subject: 'Calculus', days: 5 },
  { title: 'Taylor Series & Optimization', subject: 'Calculus', days: 6 },
  { title: 'Python Basics & Control Structures', subject: 'Programming', days: 7 },
  // JULY: Probability & Statistics
  { title: 'Probability Axioms & Bayes Theorem', subject: 'Probability', days: 6 },
  { title: 'Random Variables & Distributions', subject: 'Statistics', days: 7 },
  { title: 'Joint & Conditional Probability', subject: 'Statistics', days: 6 },
  { title: 'Hypothesis Testing Basics', subject: 'Statistics', days: 5 },
  { title: 'Python Libraries (NumPy, Pandas)', subject: 'Programming', days: 7 },
  // AUGUST: Programming, Data Structures & Algorithms
  { title: 'Arrays, Stacks, Queues, Linked Lists', subject: 'Data Structures', days: 7 },
  { title: 'Trees & Hash Tables', subject: 'Data Structures', days: 7 },
  { title: 'Searching & Sorting Algorithms', subject: 'Algorithms', days: 7 },
  { title: 'Algorithm Complexity & Graph Basics', subject: 'Algorithms', days: 5 },
  { title: 'Revision of Math + DSA', subject: 'Revision', days: 5 },
  // SEPTEMBER: Database Management & Warehousing
  { title: 'ER Model & Relational Model', subject: 'Databases', days: 6 },
  { title: 'SQL Queries & Constraints', subject: 'Databases', days: 7 },
  { title: 'Normalization & Tuple Calculus', subject: 'Databases', days: 6 },
  { title: 'Data Warehousing & Dimensional Modeling', subject: 'Databases', days: 6 },
  { title: 'Topic Wise Tests: Math + DBMS', subject: 'Mock Tests', days: 5 },
  // OCTOBER: Machine Learning (Supervised)
  { title: 'Linear, Ridge & Lasso Regression', subject: 'Machine Learning', days: 7 },
  { title: 'Logistic Regression & KNN', subject: 'Machine Learning', days: 7 },
  { title: 'Naive Bayes & Decision Trees', subject: 'Machine Learning', days: 7 },
  { title: 'Support Vector Machines (SVM)', subject: 'Machine Learning', days: 6 },
  { title: 'Model Evaluation & Cross Validation', subject: 'Machine Learning', days: 4 },
  // NOVEMBER: Machine Learning (Unsupervised) & Artificial Intelligence
  { title: 'Clustering (K-Means, Hierarchical)', subject: 'Machine Learning', days: 5 },
  { title: 'PCA & Dimensionality Reduction', subject: 'Machine Learning', days: 5 },
  { title: 'State Space Search & A* Algorithm', subject: 'Artificial Intelligence', days: 6 },
  { title: 'Propositional & Predicate Logic', subject: 'Artificial Intelligence', days: 6 },
  { title: 'MDP & Reinforcement Learning Basics', subject: 'Artificial Intelligence', days: 8 },
  // DECEMBER: Revision Phase 1 (Subject Wise Tests)
  { title: 'Math & Stats Revision', subject: 'Revision', days: 6 },
  { title: 'DSA, Python & DBMS Revision', subject: 'Revision', days: 7 },
  { title: 'Machine Learning Revision', subject: 'Revision', days: 6 },
  { title: 'AI & Aptitude Revision', subject: 'Revision', days: 6 },
  { title: 'Subject Wise Full Tests (All)', subject: 'Mock Tests', days: 6 },
  // JANUARY: Full Length Mock Tests
  { title: 'Full Length Mock Tests 1-3 & Analysis', subject: 'Mock Tests', days: 8 },
  { title: 'Full Length Mock Tests 4-6 & Analysis', subject: 'Mock Tests', days: 8 },
  { title: 'Full Length Mock Tests 7-9 & Analysis', subject: 'Mock Tests', days: 8 },
  { title: 'Formula Memorization & Weak Area Focus', subject: 'Revision', days: 7 },
  // FEBRUARY: Final Week
  { title: 'Exam Readiness & Mental Prep', subject: 'GATE EXAM', days: 6 }
];

export const generateRoadmapData = () => {
  const fullData = [];
  
  // Starting exactly on June 1, 2026
  let currentDate = new Date(2026, 5, 1);
  
  plan.forEach(block => {
    for (let i = 0; i < block.days; i++) {
      
      let dailyTask = "";
      const dayCycle = i % 7;
      
      if (block.subject === 'Mock Tests' || block.subject === 'Revision' || block.subject === 'GATE EXAM') {
        dailyTask = `Focus on ${block.title}. Analyze mistakes deeply.`;
      } else {
        if (dayCycle === 0 || dayCycle === 1) {
          dailyTask = `Watch Lectures & Read Notes for: ${block.title}`;
        } else if (dayCycle === 2 || dayCycle === 3) {
          dailyTask = `Solve Topic Practice Questions: ${block.title}`;
        } else if (dayCycle === 4) {
          dailyTask = `Solve Previous Year Questions (GATE Overflow) for: ${block.title}`;
        } else if (dayCycle === 5) {
          dailyTask = `Revise concepts and write short notes for ${block.title}`;
        } else {
          dailyTask = `Take Topic Wise Mock Test for ${block.subject}`;
        }
      }

      // Generate a dynamic YouTube search link for the specific topic
      const query = encodeURIComponent(`GATE DA ${block.title} ${block.subject}`);
      const resourceUrl = `https://www.youtube.com/results?search_query=${query}`;
      
      const monthName = currentDate.toLocaleString('default', { month: 'long' });
      const monthId = monthName.toLowerCase();

      fullData.push({
        id: `${monthId}-${currentDate.getDate()}`,
        monthId: monthId,
        dateString: currentDate.toDateString(),
        dateValue: currentDate.getTime(),
        subject: block.subject,
        title: block.title,
        task: dailyTask,
        resourceUrl: resourceUrl,
        isCompleted: false
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
  });

  const groupedByMonth = {};
  months.forEach(m => {
    groupedByMonth[m.id] = fullData.filter(d => d.monthId === m.id);
  });

  return groupedByMonth;
};

export const months = [
  { id: 'june', name: 'June' },
  { id: 'july', name: 'July' },
  { id: 'august', name: 'August' },
  { id: 'september', name: 'September' },
  { id: 'october', name: 'October' },
  { id: 'november', name: 'November' },
  { id: 'december', name: 'December' },
  { id: 'january', name: 'January' },
  { id: 'february', name: 'February' }
];
