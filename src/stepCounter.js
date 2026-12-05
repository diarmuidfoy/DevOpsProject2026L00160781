
class StepCounter {
    constructor(settings = {}) {
        this.steps = 0;
        this.dailyGoal = settings.dailyGoal || 10000;
        this.weightKg = settings.weightKg || 70;
        this.strideLengthM = settings.strideLengthM || 0.762;
        this.goalReached = false;
        this.goalCallbacks = [];
        this.history = [];
    }

    // Add steps to the daily total
    addSteps(count) {
        if (!Number.isInteger(count) || count < 0) {
            throw new Error("Steps must be a non-negative whole number");
        }

        this.steps += count;

        if (this.steps >= this.dailyGoal && !this.goalReached) {
            this.goalReached = true;
            this.goalCallbacks.forEach(callback => callback());
        }

        return this.steps;
    }

    // Set a new daily step goal
    setDailyGoal(goal) {
        if (!Number.isInteger(goal) || goal <= 0) {
            throw new Error("Daily goal must be a positive whole number");
        }

        this.dailyGoal = goal;
        this.goalReached = this.steps >= this.dailyGoal;

        return this.dailyGoal;
    }

    // Calculate progress towards the daily goal
    progress() {
        return Math.min(100, Math.round((this.steps / this.dailyGoal) * 100));
    }

    // Calculate distance walked in kilometres
    distanceKm() {
        return Number(((this.steps * this.strideLengthM) / 1000).toFixed(2));
    }

    // Estimate calories burned
    calories() {
        return Number((this.steps * this.weightKg * 0.0005).toFixed(2));
    }

    // Register a notification when the daily goal is reached
    onGoalReached(callback) {
        if (typeof callback !== "function") {
            throw new Error("Callback must be a function");
        }

        this.goalCallbacks.push(callback);
    }

    // Update user settings
    updateSettings(settings = {}) {
        if (settings.weightKg !== undefined) {
            if (typeof settings.weightKg !== "number" || settings.weightKg <= 0) {
                throw new Error("Weight must be a positive number");
            }
            this.weightKg = settings.weightKg;
        }

        if (settings.strideLengthM !== undefined) {
            if (typeof settings.strideLengthM !== "number" || settings.strideLengthM <= 0) {
                throw new Error("Stride length must be a positive number");
            }
            this.strideLengthM = settings.strideLengthM;
        }

        if (settings.dailyGoal !== undefined) {
            this.setDailyGoal(settings.dailyGoal);
        }
    }

    // Save the current day's steps and reset the counter
    endDay(date = new Date()) {
        const dateString = date instanceof Date
            ? date.toISOString().slice(0, 10)
            : date;

        if (
            typeof dateString !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(dateString) ||
            Number.isNaN(Date.parse(dateString)) ||
            new Date(`${dateString}T00:00:00Z`).toISOString().slice(0, 10) !== dateString
        ) {
            throw new Error("Date must be a valid YYYY-MM-DD date");
        }

        const existingDay = this.history.find(
            day => day.date === dateString
        );

        if (existingDay) {
            existingDay.steps = this.steps;
        } else {
            this.history.push({
                date: dateString,
                steps: this.steps
            });
        }

        this.steps = 0;
        this.goalReached = false;

        return this.history;
    }

    // Calculate activity over the last seven days
    weeklySummary(date = new Date()) {
        const dateString = date instanceof Date
            ? date.toISOString().slice(0, 10)
            : date;

        if (
            typeof dateString !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(dateString) ||
            Number.isNaN(Date.parse(dateString)) ||
            new Date(`${dateString}T00:00:00Z`).toISOString().slice(0, 10) !== dateString
        ) {
            throw new Error("Date must be a valid YYYY-MM-DD date");
        }

        const endDate = new Date(`${dateString}T00:00:00Z`);
        const startDate = new Date(endDate);
        startDate.setUTCDate(startDate.getUTCDate() - 6);

        const week = this.history.filter(day => {
            const dayDate = new Date(`${day.date}T00:00:00Z`);
            return dayDate >= startDate && dayDate <= endDate;
        });

        const totalSteps = week.reduce(
            (total, day) => total + day.steps, 0
        );

        const bestDay = week.reduce(
            (best, day) => day.steps > (best?.steps ?? 0) ? day : best,
            null
        );

        return {
            totalSteps,
            daysTracked: week.length,
            averageSteps: week.length
                ? Math.round(totalSteps / week.length)
                : 0,
            bestDay
        };
    }
}

if (typeof module !== "undefined") {
    module.exports = StepCounter;
}
