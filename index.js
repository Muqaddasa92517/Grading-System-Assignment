function showGrade() {

    let marks = Number(document.getElementById("marks").value);

    let output = document.getElementById("output");

    if (marks < 0 || marks > 100 || isNaN(marks)) {

        output.innerHTML = `
        <h2 class="invalid">Invalid Input ⚠️</h2>
        <p>Please enter a percentage between 0 and 100.</p>
        `;

        return;
    }

    let grade = "";
    let message = "";

    if (marks >= 90) {
        grade = "A+";
        message = "Excellent Performance 🌟";
    }

    else if (marks >= 80) {
        grade = "A";
        message = "Very Good Work 👏";
    }

    else if (marks >= 70) {
        grade = "B";
        message = "Good Job 👍";
    }

    else if (marks >= 60) {
        grade = "C";
        message = "Nice Effort 🙂";
    }

    else if (marks >= 50) {
        grade = "D";
        message = "You Passed ✔";
    }

    else {

        output.innerHTML = `
        <h2 class="fail">FAIL ❌</h2>
        <p>Work harder and try again.</p>
        `;

        return;
    }

    output.innerHTML = `
    <h2 class="pass">Grade : ${grade}</h2>
    <p><strong>Percentage:</strong> ${marks}%</p>
    <p>${message}</p>
    `;

}