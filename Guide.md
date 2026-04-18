# GradePath – Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No internet connection required (except for initial Chart.js load)

### Step 1: Open the Application
1. Locate `index.html` in the project folder
2. Double-click to open in your default browser
3. OR right-click → "Open With" → Select your browser
4. You should see the GradePath welcome screen

---

## 📚 Basic Workflow

### Step 2: Add Your First Class
1. Click the **"Add Class"** button in the navigation
2. Fill in the form:
   - **Class Name**: Type a class name (e.g., "Mathematics")
   - **Grade (%)**: Enter a percentage 0-100 (e.g., 92)
   - **Credits**: Enter credit hours (e.g., 1)
   - **Course Level**: Select from dropdown (e.g., "AP")
3. Click **"Add Class"** button
4. You should see a success message

### Step 3: Add More Classes
Repeat Step 2 several times. Add classes like:
- Mathematics: 92%, AP, 1 credit
- English: 87%, Honors, 1 credit
- Biology: 85%, Regular, 1 credit
- Chemistry: 88%, AP, 1 credit
- Physical Education: 95%, Regular, 0.5 credit

### Step 4: View Your Classes
1. Click **"View Classes"** in the navigation
2. See all your classes in a table format
3. Notice the summary statistics at the bottom
4. You can click **"Edit"** to change a grade or **"Delete"** to remove a class

### Step 5: Calculate Your GPA
1. Click **"Calculate GPA"** in the navigation
2. Click the **"Calculate GPA"** button
3. View your results:
   - **Unweighted GPA**: On standard 4.0 scale
   - **Weighted GPA**: On enhanced 5.0 scale
4. See your GPA trend chart (updates with each calculation)

---

## 🔮 Try Advanced Features

### Predict Your Future GPA
1. Go to **"Predict GPA"** section
2. Add predicted classes:
   - Class Name: "Physics"
   - Expected Grade: 90%
   - Credits: 1
   - Level: "AP"
3. Click **"Add Predicted Class"**
4. You'll see your predicted GPA combining current + future classes
5. Add more predicted classes to explore different scenarios
6. Click **"Clear Predictions"** to reset

### Set a GPA Goal
1. Go to **"Target Goal"** section
2. Enter:
   - **Target GPA**: 3.5 (on 4.0 scale)
   - **Future Credits**: 4
3. Click **"Calculate Required Grade"**
4. See what grade you need in future classes
5. Try different scenarios (e.g., 3.8 GPA, 2 credits)

### Get Improvement Suggestions
1. Go to **"Suggestions"** section
2. Click **"Generate Suggestions"**
3. See personalized recommendations:
   - Your lowest grades are identified
   - Shows how much your GPA would improve
   - Example: "Improving Chemistry from 82% to 90% would increase your GPA by 0.18"

### Use the What-If Simulator
1. Go to **"What-If"** section
2. From dropdown, select a class (e.g., "Mathematics (Current: 92%)")
3. Enter a hypothetical new grade (e.g., 95)
4. Click **"Simulate"**
5. See:
   - Current Weighted GPA
   - Simulated Weighted GPA
   - The difference
6. Try different scenarios without changing your real data

### Check Scholarship Eligibility
1. Go to **"Data"** section (bottom)
2. Scroll to "Scholarship Eligibility Checker"
3. Click **"Check Eligibility"**
4. See which scholarships you qualify for based on your current GPA

### Check Honor Roll Status
1. In the same **"Data"** section
2. Click **"Check Status"** under Honor Roll Predictor
3. See if you're on President's List, Dean's List, or Honor Roll

### Generate Semester Report
1. In the **"Data"** section
2. Choose a metric from the dropdown (e.g., "Weighted GPA")
3. Click **"Generate Report"**
4. See your performance analysis

---

## 💾 Saving Your Data

### Method 1: Auto-Save (LocalStorage)
- Your data automatically saves to your browser's LocalStorage
- As long as you don't clear browser data, your classes persist
- Data survives browser restart

### Method 2: Export as JSON File
1. Go to **"Data"** section
2. Click **"Download as JSON"**
3. A file like `gradepath-data-2026-04-15.json` will download
4. Save this file somewhere safe as a backup

### Method 3: Load Data Later
To restore your data later:
1. Go to **"Data"** section
2. Click **"Load from File"**
3. Select your JSON file
4. Your data will be restored

---

## 🧪 Testing Scenarios

### Scenario 1: Straight A Student
**Add these classes**:
- Math: 98%, AP, 1
- English: 97%, Honors, 1
- Science: 96%, Regular, 1

**Expected Result**: Very high GPA (3.9+)

### Scenario 2: Mixed Performance
**Add these classes**:
- Strong class: 92%, AP, 1
- Average class: 78%, Regular, 1
- Another strong: 88%, Honors, 1

**What to try**: Use suggestions to see how improving the 78% would help

### Scenario 3: Future Planning
**Add current classes**, then:
1. Go to Predict GPA
2. Add predicted classes (e.g., 85%, 80%, 90%)
3. See impact on overall GPA
4. Use Target Goal to find required grade

### Scenario 4: What-If Analysis
1. View your current GPA
2. Go to What-If section
3. Change your lowest grade to 95%
4. See the improvement
5. Experiment with other scenarios

---

## ⚙️ Features Overview

| Feature | Location | What It Does |
|---------|----------|--------------|
| Add Class | "Add Class" nav button | Create new class record |
| View Classes | "View Classes" nav button | See all classes in table |
| Calculate GPA | "Calculate GPA" nav button | Get current GPA values |
| Predict GPA | "Predict GPA" nav button | See future GPA scenarios |
| Target Goal | "Target Goal" nav button | Find required grades |
| Suggestions | "Suggestions" nav button | Get improvement ideas |
| What-If | "What-If" nav button | Simulate grade changes |
| Data Management | "Data" nav button | Save/load/backup data |

---

## 🐛 Troubleshooting

### Problem: Can't add a class
**Solution**: 
- Check that all fields are filled
- Grade must be 0-100
- Credits must be positive
- Select a course level
- Check browser console for errors (F12)

### Problem: GPA looks wrong
**Solution**:
- Verify your grades were entered correctly
- Remember AP courses add 1.0 to weighted GPA
- Calculate button must be clicked
- Try with the sample data in this guide

### Problem: Data disappeared after refresh
**Solution**:
- Your browser might have cleared LocalStorage
- If you exported JSON, use "Load from File" to restore
- Always download JSON backup periodically

### Problem: Chart not showing
**Solution**:
- This requires internet (Chart.js library from CDN)
- Try a different browser
- Check F12 console for errors

### Problem: Edit/Delete buttons not working
**Solution**:
- Make sure you're on "View Classes" section
- Try refreshing the page (Ctrl+R)
- Ensure JavaScript is enabled in browser

---

## 💡 Tips & Tricks

### Tip 1: Fractional Credits
You can enter fractional credits like 0.5 for half-credit courses
- Example: "PE" with 0.5 credits

### Tip 2: Multiple What-If Scenarios
Create screenshots of different What-If scenarios to compare
- Use Print Screen or browser dev tools

### Tip 3: Regular GPA Calculations
Click "Calculate GPA" multiple times to build GPA history
- Chart shows trend over time

### Tip 4: Backup Strategy
1. Export JSON weekly
2. Store files in cloud (OneDrive, Google Drive)
3. Keep local copy as well

### Tip 5: Share Data
You can export JSON and share with parents/advisors
- They can import it in their browser to see same data

---

## 🎓 Using for Academic Planning

### For College Preparation
1. Calculate current GPA
2. Set target college GPA requirement
3. Use Target Goal to find required grades
4. Follow suggestions to improve
5. Track progress with GPA trend

### For Semester Planning
1. Add expected classes for next semester
2. Use Predict GPA to see outcomes
3. Adjust predicted grades to find realistic targets
4. Check scholarship eligibility

### For Grade Negotiation
1. Track all your hard work
2. Export data to show parents/teachers
3. Demonstrate mathematical accuracy
4. Use What-If to show potential improvements

---

## 🎯 Example: Complete Workflow

### Scenario: "I want a 3.7 GPA"

**Step 1**: Add your current classes
- Math: 92% (AP, 1 credit)
- English: 86% (Honors, 1 credit)  
- Biology: 84% (Regular, 1 credit)

**Step 2**: Calculate current GPA
- Result: Unweighted 3.33, Weighted 3.83

**Step 3**: Set target goal
- Target: 3.7 GPA
- Future credits: 2
- Required grade: 92%

**Step 4**: Get suggestions
- Improve English (86% → 90% = +0.14 GPA boost)
- Improve Biology (84% → 90% = +0.22 GPA boost)

**Step 5**: Predict future
- Add predicted classes with 92% grades
- See new predicted GPA = 3.73 ✓

**Step 6**: Visualize success
- Chart shows progression
- Export data for records

---

## 📊 Data Backup Checklist

- [ ] Initial data entry complete
- [ ] Tested all features
- [ ] First JSON export downloaded
- [ ] Screenshot of current GPA
- [ ] Test data restore from JSON
- [ ] Weekly backups established
- [ ] Shared with academic advisor (optional)

---

## 🎬 First Steps Summary

1. **Open** `index.html` in browser ✓
2. **Add** at least 3-5 classes ✓
3. **View** your classes ✓
4. **Calculate** your current GPA ✓
5. **Try** one advanced feature ✓
6. **Save** your data as JSON ✓
7. **Explore** other features at your pace ✓

---

## 📞 Need Help?

Refer to:
1. **README.md** - Full feature documentation
2. **IA_DOCUMENTATION.md** - Technical details
3. **Browser Console** (F12) - Error messages
4. **Code Comments** - Inline documentation

---

## 🚀 You're Ready to Go!

**GradePath is now ready to help you track and improve your academic performance.**

Start by adding your classes and exploring the features. Each calculation helps you understand your academic standing better.

**Good luck with your grades! 🎓**

---

**Need to reset everything?**
- Clear browser data in Settings → Clear browsing data → Cookies and cached images
- This will erase LocalStorage, giving you a fresh start

**Want to experiment without losing data?**
- Export as JSON first
- Make changes
- Import the JSON to restore original state

---

Last Updated: 2026-04-15  
Application Version: 1.0  
Ready for Use ✓
