const aiBtn = document.getElementById("aiSummaryBtn");
const aiOutput = document.getElementById("aiOutput");

// -------------------------------
// AI SUMMARY FUNCTION
// -------------------------------
aiBtn.addEventListener("click", generateAISummary);

function generateAISummary() {
    if (tasks.length === 0) {
        aiOutput.innerHTML = "<b>No tasks yet.</b> Add some tasks to get an AI summary.";
        return;
    }

    let completed = tasks.filter(t => t.completed);
    let pending = tasks.filter(t => !t.completed);

    let high = tasks.filter(t => t.priority === "High" && !t.completed);
    let medium = tasks.filter(t => t.priority === "Medium" && !t.completed);
    let low = tasks.filter(t => t.priority === "Low" && !t.completed);

    let summary = `
        <h3>📌 AI Task Summary</h3>
        <b>Total Tasks:</b> ${tasks.length}<br>
        <b>Completed:</b> ${completed.length}<br>
        <b>Pending:</b> ${pending.length}<br><br>
    `;

    // High Priority Section
    if (high.length > 0) {
        summary += "<h4>🔥 High Priority (Finish First)</h4><ul>";
        high.forEach(t => summary += `<li>${t.text}</li>`);
        summary += "</ul><br>";
    }

    // Medium
    if (medium.length > 0) {
        summary += "<h4>⚡ Medium Priority</h4><ul>";
        medium.forEach(t => summary += `<li>${t.text}</li>`);
        summary += "</ul><br>";
    }

    // Low
    if (low.length > 0) {
        summary += "<h4>🌿 Low Priority</h4><ul>";
        low.forEach(t => summary += `<li>${t.text}</li>`);
        summary += "</ul><br>";
    }

    // Productivity Tips
    summary += `
        <h3>💡 Productivity Tips</h3>
        <ul>
            <li>Start with <b>High Priority</b> tasks to reduce mental load.</li>
            <li>Use the 50–10 rule: 50 minutes focus, 10 minutes break.</li>
            <li>Break large tasks into smaller actionable steps.</li>
            <li>Finish one task fully before moving to the next.</li>
        </ul><br>
    `;

    // Recommended Order (AI logic)
    summary += "<h3>🧠 Recommended Task Order</h3><ol>";
    let ordered = [...tasks]
        .filter(t => !t.completed)
        .sort((a, b) => priorityValue(b.priority) - priorityValue(a.priority));

    ordered.forEach(t => summary += `<li>${t.text} <i>(${t.priority})</i></li>`);
    summary += "</ol><br>";

    // AI Rewriting
    summary += "<h3>✨ Improved Task Clarity</h3><ul>";
    tasks.forEach(t => summary += `<li>${rewriteTask(t.text)}</li>`);
    summary += "</ul>";

    aiOutput.innerHTML = summary;
}

// -------------------------------
// HELPER FUNCTIONS
// -------------------------------
function priorityValue(priority) {
    if (priority === "High") return 3;
    if (priority === "Medium") return 2;
    return 1;
}

// AI rewrite logic
function rewriteTask(text) {
    let result = text.trim();
    result = result.charAt(0).toUpperCase() + result.slice(1);

    if (!result.startsWith("Complete") && !result.startsWith("Finish") && !result.startsWith("Prepare")) {
        result = "Complete: " + result;
    }

    result += " (today)";
    return result;
}
