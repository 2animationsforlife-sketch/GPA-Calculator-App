/* ========================================
   GRADEPATH - GPA CALCULATOR & PREDICTOR
   JavaScript Logic
   ======================================== */

// ========================================
// DATA STRUCTURES & GLOBAL VARIABLES
// ========================================

// Array to store all classes (core data structure)
let classes = [];

// Array to store predicted classes (temporary)
let predictedClasses = [];

// Array to store GPA history for trend visualization
let gpaHistory = [];

// Chart.js instance for GPA trend
let gpaChart = null;

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function () {
    console.log("GradePath initialized");
    loadDataFromLocalStorage();
    populateWhatIfDropdown();
    initializeGPAChart();
});

// ========================================
// SECTION NAVIGATION
// ========================================

/**
 * Switch between different sections of the application
 * @param {string} sectionName - Name of the section to display
 */
function switchSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    // Remove active class from all nav buttons
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));

    // Show selected section
    const sectionId = sectionName + '-section';
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Mark button as active
    event.target.classList.add('active');

    // Special handling for sections that need data refresh
    if (sectionName === 'classes') {
        displayClasses();
    } else if (sectionName === 'what-if') {
        populateWhatIfDropdown();
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// ========================================
// FEATURE 1: CLASS MANAGEMENT SYSTEM
// ========================================

/**
 * Add a new class from the form
 * Validates input before adding
 * @param {Event} event - Form submission event
 */
function addClassFromForm(event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById('class-name').value.trim();
    const grade = parseFloat(document.getElementById('class-grade').value);
    const credits = parseFloat(document.getElementById('class-credits').value);
    const level = document.getElementById('class-level').value;

    // Clear previous error messages
    clearErrorMessages();

    // Validation
    let isValid = true;

    if (!name) {
        showError('name-error', 'Class name is required');
        isValid = false;
    }

    if (isNaN(grade) || grade < 0 || grade > 100) {
        showError('grade-error', 'Grade must be between 0 and 100');
        isValid = false;
    }

    if (isNaN(credits) || credits <= 0) {
        showError('credits-error', 'Credits must be greater than 0');
        isValid = false;
    }

    if (!level) {
        showError('level-error', 'Course level is required');
        isValid = false;
    }

    if (!isValid) return;

    // Create class object
    const newClass = {
        id: Date.now(), // Unique identifier
        name: name,
        grade: grade,
        credits: credits,
        level: level
    };

    // Add to array
    classes.push(newClass);

    // Show success message
    showSuccessMessage('add-success-msg', `"${name}" added successfully!`);

    // Reset form
    document.getElementById('add-class-form').reset();

    // Save to localStorage
    saveDataToLocalStorage();

    // Log for IA purposes (demonstrates data structures)
    console.log("Class added:", newClass);
    console.log("Total classes:", classes.length);
}

/**
 * Delete a class by ID
 * @param {number} classId - ID of class to delete
 */
function deleteClass(classId) {
    if (confirm('Are you sure you want to delete this class?')) {
        classes = classes.filter(c => c.id !== classId);
        displayClasses();
        saveDataToLocalStorage();
        console.log("Class deleted. Remaining classes:", classes.length);
    }
}

/**
 * Edit a class (prompts for new grade)
 * @param {number} classId - ID of class to edit
 */
function editClass(classId) {
    const classToEdit = classes.find(c => c.id === classId);
    if (!classToEdit) return;

    const newGrade = prompt(`Enter new grade for ${classToEdit.name} (current: ${classToEdit.grade}%):`, classToEdit.grade);

    if (newGrade === null) return; // User cancelled

    const gradeNum = parseFloat(newGrade);

    if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
        alert('Invalid grade. Please enter a value between 0 and 100.');
        return;
    }

    classToEdit.grade = gradeNum;
    displayClasses();
    saveDataToLocalStorage();
    console.log("Class edited:", classToEdit);
}

/**
 * Display all classes in a formatted table
 * Demonstrates use of loops and data structures
 */
function displayClasses() {
    const container = document.getElementById('classes-container');

    if (classes.length === 0) {
        container.innerHTML = '<p class="placeholder-text">No classes added yet. <a href="#" onclick="switchSection(\'add-class\')">Add a class</a></p>';
        return;
    }

    let html = '<div class="table-wrapper"><table>';
    html += '<thead><tr><th>Class Name</th><th>Grade</th><th>Credits</th><th>Level</th><th>Actions</th></tr></thead><tbody>';

    // Loop through classes (demonstrates array iteration)
    classes.forEach(classObj => {
        const levelClass = classObj.level === 'AP' ? 'ap' : classObj.level === 'Honors' ? 'honors' : 'regular';
        html += `
            <tr class="class-row">
                <td class="class-name">${escapeHtml(classObj.name)}</td>
                <td class="class-grade">${classObj.grade}%</td>
                <td class="class-credits">${classObj.credits}</td>
                <td class="class-level ${levelClass}">${classObj.level}</td>
                <td class="class-actions">
                    <button class="btn btn-secondary" onclick="editClass(${classObj.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteClass(${classObj.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table></div>';

    // Add summary statistics
    const avgGrade = calculateAverageGrade();
    const totalCredits = classes.reduce((sum, c) => sum + c.credits, 0);

    html += `
        <div style="margin-top: 1.5rem; padding: 1rem; background-color: var(--bg-light); border-radius: 8px;">
            <p><strong>Total Classes:</strong> ${classes.length}</p>
            <p><strong>Average Grade:</strong> ${avgGrade.toFixed(2)}%</p>
            <p><strong>Total Credits:</strong> ${totalCredits}</p>
        </div>
    `;

    container.innerHTML = html;
}

/**
 * Calculate average grade across all classes
 * @returns {number} Average grade percentage
 */
function calculateAverageGrade() {
    if (classes.length === 0) return 0;
    const sum = classes.reduce((total, c) => total + c.grade, 0);
    return sum / classes.length;
}

// ========================================
// FEATURE 2: GPA CALCULATION SYSTEM
// ========================================

/**
 * Convert a percentage grade to a 4.0 GPA value
 * Uses the specified grade scale
 * @param {number} grade - Percentage grade (0-100)
 * @returns {number} GPA value on 4.0 scale
 */
function gradeToGPA(grade) {
    if (grade >= 90) return 4.0;
    if (grade >= 80) return 3.0;
    if (grade >= 70) return 2.0;
    if (grade >= 60) return 1.0;
    return 0.0;
}

/**
 * Calculate weighted multiplier based on course level
 * @param {string} level - Course level (Regular, Honors, AP)
 * @returns {number} Weight multiplier
 */
function getLevelWeight(level) {
    if (level === 'AP') return 1.0;
    if (level === 'Honors') return 0.5;
    return 0.0; // Regular
}

/**
 * Calculate both unweighted and weighted GPA
 * Core algorithm demonstrating conditional logic and mathematical operations
 * @param {Array} classArray - Array of class objects to calculate GPA for
 * @returns {Object} Object with unweighted and weighted GPA
 */
function calculateGPA(classArray) {
    if (classArray.length === 0) {
        return { unweighted: 0, weighted: 0 };
    }

    let unweightedSum = 0;
    let weightedSum = 0;
    let totalCredits = 0;

    // Loop through each class and accumulate GPA values
    classArray.forEach(classObj => {
        const gpaValue = gradeToGPA(classObj.grade);
        const weight = getLevelWeight(classObj.level);
        const credits = classObj.credits;

        // Unweighted: GPA value × credits
        unweightedSum += gpaValue * credits;

        // Weighted: (GPA value + weight) × credits
        // But maximum weighted GPA is 5.0
        const weightedValue = Math.min(gpaValue + weight, 5.0);
        weightedSum += weightedValue * credits;

        totalCredits += credits;
    });

    // Calculate final GPAs by dividing by total credits
    const unweightedGPA = totalCredits > 0 ? unweightedSum / totalCredits : 0;
    const weightedGPA = totalCredits > 0 ? weightedSum / totalCredits : 0;

    return {
        unweighted: parseFloat(unweightedGPA.toFixed(4)),
        weighted: parseFloat(weightedGPA.toFixed(4))
    };
}

/**
 * Calculate and display current GPA
 * Also adds to GPA history for trend tracking
 */
function calculateAndDisplayGPA() {
    if (classes.length === 0) {
        showError('gpa-error-msg', 'Please add at least one class to calculate GPA');
        document.getElementById('gpa-results').classList.add('hidden');
        return;
    }

    // Calculate GPA
    const gpa = calculateGPA(classes);

    // Display results
    document.getElementById('unweighted-gpa').textContent = gpa.unweighted.toFixed(2);
    document.getElementById('weighted-gpa').textContent = gpa.weighted.toFixed(2);
    document.getElementById('gpa-results').classList.remove('hidden');
    document.getElementById('gpa-error-msg').classList.add('hidden');

    // Add to history for trend tracking
    const timestamp = new Date().toLocaleTimeString();
    gpaHistory.push({
        time: timestamp,
        unweighted: gpa.unweighted,
        weighted: gpa.weighted
    });

    // Update chart
    updateGPAChart();

    console.log("GPA calculated:", gpa);
    console.log("GPA History length:", gpaHistory.length);
}

// ========================================
// FEATURE 3: GPA PREDICTION SYSTEM
// ========================================

/**
 * Add a predicted class temporarily
 * Does not permanently save to classes array
 * @param {Event} event - Form submission event
 */
function addPredictedClass(event) {
    event.preventDefault();

    const name = document.getElementById('predict-name').value.trim();
    const grade = parseFloat(document.getElementById('predict-grade').value);
    const credits = parseFloat(document.getElementById('predict-credits').value);
    const level = document.getElementById('predict-level').value;

    // Validation
    if (!name || isNaN(grade) || grade < 0 || grade > 100 || isNaN(credits) || credits <= 0 || !level) {
        alert('Please fill in all fields correctly');
        return;
    }

    // Add to predicted array
    const predictedClass = {
        id: Date.now(),
        name: name,
        grade: grade,
        credits: credits,
        level: level
    };

    predictedClasses.push(predictedClass);

    // Reset form
    document.getElementById('predict-form').reset();

    // Display predicted classes and recalculate
    displayPredictedClasses();
    calculatePredictedGPA();
}

/**
 * Display all predicted classes
 */
function displayPredictedClasses() {
    const container = document.getElementById('predicted-classes-container');

    if (predictedClasses.length === 0) {
        container.innerHTML = '';
        return;
    }

    let html = '<h3>Predicted Classes</h3>';
    html += '<div class="table-wrapper"><table>';
    html += '<thead><tr><th>Class Name</th><th>Grade</th><th>Credits</th><th>Level</th><th>Actions</th></tr></thead><tbody>';

    predictedClasses.forEach(classObj => {
        html += `
            <tr>
                <td>${escapeHtml(classObj.name)}</td>
                <td>${classObj.grade}%</td>
                <td>${classObj.credits}</td>
                <td>${classObj.level}</td>
                <td>
                    <button class="btn btn-danger" onclick="removePredictedClass(${classObj.id})">Remove</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

/**
 * Remove a predicted class
 * @param {number} classId - ID of predicted class to remove
 */
function removePredictedClass(classId) {
    predictedClasses = predictedClasses.filter(c => c.id !== classId);
    displayPredictedClasses();
    calculatePredictedGPA();
}

/**
 * Calculate predicted GPA combining current and predicted classes
 */
function calculatePredictedGPA() {
    if (classes.length === 0 && predictedClasses.length === 0) {
        document.getElementById('predicted-gpa-results').classList.add('hidden');
        return;
    }

    // Combine current and predicted classes
    const combinedClasses = [...classes, ...predictedClasses];
    const gpa = calculateGPA(combinedClasses);

    // Display results
    document.getElementById('predicted-unweighted').textContent = gpa.unweighted.toFixed(2);
    document.getElementById('predicted-weighted').textContent = gpa.weighted.toFixed(2);
    document.getElementById('predicted-gpa-results').classList.remove('hidden');
}

/**
 * Clear all predictions
 */
function clearPredictions() {
    predictedClasses = [];
    document.getElementById('predict-form').reset();
    document.getElementById('predicted-classes-container').innerHTML = '';
    document.getElementById('predicted-gpa-results').classList.add('hidden');
}

// ========================================
// FEATURE 4: TARGET GPA GOAL CALCULATOR
// ========================================

/**
 * Calculate required grade to reach target GPA
 * Uses mathematical algorithm to determine needed average
 * @param {Event} event - Form submission event
 */
function calculateTargetGPA(event) {
    event.preventDefault();

    const targetGPA = parseFloat(document.getElementById('target-gpa').value);
    const futureCredits = parseFloat(document.getElementById('future-credits').value);

    // Clear errors
    document.getElementById('target-error-msg').innerHTML = '';
    document.getElementById('target-results').classList.add('hidden');

    // Validation
    if (isNaN(targetGPA) || targetGPA < 0 || targetGPA > 4.0) {
        document.getElementById('target-error-msg').textContent = 'Target GPA must be between 0 and 4.0';
        return;
    }

    if (isNaN(futureCredits) || futureCredits <= 0) {
        document.getElementById('target-error-msg').textContent = 'Future credits must be greater than 0';
        return;
    }

    if (classes.length === 0) {
        document.getElementById('target-error-msg').textContent = 'Please add at least one class first';
        return;
    }

    // Calculate current GPA sum
    let currentGPASum = 0;
    let currentTotalCredits = 0;

    classes.forEach(classObj => {
        const gpaValue = gradeToGPA(classObj.grade);
        currentGPASum += gpaValue * classObj.credits;
        currentTotalCredits += classObj.credits;
    });

    // Calculate required GPA for future classes
    // Formula: (targetGPA * (currentCredits + futureCredits) - currentGPASum) / futureCredits
    const requiredGPAForFuture = (targetGPA * (currentTotalCredits + futureCredits) - currentGPASum) / futureCredits;

    // Convert GPA back to percentage
    const requiredPercentage = gpaToPercentage(requiredGPAForFuture);

    // Display results
    const resultText = `
        To achieve a ${targetGPA.toFixed(2)} GPA after taking ${futureCredits} more credits,
        you need an average grade of <strong>${requiredPercentage.toFixed(2)}%</strong> in your future classes.
    `;

    document.getElementById('target-result-text').innerHTML = resultText;
    document.getElementById('required-grade').textContent = requiredPercentage.toFixed(2);
    document.getElementById('target-results').classList.remove('hidden');

    console.log("Target GPA calculation:", { targetGPA, requiredPercentage });
}

/**
 * Convert GPA value back to percentage (approximation)
 * @param {number} gpa - GPA value
 * @returns {number} Approximate percentage
 */
function gpaToPercentage(gpa) {
    // Inverse mapping of gradeToGPA function
    if (gpa >= 4.0) return 95;
    if (gpa >= 3.0) return 85;
    if (gpa >= 2.0) return 75;
    if (gpa >= 1.0) return 65;
    return 50;
}

// ========================================
// FEATURE 5: PERFORMANCE SUGGESTIONS SYSTEM
// ========================================

/**
 * Generate personalized GPA improvement suggestions
 * Finds lowest grades and simulates improvements
 * Demonstrates algorithm design and data analysis
 */
function generateSuggestions() {
    const container = document.getElementById('suggestions-container');
    const errorMsg = document.getElementById('suggestions-error-msg');

    if (classes.length === 0) {
        errorMsg.textContent = 'Please add at least one class to receive suggestions';
        return;
    }

    errorMsg.innerHTML = '';
    let html = '';

    // Get current GPA
    const currentGPA = calculateGPA(classes);

    // Sort classes by grade (ascending) to find lowest grades
    const sortedClasses = [...classes].sort((a, b) => a.grade - b.grade);

    // Generate suggestions for top 3 lowest grades
    const suggestionsCount = Math.min(3, sortedClasses.length);

    for (let i = 0; i < suggestionsCount; i++) {
        const classObj = sortedClasses[i];

        // Skip if grade is already 90 or above
        if (classObj.grade >= 90) continue;

        // Simulate improving this class to 90%
        const simulatedClasses = classes.map(c =>
            c.id === classObj.id ? { ...c, grade: 90 } : c
        );

        const simulatedGPA = calculateGPA(simulatedClasses);
        const difference = simulatedGPA.weighted - currentGPA.weighted;

        // Only show if there's a meaningful improvement
        if (difference > 0.01) {
            html += `
                <div class="suggestion-item">
                    <h4>📚 ${escapeHtml(classObj.name)}</h4>
                    <p>Improving <strong>${escapeHtml(classObj.name)}</strong> from <strong>${classObj.grade}%</strong> to <strong>90%</strong> 
                    would increase your weighted GPA by <strong>+${difference.toFixed(2)}</strong> 
                    (from ${currentGPA.weighted.toFixed(2)} to ${simulatedGPA.weighted.toFixed(2)}).</p>
                </div>
            `;
        }
    }

    // If no suggestions generated, show a motivational message
    if (html === '') {
        html = `
            <div class="suggestion-item">
                <h4>🌟 You're Doing Great!</h4>
                <p>Your grades are already quite high! Keep maintaining your excellent performance. 
                Continue focusing on your studies to maintain or improve further.</p>
            </div>
        `;
    }

    container.innerHTML = html;
}

// ========================================
// FEATURE 6: WHAT-IF SIMULATOR
// ========================================

/**
 * Populate the What-If dropdown with current classes
 */
function populateWhatIfDropdown() {
    const dropdown = document.getElementById('whatif-class');

    // Keep the default option
    dropdown.innerHTML = '<option value="">-- Select a Class --</option>';

    if (classes.length === 0) return;

    classes.forEach(classObj => {
        const option = document.createElement('option');
        option.value = classObj.id;
        option.textContent = `${classObj.name} (Current: ${classObj.grade}%)`;
        dropdown.appendChild(option);
    });
}

/**
 * Simulate changing a class grade temporarily
 * Shows the impact on GPA without saving
 * @param {Event} event - Form submission event
 */
function simulateWhatIf(event) {
    event.preventDefault();

    const classId = parseInt(document.getElementById('whatif-class').value);
    const newGrade = parseFloat(document.getElementById('whatif-grade').value);

    // Validation
    if (!classId || isNaN(newGrade) || newGrade < 0 || newGrade > 100) {
        showError('whatif-error-msg', 'Please select a class and enter a valid grade');
        return;
    }

    // Get current GPA
    const currentGPA = calculateGPA(classes);

    // Create simulated classes array with changed grade
    const simulatedClasses = classes.map(c =>
        c.id === classId ? { ...c, grade: newGrade } : c
    );

    const simulatedGPA = calculateGPA(simulatedClasses);
    const difference = simulatedGPA.weighted - currentGPA.weighted;
    const sign = difference >= 0 ? '+' : '';

    // Display results
    document.getElementById('whatif-current-gpa').textContent = currentGPA.weighted.toFixed(2);
    document.getElementById('whatif-simulated-gpa').textContent = simulatedGPA.weighted.toFixed(2);
    document.getElementById('whatif-difference').textContent = sign + difference.toFixed(2);
    document.getElementById('whatif-results').classList.remove('hidden');
    document.getElementById('whatif-error-msg').innerHTML = '';

    console.log("What-If simulation:", { currentGPA, simulatedGPA, difference });
}

// ========================================
// FEATURE 7: DATA PERSISTENCE
// ========================================

/**
 * Save class data to browser's LocalStorage
 * Allows data to persist between sessions
 */
function saveDataToLocalStorage() {
    const data = {
        classes: classes,
        gpaHistory: gpaHistory
    };

    try {
        localStorage.setItem('gradepathData', JSON.stringify(data));
        showSuccessMessage('data-status-msg', 'Data saved to LocalStorage successfully!');
        console.log("Data saved to LocalStorage");
    } catch (error) {
        showError('data-error-msg', 'Failed to save data to LocalStorage: ' + error.message);
        console.error("LocalStorage save error:", error);
    }
}

/**
 * Load class data from browser's LocalStorage
 */
function loadDataFromLocalStorage() {
    try {
        const data = localStorage.getItem('gradepathData');
        if (data) {
            const parsed = JSON.parse(data);
            classes = parsed.classes || [];
            gpaHistory = parsed.gpaHistory || [];
            console.log("Data loaded from LocalStorage:", classes.length, "classes");
            showSuccessMessage('data-status-msg', 'Data loaded from LocalStorage');
        }
    } catch (error) {
        console.error("LocalStorage load error:", error);
    }
}

/**
 * Download class data as a JSON file
 * User can save this file locally for backup
 */
function downloadDataAsJSON() {
    const data = {
        classes: classes,
        gpaHistory: gpaHistory,
        exportDate: new Date().toLocaleString()
    };

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `gradepath-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showSuccessMessage('data-status-msg', 'Data downloaded as JSON file');
    console.log("Data exported as JSON");
}

/**
 * Trigger file input for loading JSON data
 */
function triggerFileUpload() {
    document.getElementById('file-input').click();
}

/**
 * Load class data from a JSON file
 * @param {Event} event - File input change event
 */
function loadDataFromJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);
            classes = data.classes || [];
            gpaHistory = data.gpaHistory || [];
            displayClasses();
            showSuccessMessage('data-status-msg', 'Data loaded from JSON file successfully!');
            console.log("Data loaded from JSON file:", classes.length, "classes");
        } catch (error) {
            showError('data-error-msg', 'Error reading JSON file: ' + error.message);
            console.error("JSON load error:", error);
        }
    };

    reader.readAsText(file);
}

// ========================================
// FEATURE 8: GPA TREND VISUALIZATION
// ========================================

/**
 * Initialize the GPA trend chart using Chart.js
 */
function initializeGPAChart() {
    const ctx = document.getElementById('gpa-chart').getContext('2d');

    gpaChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: gpaHistory.map(h => h.time),
            datasets: [
                {
                    label: 'Unweighted GPA',
                    data: gpaHistory.map(h => h.unweighted),
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Weighted GPA',
                    data: gpaHistory.map(h => h.weighted),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5.0,
                    min: 0
                }
            }
        }
    });
}

/**
 * Update the GPA trend chart with new data
 */
function updateGPAChart() {
    if (!gpaChart) return;

    gpaChart.data.labels = gpaHistory.map(h => h.time);
    gpaChart.data.datasets[0].data = gpaHistory.map(h => h.unweighted);
    gpaChart.data.datasets[1].data = gpaHistory.map(h => h.weighted);
    gpaChart.update();
}

// ========================================
// ADVANCED FEATURES (OPTIONAL)
// ========================================

/**
 * Check scholarship eligibility based on GPA
 * Different thresholds for different scholarship types
 */
function checkScholarshipEligibility() {
    const container = document.getElementById('scholarship-results');

    if (classes.length === 0) {
        container.innerHTML = '<p class="error-msg" style="display: block;">Please add classes to check eligibility.</p>';
        return;
    }

    const gpa = calculateGPA(classes);
    let html = '<div>';

    // Define scholarship thresholds (example values)
    const scholarships = [
        { name: 'Merit Scholarship (Full Ride)', minGPA: 3.8, minUnweighted: 3.8 },
        { name: 'Honor Scholarship', minGPA: 3.5, minUnweighted: 3.5 },
        { name: 'Achievement Scholarship', minGPA: 3.2, minUnweighted: 3.2 },
        { name: 'Dean\'s Scholarship', minGPA: 3.0, minUnweighted: 3.0 }
    ];

    scholarships.forEach(scholarship => {
        const eligible = gpa.weighted >= scholarship.minGPA && gpa.unweighted >= scholarship.minUnweighted;
        const status = eligible ? '✓ Eligible' : '✗ Not Eligible';
        const statusClass = eligible ? 'eligible' : 'not-eligible';

        html += `
            <p style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                <strong>${scholarship.name}</strong> (GPA: ${scholarship.minGPA}) - 
                <span class="${statusClass}">${status}</span>
            </p>
        `;
    });

    html += `
        <p style="margin-top: 1rem; color: var(--text-gray);">
            Your Current Weighted GPA: <strong>${gpa.weighted.toFixed(2)}</strong> / 5.0<br>
            Your Current Unweighted GPA: <strong>${gpa.unweighted.toFixed(2)}</strong> / 4.0
        </p>
    </div>`;

    container.innerHTML = html;
}

/**
 * Check honor roll status
 */
function checkHonorRoll() {
    const container = document.getElementById('honor-results');

    if (classes.length === 0) {
        container.innerHTML = '<p class="error-msg" style="display: block;">Please add classes to check honor roll status.</p>';
        return;
    }

    const gpa = calculateGPA(classes);
    const avgGrade = calculateAverageGrade();

    let html = '<div>';

    // Honor roll criteria
    const honorRolls = [
        { name: 'President\'s List', minGPA: 4.0, minUnweighted: 3.9 },
        { name: 'Dean\'s List', minGPA: 3.8, minUnweighted: 3.7 },
        { name: 'Honor Roll', minGPA: 3.5, minUnweighted: 3.5 }
    ];

    let qualified = false;

    honorRolls.forEach(honor => {
        const eligible = gpa.weighted >= honor.minGPA && gpa.unweighted >= honor.minUnweighted;
        if (eligible) qualified = true;

        const status = eligible ? '✓ Achieved' : '✗ Not Achieved';
        html += `<p style="padding: 0.5rem 0;"><strong>${honor.name}</strong>: ${status}</p>`;
    });

    if (!qualified) {
        html += '<p style="margin-top: 1rem; color: var(--text-gray);">Keep working towards honor roll status!</p>';
    }

    html += `
        <p style="margin-top: 1rem; color: var(--text-gray);">
            Your Current Weighted GPA: <strong>${gpa.weighted.toFixed(2)}</strong> / 5.0<br>
            Your Average Grade: <strong>${avgGrade.toFixed(2)}</strong>%
        </p>
    </div>`;

    container.innerHTML = html;
}

/**
 * Generate semester comparison report
 */
function generateSemesterComparison() {
    const container = document.getElementById('semester-results');
    const metric = document.getElementById('semester-select').value;

    if (classes.length === 0) {
        container.innerHTML = '<p class="error-msg" style="display: block;">Please add classes to generate a report.</p>';
        return;
    }

    const gpa = calculateGPA(classes);
    const avgGrade = calculateAverageGrade();

    let html = '<div>';

    if (metric === 'avg') {
        html += `
            <p><strong>Average Grade:</strong> ${avgGrade.toFixed(2)}%</p>
            <p><strong>Trend:</strong> ${avgGrade >= 90 ? 'Excellent 🌟' : avgGrade >= 80 ? 'Very Good 👍' : avgGrade >= 70 ? 'Good 📈' : 'Needs Improvement 📉'}</p>
        `;
    } else if (metric === 'weighted') {
        html += `
            <p><strong>Weighted GPA:</strong> ${gpa.weighted.toFixed(2)} / 5.0</p>
            <p><strong>Performance Level:</strong> ${gpa.weighted >= 4.5 ? 'Outstanding' : gpa.weighted >= 4.0 ? 'Excellent' : gpa.weighted >= 3.5 ? 'Very Good' : 'Good'}</p>
        `;
    } else if (metric === 'unweighted') {
        html += `
            <p><strong>Unweighted GPA:</strong> ${gpa.unweighted.toFixed(2)} / 4.0</p>
            <p><strong>Performance Level:</strong> ${gpa.unweighted >= 3.8 ? 'Outstanding' : gpa.unweighted >= 3.5 ? 'Excellent' : gpa.unweighted >= 3.0 ? 'Very Good' : 'Good'}</p>
        `;
    }

    html += `
        <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--text-gray);">
            Total Classes: ${classes.length} | Total Credits: ${classes.reduce((sum, c) => sum + c.credits, 0)}
        </p>
    </div>`;

    container.innerHTML = html;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Display an error message
 * @param {string} elementId - ID of error element
 * @param {string} message - Error message to display
 */
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.add('show');
    }
}

/**
 * Clear all error messages
 */
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-msg');
    errorElements.forEach(elem => {
        elem.textContent = '';
        elem.classList.remove('show');
    });
}

/**
 * Display a success message
 * @param {string} elementId - ID of success message element
 * @param {string} message - Success message to display
 */
function showSuccessMessage(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.add('show');
        // Auto-hide after 3 seconds
        setTimeout(() => {
            element.classList.remove('show');
        }, 3000);
    }
}

/**
 * Escape HTML special characters to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

console.log("GradePath JavaScript loaded successfully");
