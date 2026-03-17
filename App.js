<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DSA Visual Learning Lab</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        @keyframes slide-up {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slide-right {
            from { transform: translateX(-20px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes bounce-once {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .animate-slide-up { animation: slide-up 0.5s ease-out; }
        .animate-slide-right { animation: slide-right 0.5s ease-out; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-bounce-once { animation: bounce-once 0.6s ease-out; }
    </style>
</head>
<body>
    <div id="root"></div>

    <script type="text/babel">
        const { useState, useEffect } = React;
        
        const Play = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polygon', { points: "5 3 19 12 5 21 5 3" })
        );
        
        const Pause = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('rect', { x: "6", y: "4", width: "4", height: "16" }),
            React.createElement('rect', { x: "14", y: "4", width: "4", height: "16" })
        );
        
        const RotateCcw = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polyline', { points: "1 4 1 10 7 10" }),
            React.createElement('path', { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
        );
        
        const ChevronRight = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polyline', { points: "9 18 15 12 9 6" })
        );
        
        const ChevronLeft = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polyline', { points: "15 18 9 12 15 6" })
        );
        
        const Zap = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polygon', { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
        );
        
        const Trophy = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('path', { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }),
            React.createElement('path', { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }),
            React.createElement('path', { d: "M4 22h16" }),
            React.createElement('path', { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }),
            React.createElement('path', { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }),
            React.createElement('path', { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" })
        );
        
        const Code = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polyline', { points: "16 18 22 12 16 6" }),
            React.createElement('polyline', { points: "8 6 2 12 8 18" })
        );
        
        const Shuffle = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement('polyline', { points: "16 3 21 3 21 8" }),
            React.createElement('line', { x1: "4", y1: "20", x2: "21", y2: "3" }),
            React.createElement('polyline', { points: "21 16 21 21 16 21" }),
            React.createElement('line', { x1: "15", y1: "15", x2: "21", y2: "21" }),
            React.createElement('line', { x1: "4", y1: "4", x2: "9", y2: "9" })
        );

        function App() {
            const [category, setCategory] = useState('sorting');
            const [algorithm, setAlgorithm] = useState('bubble');
            const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90]);
            const [inputValue, setInputValue] = useState('');
            const [isPlaying, setIsPlaying] = useState(false);
            const [currentStep, setCurrentStep] = useState(0);
            const [steps, setSteps] = useState([]);
            const [speed, setSpeed] = useState(800);
            const [showCode, setShowCode] = useState(false);
            const [stack, setStack] = useState([]);
            const [queue, setQueue] = useState([]);
            const [searchTarget, setSearchTarget] = useState('');
            const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
            const [ideCode, setIdeCode] = useState('');
            const [ideOutput, setIdeOutput] = useState('');

            const algorithms = {
                sorting: ['bubble', 'selection', 'insertion'],
                searching: ['linear', 'binary'],
                stack: ['operations'],
                queue: ['operations']
            };

            const codeSnippets = {
                bubble: `function bubbleSort(arr) {\n  for (let i = 0; i < arr.length-1; i++) {\n    for (let j = 0; j < arr.length-i-1; j++) {\n      if (arr[j] > arr[j+1]) {\n        [arr[j], arr[j+1]] = \n          [arr[j+1], arr[j]];\n      }\n    }\n  }\n}`,
                selection: `function selectionSort(arr) {\n  for (let i = 0; i < arr.length-1; i++) {\n    let minIdx = i;\n    for (let j = i+1; j < arr.length; j++) {\n      if (arr[j] < arr[minIdx]) {\n        minIdx = j;\n      }\n    }\n    [arr[i], arr[minIdx]] = \n      [arr[minIdx], arr[i]];\n  }\n}`,
                insertion: `function insertionSort(arr) {\n  for (let i = 1; i < arr.length; i++) {\n    let key = arr[i];\n    let j = i - 1;\n    while (j >= 0 && arr[j] > key) {\n      arr[j+1] = arr[j];\n      j--;\n    }\n    arr[j+1] = key;\n  }\n}`,
                linear: `function linearSearch(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] === target) {\n      return i;\n    }\n  }\n  return -1;\n}`,
                binary: `function binarySearch(arr, target) {\n  let left = 0, right = arr.length-1;\n  while (left <= right) {\n    let mid = Math.floor((left+right)/2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) {\n      left = mid + 1;\n    } else {\n      right = mid - 1;\n    }\n  }\n  return -1;\n}`
            };

            const theory = {
                bubble: "Bubble Sort repeatedly compares and swaps adjacent elements if they're in wrong order. The largest element 'bubbles up' to its correct position in each pass.",
                selection: "Selection Sort divides the array into sorted and unsorted regions. It repeatedly finds the minimum element from the unsorted region.",
                insertion: "Insertion Sort builds the final sorted array one item at a time. It takes each element and inserts it into its correct position.",
                linear: "Linear Search sequentially checks each element in the array until it finds the target value or reaches the end.",
                binary: "Binary Search works on sorted arrays by repeatedly dividing the search interval in half."
            };

            const complexity = {
                bubble: { time: 'O(n²)', space: 'O(1)', best: 'O(n)', worst: 'O(n²)' },
                selection: { time: 'O(n²)', space: 'O(1)', best: 'O(n²)', worst: 'O(n²)' },
                insertion: { time: 'O(n²)', space: 'O(1)', best: 'O(n)', worst: 'O(n²)' },
                linear: { time: 'O(n)', space: 'O(1)', best: 'O(1)', worst: 'O(n)' },
                binary: { time: 'O(log n)', space: 'O(1)', best: 'O(1)', worst: 'O(log n)' }
            };

            const pseudoCode = {
                bubble: "1. Start with the first element\n2. Compare adjacent elements\n3. Swap if left > right\n4. Repeat until array is sorted",
                selection: "1. Find minimum element\n2. Swap with first position\n3. Move to next position\n4. Repeat until end",
                insertion: "1. Pick element from unsorted\n2. Compare with sorted elements\n3. Shift elements to make space\n4. Insert at correct position",
                linear: "1. Start from first element\n2. Compare with target\n3. Move to next if not found\n4. Return index when found",
                binary: "1. Find middle element\n2. Compare with target\n3. Search left or right half\n4. Repeat until found"
            };

            const generateBubbleSortSteps = (arr) => {
                const steps = [];
                const newArr = [...arr];
                let comparisons = 0, swaps = 0;
                
                for (let i = 0; i < newArr.length - 1; i++) {
                    for (let j = 0; j < newArr.length - i - 1; j++) {
                        comparisons++;
                        steps.push({
                            array: [...newArr],
                            comparing: [j, j + 1],
                            sorted: Array.from({ length: i }, (_, k) => newArr.length - 1 - k),
                            swapping: false,
                            description: `Comparing ${newArr[j]} and ${newArr[j + 1]}`,
                            highlight: [j, j + 1]
                        });
                        
                        if (newArr[j] > newArr[j + 1]) {
                            swaps++;
                            [newArr[j], newArr[j + 1]] = [newArr[j + 1], newArr[j]];
                        }
                    }
                }
                
                steps.push({
                    array: [...newArr],
                    comparing: [],
                    sorted: Array.from({ length: newArr.length }, (_, i) => i),
                    swapping: false,
                    description: 'Sorting Complete!',
                    highlight: []
                });
                
                setStats({ comparisons, swaps });
                return steps;
            };

            const generateSelectionSortSteps = (arr) => {
                const steps = [];
                const newArr = [...arr];
                let comparisons = 0, swaps = 0;
                
                for (let i = 0; i < newArr.length - 1; i++) {
                    let minIdx = i;
                    
                    for (let j = i + 1; j < newArr.length; j++) {
                        comparisons++;
                        if (newArr[j] < newArr[minIdx]) {
                            minIdx = j;
                        }
                    }
                    
                    if (minIdx !== i) {
                        swaps++;
                        [newArr[i], newArr[minIdx]] = [newArr[minIdx], newArr[i]];
                    }
                    
                    steps.push({
                        array: [...newArr],
                        comparing: [i],
                        sorted: Array.from({ length: i + 1 }, (_, k) => k),
                        swapping: false,
                        description: `Sorted ${i + 1} elements`,
                        highlight: [i]
                    });
                }
                
                setStats({ comparisons, swaps });
                return steps;
            };

            const generateInsertionSortSteps = (arr) => {
                const steps = [];
                const newArr = [...arr];
                let comparisons = 0, swaps = 0;
                
                for (let i = 1; i < newArr.length; i++) {
                    let key = newArr[i];
                    let j = i - 1;
                    
                    while (j >= 0 && newArr[j] > key) {
                        comparisons++;
                        newArr[j + 1] = newArr[j];
                        swaps++;
                        j--;
                    }
                    
                    newArr[j + 1] = key;
                    
                    steps.push({
                        array: [...newArr],
                        comparing: [j + 1],
                        sorted: Array.from({ length: i + 1 }, (_, k) => k),
                        swapping: false,
                        description: `Inserted ${key}`,
                        highlight: [j + 1]
                    });
                }
                
                setStats({ comparisons, swaps });
                return steps;
            };

            const generateLinearSearchSteps = (arr, target) => {
                const steps = [];
                
                for (let i = 0; i < arr.length; i++) {
                    steps.push({
                        array: [...arr],
                        comparing: [i],
                        sorted: [],
                        swapping: false,
                        description: `Checking: ${arr[i]} ${arr[i] === target ? '==' : '!='} ${target}`,
                        highlight: [i]
                    });
                    
                    if (arr[i] === target) {
                        steps.push({
                            array: [...arr],
                            comparing: [],
                            sorted: [i],
                            swapping: false,
                            description: `Found ${target} at index ${i}!`,
                            highlight: [i]
                        });
                        return steps;
                    }
                }
                
                steps.push({
                    array: [...arr],
                    comparing: [],
                    sorted: [],
                    swapping: false,
                    description: `${target} not found`,
                    highlight: []
                });
                return steps;
            };

            const generateBinarySearchSteps = (arr, target) => {
                const steps = [];
                const sortedArr = [...arr].sort((a, b) => a - b);
                let left = 0, right = sortedArr.length - 1;
                
                while (left <= right) {
                    const mid = Math.floor((left + right) / 2);
                    
                    steps.push({
                        array: [...sortedArr],
                        comparing: [mid],
                        sorted: [],
                        swapping: false,
                        description: `Middle: arr[${mid}] = ${sortedArr[mid]}`,
                        highlight: Array.from({ length: right - left + 1 }, (_, i) => left + i)
                    });
                    
                    if (sortedArr[mid] === target) {
                        steps.push({
                            array: [...sortedArr],
                            comparing: [],
                            sorted: [mid],
                            swapping: false,
                            description: `Found ${target} at index ${mid}!`,
                            highlight: [mid]
                        });
                        return steps;
                    }
                    
                    if (sortedArr[mid] < target) {
                        left = mid + 1;
                    } else {
                        right = mid - 1;
                    }
                }
                
                steps.push({
                    array: [...sortedArr],
                    comparing: [],
                    sorted: [],
                    swapping: false,
                    description: `${target} not found`,
                    highlight: []
                });
                return steps;
            };

            const runAlgorithm = () => {
                let newSteps = [];
                
                if (category === 'sorting') {
                    if (algorithm === 'bubble') {
                        newSteps = generateBubbleSortSteps(array);
                    } else if (algorithm === 'selection') {
                        newSteps = generateSelectionSortSteps(array);
                    } else if (algorithm === 'insertion') {
                        newSteps = generateInsertionSortSteps(array);
                    }
                } else if (category === 'searching') {
                    const target = parseInt(searchTarget);
                    if (isNaN(target)) {
                        alert('Please enter a valid number to search');
                        return;
                    }
                    if (algorithm === 'linear') {
                        newSteps = generateLinearSearchSteps(array, target);
                    } else if (algorithm === 'binary') {
                        newSteps = generateBinarySearchSteps(array, target);
                    }
                }
                
                setSteps(newSteps);
                setCurrentStep(0);
            };

            const reset = () => {
                setIsPlaying(false);
                setCurrentStep(0);
                setSteps([]);
                setStats({ comparisons: 0, swaps: 0 });
            };

            const handleArrayUpdate = () => {
                const newArray = inputValue.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
                if (newArray.length > 0) {
                    setArray(newArray);
                    reset();
                    setInputValue('');
                }
            };

            const generateRandomArray = () => {
                const size = 8 + Math.floor(Math.random() * 5);
                const newArray = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);
                setArray(newArray);
                reset();
            };

            const handleStackPush = () => {
                const value = parseInt(inputValue);
                if (!isNaN(value)) {
                    setStack([...stack, value]);
                    setInputValue('');
                }
            };

            const handleStackPop = () => {
                if (stack.length > 0) {
                    setStack(stack.slice(0, -1));
                }
            };

            const handleQueueEnqueue = () => {
                const value = parseInt(inputValue);
                if (!isNaN(value)) {
                    setQueue([...queue, value]);
                    setInputValue('');
                }
            };

            const handleQueueDequeue = () => {
                if (queue.length > 0) {
                    setQueue(queue.slice(1));
                }
            };

            const runIdeCode = () => {
                try {
                    const testArray = [...array];
                    let output = `Input Array: [${testArray.join(', ')}]\n\n`;
                    
                    if (category === 'sorting') {
                        output += 'Running algorithm...\n';
                        const sortedArray = [...testArray].sort((a, b) => a - b);
                        output += `\nSorted Array: [${sortedArray.join(', ')}]\n`;
                        output += `\nAlgorithm executed successfully!`;
                    } else if (category === 'searching') {
                        const target = parseInt(searchTarget);
                        if (isNaN(target)) {
                            output += 'Error: Please enter a valid search target';
                        } else {
                            output += `Searching for: ${target}\n`;
                            const index = testArray.indexOf(target);
                            if (index !== -1) {
                                output += `\nFound ${target} at index ${index}`;
                            } else {
                                output += `\n${target} not found in array`;
                            }
                        }
                    }
                    
                    setIdeOutput(output);
                } catch (error) {
                    setIdeOutput(`Error: ${error.message}`);
                }
            };

            useEffect(() => {
                if (isPlaying && currentStep < steps.length - 1) {
                    const timer = setTimeout(() => {
                        setCurrentStep(currentStep + 1);
                    }, speed);
                    return () => clearTimeout(timer);
                } else if (currentStep >= steps.length - 1) {
                    setIsPlaying(false);
                }
            }, [isPlaying, currentStep, steps, speed]);

            useEffect(() => {
                if (codeSnippets[algorithm]) {
                    setIdeCode(codeSnippets[algorithm]);
                    setIdeOutput('');
                }
            }, [algorithm]);

            const maxValue = Math.max(...array, 100);
            const currentArray = steps.length > 0 && currentStep < steps.length ? steps[currentStep].array : array;
            const comparing = steps.length > 0 && currentStep < steps.length ? steps[currentStep].comparing || [] : [];
            const sorted = steps.length > 0 && currentStep < steps.length ? steps[currentStep].sorted || [] : [];
            const swapping = steps.length > 0 && currentStep < steps.length ? steps[currentStep].swapping : false;
            const highlight = steps.length > 0 && currentStep < steps.length ? steps[currentStep].highlight || [] : [];

            return (
                <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 text-gray-900 p-4 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-8">
                            <h1 className="text-5xl md:text-6xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600">
                                DSA Visual Learning Lab
                            </h1>
                            <p className="text-gray-700 text-lg font-semibold">Learn Data Structures & Algorithms Visually</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-orange-200 shadow-xl">
                            <div className="flex flex-wrap gap-3 mb-4">
                                {Object.keys(algorithms).map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => {
                                            setCategory(cat);
                                            setAlgorithm(algorithms[cat][0]);
                                            reset();
                                        }}
                                        className={`px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg ${
                                            category === cat
                                                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                                                : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700'
                                        }`}
                                    >
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {algorithms[category].map(algo => (
                                    <button
                                        key={algo}
                                        onClick={() => {
                                            setAlgorithm(algo);
                                            reset();
                                        }}
                                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-md ${
                                            algorithm === algo
                                                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                                                : 'bg-white text-gray-700 border-2 border-purple-200'
                                        }`}
                                    >
                                        {algo.charAt(0).toUpperCase() + algo.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {(category === 'sorting' || category === 'searching') && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300 shadow-xl">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                            📚
                                        </div>
                                        <h3 className="text-2xl font-bold text-blue-900">Theory</h3>
                                    </div>
                                    <p className="text-gray-800 leading-relaxed text-base">
                                        {theory[algorithm]}
                                    </p>
                                    <div className="mt-4 pt-4 border-t-2 border-blue-200">
                                        <div className="grid grid-cols-2 gap-3 text-sm">
                                            <div className="bg-white/60 p-3 rounded-lg">
                                                <div className="font-bold text-blue-700 mb-1">Best Case</div>
                                                <div className="font-mono text-green-600 font-bold">{complexity[algorithm] && complexity[algorithm].best}</div>
                                            </div>
                                            <div className="bg-white/60 p-3 rounded-lg">
                                                <div className="font-bold text-blue-700 mb-1">Worst Case</div>
                                                <div className="font-mono text-red-600 font-bold">{complexity[algorithm] && complexity[algorithm].worst}</div>
                                            </div>
                                            <div className="bg-white/60 p-3 rounded-lg">
                                                <div className="font-bold text-blue-700 mb-1">Time</div>
                                                <div className="font-mono text-orange-600 font-bold">{complexity[algorithm] && complexity[algorithm].time}</div>
                                            </div>
                                            <div className="bg-white/60 p-3 rounded-lg">
                                                <div className="font-bold text-blue-700 mb-1">Space</div>
                                                <div className="font-mono text-purple-600 font-bold">{complexity[algorithm] && complexity[algorithm].space}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300 shadow-xl">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                            📝
                                        </div>
                                        <h3 className="text-2xl font-bold text-purple-900">Pseudocode</h3>
                                    </div>
                                    <div className="bg-white/80 rounded-xl p-4 border-2 border-purple-200">
                                        <pre className="text-gray-800 leading-relaxed whitespace-pre-wrap font-semibold text-base">
                                            {pseudoCode[algorithm]}
                                        </pre>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border-2 border-green-500 shadow-xl">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                                💻
                                            </div>
                                            <h3 className="text-2xl font-bold text-green-400">Code Editor</h3>
                                        </div>
                                        <button
                                            onClick={runIdeCode}
                                            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold transition-all transform hover:scale-105 flex items-center gap-2"
                                        >
                                            <Play />
                                            Run
                                        </button>
                                    </div>
                                    
                                    <textarea
                                        value={ideCode}
                                        onChange={(e) => setIdeCode(e.target.value)}
                                        className="w-full h-48 bg-gray-950 text-green-400 font-mono text-sm p-4 rounded-xl border-2 border-green-500/30 focus:border-green-500 focus:outline-none resize-none"
                                        placeholder="Write your code here..."
                                        spellCheck="false"
                                    />
                                    
                                    <div className="mt-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                            <span className="text-green-400 font-bold text-sm">Output Console</span>
                                        </div>
                                        <div className="bg-gray-950 text-gray-300 font-mono text-sm p-4 rounded-xl border-2 border-green-500/30 h-32 overflow-y-auto whitespace-pre-wrap">
                                            {ideOutput || '// Output will appear here...'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(category === 'sorting' || category === 'searching') && (
                            <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-purple-200 shadow-xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block mb-2 text-sm font-bold text-gray-700">Array Input</label>
                                        <input
                                            type="text"
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleArrayUpdate()}
                                            placeholder="e.g., 64, 34, 25, 12, 22"
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-purple-300 focus:border-purple-500 focus:outline-none transition-all"
                                        />
                                    </div>
                                    {category === 'searching' && (
                                        <div>
                                            <label className="block mb-2 text-sm font-bold text-gray-700">Search Target</label>
                                            <input
                                                type="number"
                                                value={searchTarget}
                                                onChange={(e) => setSearchTarget(e.target.value)}
                                                placeholder="Enter number"
                                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-pink-300 focus:border-pink-500 focus:outline-none transition-all"
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-3 mt-4">
                                    <button
                                        onClick={handleArrayUpdate}
                                        className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all"
                                    >
                                        Update Array
                                    </button>
                                    <button
                                        onClick={generateRandomArray}
                                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
                                    >
                                        <Shuffle />
                                        Random Array
                                    </button>
                                </div>
                                <div className="mt-4 text-sm text-gray-600 font-semibold">
                                    Current Array: [{array.join(', ')}]
                                </div>
                            </div>
                        )}

                        {category === 'stack' && (
                            <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-cyan-300 shadow-xl">
                                <h2 className="text-2xl font-bold mb-4 text-cyan-700">Stack Operations (LIFO)</h2>
                                <div className="flex gap-4 mb-6">
                                    <input
                                        type="number"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleStackPush()}
                                        placeholder="Enter value"
                                        className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-2 border-cyan-300 focus:border-cyan-500 focus:outline-none"
                                    />
                                    <button onClick={handleStackPush} className="px-6 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-all transform hover:scale-105">
                                        Push
                                    </button>
                                    <button onClick={handleStackPop} className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-all transform hover:scale-105">
                                        Pop
                                    </button>
                                </div>
                                <div className="flex flex-col-reverse gap-3 min-h-64 bg-gradient-to-b from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-200">
                                    {stack.length === 0 && (
                                        <div className="flex items-center justify-center h-full text-gray-400 text-lg">
                                            Stack is empty
                                        </div>
                                    )}
                                    {stack.map((val, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-xl text-center font-bold text-2xl shadow-lg animate-slide-up transform hover:scale-105 transition-all"
                                        >
                                            {val}
                                            {idx === stack.length - 1 && <span className="text-sm block text-purple-200">TOP</span>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {category === 'queue' && (
                            <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-pink-300 shadow-xl">
                                <h2 className="text-2xl font-bold mb-4 text-pink-700">Queue Operations (FIFO)</h2>
                                <div className="flex gap-4 mb-6">
                                    <input
                                        type="number"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleQueueEnqueue()}
                                        placeholder="Enter value"
                                        className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-2 border-pink-300 focus:border-pink-500 focus:outline-none"
                                    />
                                    <button onClick={handleQueueEnqueue} className="px-6 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-all transform hover:scale-105">
                                        Enqueue
                                    </button>
                                    <button onClick={handleQueueDequeue} className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-all transform hover:scale-105">
                                        Dequeue
                                    </button>
                                </div>
                                <div className="flex gap-3 overflow-x-auto bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 min-h-32 border-2 border-pink-200">
                                    {queue.length === 0 && (
                                        <div className="flex items-center justify-center w-full text-gray-400 text-lg">
                                            Queue is empty
                                        </div>
                                    )}
                                    {queue.length > 0 && (
                                        <div className="text-sm text-green-600 flex items-center font-bold">FRONT</div>
                                    )}
                                    {queue.map((val, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-xl text-center font-bold text-2xl min-w-24 shadow-lg animate-slide-right transform hover:scale-105 transition-all"
                                        >
                                            {val}
                                        </div>
                                    ))}
                                    {queue.length > 0 && (
                                        <div className="text-sm text-red-600 flex items-center font-bold">REAR</div>
                                    )}
                                </div>
                            </div>
                        )}

                        {(category === 'sorting' || category === 'searching') && (
                            <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-orange-200 shadow-xl">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold flex items-center gap-2 text-orange-700">
                                        <Zap />
                                        Live Visualization
                                    </h2>
                                    <button
                                        onClick={() => setShowCode(!showCode)}
                                        className="px-4 py-2 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 flex items-center gap-2 transition-all transform hover:scale-105 font-bold"
                                    >
                                        <Code />
                                        {showCode ? 'Hide' : 'Show'} Code
                                    </button>
                                </div>

                                {showCode && codeSnippets[algorithm] && (
                                    <div className="mb-6 bg-gray-900 rounded-xl p-4 overflow-x-auto border-2 border-cyan-500/50 shadow-lg animate-fade-in">
                                        <pre className="text-sm text-green-400 font-mono">{codeSnippets[algorithm]}</pre>
                                    </div>
                                )}

                                <div className="flex items-end justify-center gap-2 h-72 mb-6 bg-gradient-to-t from-gray-50 to-transparent rounded-xl p-4 border-2 border-gray-200">
                                    {currentArray.map((value, idx) => {
                                        const isSorted = sorted.includes(idx);
                                        const isComparing = comparing.includes(idx);
                                        const isHighlight = highlight.includes(idx);
                                        
                                        return (
                                            <div key={idx} className="flex flex-col items-center gap-2 group">
                                                <div
                                                    className={`w-12 md:w-16 rounded-t-xl transition-all duration-500 flex items-end justify-center pb-2 font-bold text-sm md:text-base shadow-lg text-white ${
                                                        isSorted
                                                            ? 'bg-gradient-to-t from-green-600 to-emerald-400 animate-bounce-once'
                                                            : isComparing
                                                            ? swapping 
                                                                ? 'bg-gradient-to-t from-red-600 to-orange-400 animate-pulse scale-110' 
                                                                : 'bg-gradient-to-t from-yellow-600 to-amber-400 scale-105'
                                                            : isHighlight
                                                            ? 'bg-gradient-to-t from-purple-600 to-pink-400'
                                                            : 'bg-gradient-to-t from-blue-600 to-cyan-400'
                                                    } ${isComparing || isHighlight ? 'transform -translate-y-2' : ''}`}
                                                    style={{ height: `${(value / maxValue) * 240}px` }}
                                                >
                                                    {value}
                                                </div>
                                                <div className={`text-xs font-semibold ${
                                                    isSorted ? 'text-green-600' : 
                                                    isComparing ? 'text-yellow-600' : 
                                                    'text-gray-500'
                                                }`}>
                                                    {idx}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {steps.length > 0 && (
                                    <div className="text-center mb-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-purple-300 shadow-lg">
                                        <p className="font-bold text-lg mb-1 text-purple-800">{steps[currentStep].description}</p>
                                        <p className="text-sm text-gray-700">
                                            Step {currentStep + 1} of {steps.length}
                                        </p>
                                        <div className="mt-3 flex justify-center gap-4 text-sm flex-wrap">
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded bg-gradient-to-t from-blue-600 to-cyan-400"></div>
                                                <span className="font-semibold text-gray-700">Unsorted</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded bg-gradient-to-t from-yellow-600 to-amber-400"></div>
                                                <span className="font-semibold text-gray-700">Comparing</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded bg-gradient-to-t from-green-600 to-emerald-400"></div>
                                                <span className="font-semibold text-gray-700">Sorted</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex flex-wrap gap-3 justify-center items-center">
                                    <button
                                        onClick={runAlgorithm}
                                        className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center gap-2 transform hover:scale-105"
                                    >
                                        <Zap />
                                        Run Algorithm
                                    </button>
                                    
                                    {steps.length > 0 && (
                                        <>
                                            <button
                                                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                                                disabled={currentStep === 0}
                                                className="px-4 py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                                            >
                                                <ChevronLeft />
                                            </button>
                                            
                                            <button
                                                onClick={() => setIsPlaying(!isPlaying)}
                                                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold flex items-center gap-2 hover:shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105"
                                            >
                                                {isPlaying ? <Pause /> : <Play />}
                                                {isPlaying ? 'Pause' : 'Play'}
                                            </button>
                                            
                                            <button
                                                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                                                disabled={currentStep === steps.length - 1}
                                                className="px-4 py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                                            >
                                                <ChevronRight />
                                            </button>
                                            
                                            <button
                                                onClick={reset}
                                                className="px-6 py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 flex items-center gap-2 transition-all transform hover:scale-105 font-bold"
                                            >
                                                <RotateCcw />
                                                Reset
                                            </button>
                                            
                                            <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl border-2 border-gray-300">
                                                <label className="text-sm font-semibold text-gray-700">Speed:</label>
                                                <input
                                                    type="range"
                                                    min="100"
                                                    max="2000"
                                                    step="100"
                                                    value={speed}
                                                    onChange={(e) => setSpeed(Number(e.target.value))}
                                                    className="w-32"
                                                />
                                                <span className="text-sm font-mono font-bold text-gray-700">{speed}ms</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}

                        {(category === 'sorting' || category === 'searching') && steps.length > 0 && (
                            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border-2 border-purple-500 shadow-2xl">
                                <div className="flex items-center gap-3 mb-6">
                                    <Trophy />
                                    <h3 className="text-2xl font-bold text-white">Performance Metrics</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                    <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl p-6 text-center border-2 border-cyan-400 transform hover:scale-105 transition-all shadow-lg">
                                        <div className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{stats.comparisons}</div>
                                        <div className="text-base text-cyan-100 font-bold">Comparisons</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-pink-600 to-rose-700 rounded-xl p-6 text-center border-2 border-pink-400 transform hover:scale-105 transition-all shadow-lg">
                                        <div className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{stats.swaps}</div>
                                        <div className="text-base text-pink-100 font-bold">Swaps</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl p-6 text-center border-2 border-green-400 transform hover:scale-105 transition-all shadow-lg">
                                        <div className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{array.length}</div>
                                        <div className="text-base text-green-100 font-bold">Array Size</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-xl p-6 border-2 border-purple-400 shadow-lg">
                                    <h4 className="font-bold text-xl mb-4 text-purple-200">Complexity Analysis</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base">
                                        <div className="bg-black/30 p-4 rounded-lg border border-cyan-500/50">
                                            <strong className="text-cyan-300 text-lg">Time Complexity:</strong>
                                            <div className="mt-2 font-mono text-white font-bold text-lg">
                                                {complexity[algorithm] && complexity[algorithm].time}
                                            </div>
                                        </div>
                                        <div className="bg-black/30 p-4 rounded-lg border border-pink-500/50">
                                            <strong className="text-pink-300 text-lg">Space Complexity:</strong>
                                            <div className="mt-2 font-mono text-white font-bold text-lg">
                                                {complexity[algorithm] && complexity[algorithm].space}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 text-center text-gray-600 text-sm">
                            <p>Built with React & Tailwind CSS | Interactive DSA Learning Platform</p>
                        </div>
                    </div>
                </div>
            );
        }

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
    </script>
</body>
</html>
