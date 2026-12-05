
// Create a new Step Counter
const counter = new StepCounter();

// Get today's date in YYYY-MM-DD format
function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Update the information displayed on the webpage
function updateDisplay() {
    document.getElementById("steps").textContent =
        counter.steps.toLocaleString();

    document.getElementById("goalText").textContent =
        `Daily goal: ${counter.dailyGoal.toLocaleString()} steps`;

    document.getElementById("progressText").textContent =
        `${counter.progress()}% completed`;

    document.getElementById("progressBar").style.width =
        `${counter.progress()}%`;

    document.getElementById("distance").textContent =
        `${counter.distanceKm()} km`;

    document.getElementById("calories").textContent =
        counter.calories().toLocaleString();

    document.getElementById("goalInput").value =
        counter.dailyGoal;
}

// Add 1,000 steps
document.getElementById("addSteps").addEventListener("click", () => {
    try {
        const totalSteps = counter.addSteps(1000);

        console.info(`[Step Counter] Added 1,000 steps. Total: ${totalSteps}`);

        updateDisplay();
    } catch (error) {
        console.error("[Step Counter] Failed to add steps:", error);
        alert("Unable to add steps. Please try again.");
    }
});

// Update the daily goal
document.getElementById("updateGoal").addEventListener("click", () => {
    const newGoal = Number(
        document.getElementById("goalInput").value
    );

    try {
        counter.setDailyGoal(newGoal);

        console.info(`[Step Counter] Daily goal updated to ${newGoal} steps.`);

        updateDisplay();
    } catch (error) {
        console.warn("[Step Counter] Invalid daily goal:", error.message);
        alert(error.message);
    }
});

// Finish the day and save the steps to history
document.getElementById("endDay").addEventListener("click", () => {
    if (!confirm("Are you sure you want to finish today?")) {
        console.info("[Step Counter] Finish day cancelled by user.");
        return;
    }

    try {
        const completedSteps = counter.steps;
        const today = getToday();

        counter.endDay(today);

        console.info(
            `[Step Counter] Day completed. ${completedSteps} steps saved for ${today}.`
        );

        updateDisplay();
        updateWeeklySummary();

        alert("Today's steps have been saved to history.");
    } catch (error) {
        console.error("[Step Counter] Failed to save daily history:", error);
        alert("Unable to save today's steps. Please try again.");
    }
});

// Display the weekly activity summary
function updateWeeklySummary() {
    const summary = counter.weeklySummary(getToday());

    document.getElementById("weeklySteps").textContent =
        `Total steps: ${summary.totalSteps.toLocaleString()}`;

    document.getElementById("weeklyAverage").textContent =
        `Daily average: ${summary.averageSteps.toLocaleString()}`;

    document.getElementById("bestDay").textContent =
        summary.bestDay
            ? `Best day: ${summary.bestDay.date} (${summary.bestDay.steps.toLocaleString()} steps)`
            : "Best day: None";
}

// Display initial information
updateDisplay();
updateWeeklySummary();

console.info("[Step Counter] Application started successfully.");
