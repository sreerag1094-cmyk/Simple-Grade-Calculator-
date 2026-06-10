function calculateGrade() {
    // 1. Input Collection: Collect marks and convert them from strings to numbers
    let sub1 = Number(prompt("Enter marks for Subject 1 (0-100):"));
    let sub2 = Number(prompt("Enter marks for Subject 2 (0-100):"));
    let sub3 = Number(prompt("Enter marks for Subject 3 (0-100):"));
    let sub4 = Number(prompt("Enter marks for Subject 4 (0-100):"));
    let sub5 = Number(prompt("Enter marks for Subject 5 (0-100):"));

    // Quick validation to ensure the user typed actual numbers
    if (isNaN(sub1) || isNaN(sub2) || isNaN(sub3) || isNaN(sub4) || isNaN(sub5)) {
        alert("Invalid input! Please enter numerical values for all subjects.");
        return; 
    }

    // 2. Total Calculation
    let totalMarks = sub1 + sub2 + sub3 + sub4 + sub5;

    // 3. Average Calculation
    let average = totalMarks / 5;

    // 4. Grade Calculation using conditional statements
    let grade = "";

    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // 5. Displaying Results
    alert(`Results:\nTotal Marks: ${totalMarks}\nAverage: ${average}\nGrade: ${grade}`);
}
