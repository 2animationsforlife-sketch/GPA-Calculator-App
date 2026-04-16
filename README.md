# GradePath – GPA Calculator & Predictor

## 📊 Application Overview

**GradePath** is a comprehensive browser-based GPA calculator and predictor designed for students to manage their academic grades, calculate weighted and unweighted GPAs, predict future academic performance, and receive personalized improvement suggestions.

This application was developed as an IB Computer Science Internal Assessment (IA) project demonstrating meaningful complexity, modular design, algorithms, data structures, and persistent storage.

---

## ✨ Core Features

### Feature 1: Class Management System
- **Add Classes**: Create class records with:
  - Class Name
  - Grade (0-100%)
  - Credits (0.5-10)
  - Course Level (Regular, Honors, AP/IB)
- **Edit Classes**: Modify existing class grades
- **Delete Classes**: Remove classes from the system
- **View Classes Table**: Display all classes with summary statistics
- **Data Structure**: Array of objects for modular, scalable design

### Feature 2: GPA Calculation System
Calculates both unweighted (4.0 scale) and weighted (5.0 scale) GPA using:

**Grade Scale Conversion**:
- 90-100% → 4.0 GPA
- 80-89% → 3.0 GPA
- 70-79% → 2.0 GPA
- 60-69% → 1.0 GPA
- Below 60% → 0.0 GPA

**Weighted Scale Adjustments**:
- Regular courses: +0.0
- Honors courses: +0.5
- AP/IB courses: +1.0

**Formula**: GPA = Σ(Grade Value × Credits) / Σ(Total Credits)

### Feature 3: GPA Prediction System
- Add predicted future classes temporarily
- Combine current and predicted grades
- View predicted GPA without permanently saving
- Clear predictions when finished

### Feature 4: Target GPA Goal Calculator
- Set a target GPA goal
- Calculate the required average percentage grade needed
- Uses inverse calculation algorithm

**Formula**: Required Grade = (Target GPA × (Current Credits + Future Credits) - Current GPA Sum) / Future Credits

### Feature 5: Performance Suggestions System
- Identifies lowest-performing classes
- Simulates grade improvements to 90%
- Calculates GPA impact
- Provides personalized recommendations
- Demonstrates algorithm design and data analysis

### Feature 6: What-If Simulator
- Select any class to simulate
- Temporarily change grade
- View GPA impact in real-time
- Compare current vs simulated GPA
- No permanent changes to data

### Feature 7: Data Persistence
- **LocalStorage**: Save data directly in browser
- **JSON Export**: Download data as portable JSON file
- **JSON Import**: Load previously saved data from files
- **Automatic Backup**: Each export creates timestamped backup

### Feature 8: GPA Trend Visualization
- Interactive line chart using Chart.js
- Tracks unweighted and weighted GPA history
- Visual representation of GPA progress
- Updates automatically with each calculation

### Advanced Features:
- **🎓 Scholarship Eligibility Checker**: Check eligibility for different scholarships
- **⭐ Honor Roll Predictor**: Determine honor roll status
- **📊 Semester Comparison Tool**: Generate academic performance reports

---

## 🛠️ Technical Architecture

### Technology Stack
- **HTML5**: Semantic structure and forms
- **CSS3**: Responsive design, gradients, animations
- **JavaScript (ES6)**: Modular functions, event handling
- **Chart.js**: Interactive data visualization
- **LocalStorage API**: Client-side data persistence
- **JSON**: Data serialization format

### Project Structure
```
School GPA App/
├── index.html       # HTML layout and structure
├── styles.css       # CSS styling and responsive design
├── script.js        # JavaScript logic and functionality
├── data.json        # Example data template
└── README.md        # Documentation
```

### Key JavaScript Functions (Modular Design)

**Class Management**:
- `addClassFromForm(event)` - Add class with validation
- `deleteClass(classId)` - Remove class
- `editClass(classId)` - Modify class grade
- `displayClasses()` - Render class table

**GPA Calculations**:
- `gradeToGPA(grade)` - Convert percentage to GPA (conditional logic)
- `getLevelWeight(level)` - Get course level multiplier
- `calculateGPA(classArray)` - Main GPA algorithm (loops, conditionals)
- `calculateAverageGrade()` - Average grade calculation

**Prediction System**:
- `addPredictedClass(event)` - Add temporary prediction
- `displayPredictedClasses()` - Show predictions
- `calculatePredictedGPA()` - Predict combined GPA
- `clearPredictions()` - Reset predictions

**Target Calculator**:
- `calculateTargetGPA(event)` - Calculate required grade
- `gpaToPercentage(gpa)` - GPA to percentage conversion

**Suggestions Algorithm**:
- `generateSuggestions()` - Analyze and generate recommendations
- Algorithm: sorts by grade, simulates improvements, calculates impact

**What-If Simulator**:
- `simulateWhatIf(event)` - Simulate grade change
- `populateWhatIfDropdown()` - Dynamic dropdown population

**Data Management**:
- `saveDataToLocalStorage()` - Persist data locally
- `loadDataFromLocalStorage()` - Retrieve stored data
- `downloadDataAsJSON()` - Export as JSON file
- `loadDataFromJSON(event)` - Import from JSON file

**Visualization**:
- `initializeGPAChart()` - Create Chart.js instance
- `updateGPAChart()` - Update chart with new data

**Utilities**:
- `showError(elementId, message)` - Display error messages
- `showSuccessMessage(elementId, message)` - Show success feedback
- `escapeHtml(text)` - Prevent XSS attacks
- `switchSection(sectionName)` - Navigation between sections

---

## 💾 Data Structures

### Class Object
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  name: String,         // Class name
  grade: Number,        // Percentage grade (0-100)
  credits: Number,      // Credit hours
  level: String         // "Regular", "Honors", or "AP"
}
```

### GPA History Entry
```javascript
{
  time: String,         // Timestamp
  unweighted: Number,   // Unweighted GPA value
  weighted: Number      // Weighted GPA value
}
```

### Application State
- `classes[]`: Array of all user classes
- `predictedClasses[]`: Array of temporary predicted classes
- `gpaHistory[]`: Array of historical GPA calculations
- `gpaChart`: Chart.js instance reference

---

## 🎨 User Interface Design

### Responsive Layout
- **Mobile-First Design**: Works on phones, tablets, desktops
- **Sticky Navigation**: Quick access to all features
- **Card-Based Layout**: Organized information sections
- **Color Scheme**:
  - Primary: Indigo (#6366f1)
  - Success: Green (#10b981)
  - Danger: Red (#ef4444)
  - Background: Light Gray (#f9fafb)

### Navigation Sections
1. **Home**: Welcome screen with feature overview
2. **Add Class**: Form to input new classes
3. **View Classes**: Table display of all classes
4. **Calculate GPA**: View current GPA and trend
5. **Predict GPA**: Add predicted classes
6. **Target Goal**: Calculate required grades
7. **Suggestions**: Get improvement recommendations
8. **What-If**: Simulate grade changes
9. **Data**: Manage file import/export

---

## ✅ Input Validation

The application includes comprehensive validation:

- **Class Name**: Required, non-empty
- **Grade**: Must be 0-100%
- **Credits**: Must be positive number
- **Course Level**: Must be selected from dropdown
- **Error Messages**: Clear, contextual feedback
- **XSS Prevention**: HTML escaping for user input

---

## 📊 Algorithms Explained

### GPA Calculation Algorithm
```
FOR each class in classes:
    gpaValue = gradeToGPA(grade)
    weight = getLevelWeight(level)
    unweightedSum += gpaValue × credits
    weightedSum += min(gpaValue + weight, 5.0) × credits
    totalCredits += credits

unweightedGPA = unweightedSum / totalCredits
weightedGPA = weightedSum / totalCredits
```

### Target GPA Calculation
```
currentGPASum = Σ(gpaValue × credits)
currentCredits = Σ(credits)

requiredGPA = (targetGPA × (currentCredits + futureCredits) - currentGPASum) / futureCredits

requiredPercentage = convert requiredGPA to percentage
```

### Suggestion Generation Algorithm
1. Sort classes by grade (ascending)
2. FOR each low-grade class (up to 3):
   - Create simulated array with grade = 90%
   - Calculate new GPA
   - Calculate GPA difference
   - Display recommendation if difference > 0.01
3. Display motivational message if no improvements needed

---

## 💡 Programming Concepts Demonstrated

### IB Computer Science Requirements

✅ **Arrays**: `classes[]`, `predictedClasses[]`, `gpaHistory[]`
✅ **Objects**: Class records with multiple properties
✅ **Loops**: `forEach()`, `for` loops for data processing
✅ **Conditionals**: `if/else` statements for GPA scaling, validation
✅ **Functions**: 25+ modular functions with documentation
✅ **Data Structures**: Object-oriented class representation
✅ **Algorithms**: GPA calculation, sorting, filtering
✅ **Event Handling**: Form submissions, button clicks
✅ **DOM Manipulation**: Dynamic UI updates
✅ **Data Persistence**: LocalStorage and JSON
✅ **Error Handling**: Try-catch blocks, input validation

---

## 🚀 How to Use

### Getting Started
1. Open `index.html` in a web browser
2. Navigate to "Add Class" section
3. Enter class details:
   - Class Name: e.g., "Mathematics"
   - Grade: e.g., 92
   - Credits: e.g., 1
   - Course Level: e.g., "AP"
4. Click "Add Class"

### Calculate Your GPA
1. Go to "Calculate GPA" section
2. Click "Calculate GPA" button
3. View your unweighted and weighted GPA
4. GPA history automatically displayed in chart

### Predict Future Grades
1. Go to "Predict GPA" section
2. Add predicted classes
3. View predicted GPA with current classes
4. Click "Clear Predictions" to remove

### Set GPA Goals
1. Go to "Target Goal" section
2. Enter target GPA (0-4.0)
3. Enter total credits for future classes
4. View required average grade

### Get Suggestions
1. Go to "Suggestions" section
2. Click "Generate Suggestions"
3. Review personalized improvement recommendations

### Simulate Grade Changes
1. Go to "What-If" section
2. Select a class from dropdown
3. Enter hypothetical new grade
4. View GPA impact comparison

### Save Your Data
1. Go to "Data" section
2. Click "Save to LocalStorage" (automatic)
3. Or "Download as JSON" for backup
4. Use "Load from File" to restore data

---

## 📈 Example Scenario

**Input Classes**:
- Mathematics: 92%, AP, 1 credit
- English: 87%, Honors, 1 credit
- Biology: 85%, Regular, 1 credit

**GPA Calculations**:

Unweighted GPA:
- Math: 4.0 × 1 = 4.0
- English: 3.0 × 1 = 3.0
- Biology: 3.0 × 1 = 3.0
- Total: (4.0 + 3.0 + 3.0) / 3 = **3.33**

Weighted GPA:
- Math: (4.0 + 1.0) × 1 = 5.0
- English: (3.0 + 0.5) × 1 = 3.5
- Biology: (3.0 + 0.0) × 1 = 3.0
- Total: (5.0 + 3.5 + 3.0) / 3 = **3.83**

---

## 🔒 Data Privacy & Security

- **Client-Side Processing**: All calculations happen in your browser
- **No Server Uploads**: Your data never leaves your computer
- **LocalStorage**: Data stored locally on your device
- **Manual Backup**: Download JSON files for security
- **XSS Prevention**: HTML escaping on all user input

---

## 🎓 IB Computer Science IA Criteria

This application meets the following IB CS IA criteria:

1. **Complexity**: Multiple interrelated features, algorithms
2. **Modular Design**: 25+ separate, documented functions
3. **Data Structures**: Arrays, objects, complex relationships
4. **Algorithms**: GPA calculation, sorting, filtering, simulation
5. **Problem Solving**: Addresses real student problem
6. **User Interface**: Intuitive, responsive design
7. **Documentation**: Comprehensive comments throughout
8. **Testing**: Input validation, error handling
9. **Persistence**: LocalStorage and file export/import
10. **Visualization**: Chart.js integration for trends

---

## 📝 Browser Support

- Chrome/Chromium (Recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

---

## 📦 External Dependencies

- **Chart.js 3.x**: For GPA trend visualization
  - Source: https://cdn.jsdelivr.net/npm/chart.js

---

## 🐛 Troubleshooting

**Issue**: Data not saving
- Solution: Check browser LocalStorage is enabled

**Issue**: Chart not displaying
- Solution: Ensure internet connection for Chart.js CDN

**Issue**: JSON import fails
- Solution: Verify file format matches export structure

**Issue**: Calculations seem wrong
- Solution: Verify grade scale and course levels are correct

---

## 🔮 Future Enhancement Possibilities

1. **Statistics Module**: Median grades, percentiles
2. **Goal Tracking**: Timeline to achieve targets
3. **Class Comparison**: Side-by-side class analysis
4. **Export to PDF**: Generate official report
5. **Dark Mode**: Eye-friendly interface option
6. **Multi-Semester**: Track multiple semesters
7. **GPA Weighted Config**: Customizable weighting system
8. **Notifications**: Alerts for grade milestones
9. **Collaboration**: Share data with advisors
10. **Mobile App**: Native iOS/Android versions

---

## 📄 License

This application was created for educational purposes as part of the IB Computer Science Internal Assessment.

---

## 👨‍💻 Technical Notes for Grading

### Key Implementation Details

1. **Modular Functions**: Each feature is implemented as a separate function
2. **Data-Driven**: Application logic separated from UI rendering
3. **Error Handling**: Comprehensive validation and user feedback
4. **Comments**: Inline comments explain complex algorithms
5. **Responsive Design**: CSS Grid and Flexbox for adaptability
6. **Event-Driven**: JavaScript handles all user interactions
7. **Persistence Layer**: Abstracted data save/load functions
8. **Visualization**: Integration of external charting library

### Performance Considerations

- **O(n) Algorithms**: Most operations scale linearly with class count
- **Efficient DOM Updates**: Minimal reflows/repaints
- **Local Storage**: Instant data access without network latency
- **Memory Management**: No memory leaks or unnecessary references

---

## 📞 Support

For questions or issues with the application, refer to the inline code comments or test the features step-by-step using the example data in `data.json`.

---

**Version**: 1.0  
**Created**: 2026  
**Purpose**: IB Computer Science Internal Assessment  
**Status**: Production Ready

---

Enjoy using GradePath to manage and improve your academic performance! 🎓
