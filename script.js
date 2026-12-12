const roles = [
        {
            name: "Data Engineer",
            keywords: ["python", "sql", "database", "data"],
            skills: ["python", "sql", "database"]
        },
        {
            name: "Forecasting Expert",
            keywords: ["forecasting", "prediction", "time series", "demand"],
            skills: ["forecasting", "statistics", "python"]
        },
        {
            name: "Frontend Developer",
            keywords: ["dashboard", "frontend", "website", "ui"],
            skills: ["html", "css", "javascript"]
        },
        {
            name: "Retail Expert",
            keywords: ["retail", "store", "sales", "product"],
            skills: ["retail", "sales", "product"]
        }
    ];
const employees = [
        {
            name: "Rahul Sharma",
            title: "Data Analyst",
            skills: ["python", "sql", "database"],
            projects: ["data management"]
        },
        {
            name: "Priya Verma",
            title: "Data Scientist",
            skills: ["forecasting", "statistics"],
            projects: ["sales forecasting"]
        },
        {
            name: "Aman Gupta",
            title: "Web Developer",
            skills: ["html", "css", "javascript"],
            projects: ["dashboard development"]
        },
        {
            name: "Neha Singh",
            title: "Sales Executive",
            skills: ["retail", "sales", "product"],
            projects: ["retail sales analysis"]
        },
        {
            name: "Kavya Mehta",
            title: "Finance Analyst",
            skills: ["excel", "python", "statistics"],
            projects: ["time series forecasting"]
        }
    ];
function startMatching() {

    const description = document
        .getElementById("projectDescription")
        .value.toLowerCase();

    if (description.trim() === "") {
        alert("Please enter project description!");
        return;
    }

    const roleSelect = document.getElementById("roleSelect");

roles.forEach(role => {
    const option = document.createElement("option");

    option.value = role.name;
    option.textContent = role.name;

    roleSelect.appendChild(option);
});
    const requiredRoles = roles.filter(role =>
        role.keywords.some(keyword =>
            description.includes(keyword)
        )
    );

    const results = document.getElementById("employeeResults");

    results.innerHTML = "<h2>AI Employee Matching Results</h2>";
    let filledRoles = 0;
    let hiringRoles = 0;
    requiredRoles.forEach(role => {

        results.innerHTML += `<h3>${role.name}</h3>`;

        const matched = employees.filter(employee => {

            const employeeData = [
                ...employee.skills,
                ...employee.projects
            ].join(" ").toLowerCase();

            return role.skills.some(skill =>
                employeeData.includes(skill)
            );
            console.log("Role:", role.name, "Skills:", role.skills);
        });
        console.log("Matched employees:", matched.length);
        if (matched.length > 0) {
            filledRoles++;
        } else {
            hiringRoles++;
        }
        if (matched.length === 0) {
            results.innerHTML +=
                "<p>No internal candidate found.</p>";
        }

        matched.forEach(employee => {
            const matchedSkills = role.skills.filter(skill =>
    employee.skills.includes(skill)
);

const matchScore = Math.round(
    (matchedSkills.length / role.skills.length) * 100
);
const missingSkills = role.skills.filter(skill =>
    !employee.skills.includes(skill)
);
const readinessStatus = missingSkills.length === 0
    ? "Ready for Role"
    : "Training Required";
            const hiddenTalent =
                employee.title !== role.name;

            results.innerHTML += `
                <div class="employee">
                    <h3>${employee.name}</h3>
                    <p>Current Job: ${employee.title}</p>
                    <p>Skills: ${employee.skills.join(", ")}</p>
                    <p>Previous Projects: ${employee.projects.join(", ")}</p>
                    <p>Matched Role: ${role.name}</p>
                    <p><b>Matching Score:</b> ${matchScore}%</p>
                    <p><b>Matched Skills:</b> ${matchedSkills.join(", ") || "Related project experience"}</p>
                    <p><b>Skills to Improve:</b> ${missingSkills.join(", ") || "No skill gap identified"}</p>
                    <p><b>Training Recommendation:</b> ${
    missingSkills.length > 0
    ? "Provide training in " + missingSkills.join(", ")
    : "Employee is ready for this role."
}</p>
<p><b>Readiness Status:</b> ${readinessStatus}</p>
                    <p>Status: ${hiddenTalent ? "Potential Hidden Talent" : "Skill Match"}</p>
                </div>
            `;
        });
    });
const gap = document.getElementById("gapAnalysis");

gap.innerHTML = `
    <h2>Skill Gap Analysis</h2>
    <p>Internally Filled Roles: ${filledRoles}</p>
    <p>External Hiring Required: ${hiringRoles}</p>
    <p>Recommendation: ${
        hiringRoles > 0
        ? "Train existing employees or hire externally."
        : "All required roles have internal candidates."
    }</p>
`;
document.getElementById("totalRoles").textContent = requiredRoles.length;
document.getElementById("filledRoles").textContent = filledRoles;
document.getElementById("hiringRoles").textContent = hiringRoles;

document.getElementById("totalRoles").textContent =
    requiredRoles.length;

document.getElementById("filledRoles").textContent =
    filledRoles;

document.getElementById("hiringRoles").textContent =
    hiringRoles;
}
function searchEmployees() {
    const searchValue = document
        .getElementById("employeeSearch")
        .value.trim().toLowerCase();

    const employeeCards = document.querySelectorAll(
        "#employeeResults .employee"
    );

    employeeCards.forEach(card => {
        const employeeData = card.textContent.toLowerCase();

        if (employeeData.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}
function clearEmployeeSearch() {
    document.getElementById("employeeSearch").value = "";

    const employeeCards = document.querySelectorAll(
        "#employeeResults .employee"
    );

    employeeCards.forEach(card => {
        card.style.display = "";
    });
}
function compareRoleEmployees() {
    const selectedRole = document.getElementById("roleSelect").value;
    const comparisonResults = document.getElementById("roleComparisonResults");

    if (!selectedRole) {
        comparisonResults.innerHTML = "<p>Please select a role first.</p>";
        return;
    }

    const role = roles.find(r => r.name === selectedRole);

    const matchedEmployees = employees.map(employee => {
        const matchedSkills = role.skills.filter(skill =>
            employee.skills.includes(skill)
        );

        const score = Math.round(
            (matchedSkills.length / role.skills.length) * 100
        );

        return { ...employee, matchedSkills, score };
    }).filter(employee => employee.score > 0)
      .sort((a, b) => b.score - a.score);
      matchedEmployees.forEach((employee, index) => {
    employee.rank = index + 1;
});
console.log(matchedEmployees);

    comparisonResults.innerHTML = `
        <h3>${selectedRole} - Employee Comparison</h3>
        ${
            matchedEmployees.length === 0
            ? "<p>No matching employees found.</p>"
            : matchedEmployees.map(employee => `
                <div class="employee">
                    <h4>${employee.name}</h4>
                    <p class="rank-badge ${
                      employee.rank === 1 ? "gold" :
                      employee.rank === 2 ? "silver" :
                      employee.rank === 3 ? "bronze" : ""
                    }">
                      🏆 Rank #${employee.rank}
                    </p>
                    <p>Current Role: ${employee.title}</p>
                    <p>Matched Skills: ${employee.matchedSkills.join(", ")}</p>
                    <p>Matching Score: ${employee.score}%</p>
                </div>
            `).join("")
        }
    `;
}