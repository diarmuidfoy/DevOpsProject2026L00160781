
const StepCounter = require("../src/stepCounter");

describe("StepCounter", () => {
    let counter;

    beforeEach(() => {
        counter = new StepCounter();
    });

    // Step tracking tests

    test("starts with zero steps", () => {
        expect(counter.steps).toBe(0);
    });

    test("adds steps correctly", () => {
        counter.addSteps(2500);
        expect(counter.steps).toBe(2500);
    });

    test("rejects negative steps", () => {
        expect(() => counter.addSteps(-10)).toThrow();
    });

    test("rejects fractional steps", () => {
        expect(() => counter.addSteps(10.5)).toThrow();
    });

    // Daily goal tests

    test("sets a daily step goal", () => {
        counter.setDailyGoal(8000);
        expect(counter.dailyGoal).toBe(8000);
    });

    test("rejects an invalid daily goal", () => {
        expect(() => counter.setDailyGoal(0)).toThrow();
    });

    // Progress tests

    test("calculates progress towards the goal", () => {
        counter.addSteps(5000);
        expect(counter.progress()).toBe(50);
    });

    test("does not show progress above 100 percent", () => {
        counter.addSteps(12000);
        expect(counter.progress()).toBe(100);
    });

    // Distance and calorie tests

    test("calculates distance walked", () => {
        counter.addSteps(10000);
        expect(counter.distanceKm()).toBe(7.62);
    });

    test("calculates estimated calories burned", () => {
        counter.addSteps(10000);
        expect(counter.calories()).toBe(350);
    });

    // Goal notification tests

    test("notifies when the daily goal is reached", () => {
        const notification = jest.fn();

        counter.onGoalReached(notification);
        counter.addSteps(10000);

        expect(notification).toHaveBeenCalledTimes(1);
    });

    test("does not notify more than once for the same daily goal", () => {
        const notification = jest.fn();

        counter.onGoalReached(notification);
        counter.addSteps(10000);
        counter.addSteps(1000);

        expect(notification).toHaveBeenCalledTimes(1);
    });

    test("rejects an invalid notification callback", () => {
        expect(() => counter.onGoalReached("not a function")).toThrow();
    });

    // User settings tests

    test("updates user weight settings", () => {
        counter.updateSettings({ weightKg: 80 });
        expect(counter.weightKg).toBe(80);
    });

    test("updates stride length settings", () => {
        counter.updateSettings({ strideLengthM: 0.8 });
        expect(counter.strideLengthM).toBe(0.8);
    });

    test("uses updated settings when calculating calories", () => {
        counter.updateSettings({ weightKg: 80 });
        counter.addSteps(10000);

        expect(counter.calories()).toBe(400);
    });

    test("rejects an invalid user weight", () => {
        expect(() => counter.updateSettings({ weightKg: 0 })).toThrow();
    });

    test("rejects an invalid stride length", () => {
        expect(() => counter.updateSettings({ strideLengthM: 0 })).toThrow();
    });

    test("updates the daily goal through user settings", () => {
        counter.updateSettings({ dailyGoal: 8000 });
        expect(counter.dailyGoal).toBe(8000);
    });

    test("rejects an invalid daily goal through user settings", () => {
        expect(() => counter.updateSettings({ dailyGoal: 0 })).toThrow();
    });

    // Daily history tests

    test("saves daily steps to history", () => {
        counter.addSteps(8500);
        counter.endDay("2026-12-01");

        expect(counter.history).toEqual([
            { date: "2026-12-01", steps: 8500 }
        ]);
    });

    test("resets the step count after ending the day", () => {
        counter.addSteps(8500);
        counter.endDay("2026-12-01");

        expect(counter.steps).toBe(0);
    });

    test("resets the goal notification status after ending the day", () => {
        counter.addSteps(10000);
        counter.endDay("2026-12-01");

        expect(counter.goalReached).toBe(false);
    });

    test("updates an existing history entry instead of duplicating it", () => {
        counter.addSteps(5000);
        counter.endDay("2026-12-01");

        counter.addSteps(7000);
        counter.endDay("2026-12-01");

        expect(counter.history).toHaveLength(1);
        expect(counter.history[0].steps).toBe(7000);
    });

    test("rejects an invalid history date", () => {
        expect(() => counter.endDay("invalid-date")).toThrow();
    });

    // Weekly summary tests

    test("calculates a weekly activity summary", () => {
        counter.addSteps(5000);
        counter.endDay("2026-12-01");

        counter.addSteps(8000);
        counter.endDay("2026-12-02");

        counter.addSteps(10000);
        counter.endDay("2026-12-03");

        const summary = counter.weeklySummary("2026-12-03");

        expect(summary.totalSteps).toBe(23000);
        expect(summary.daysTracked).toBe(3);
        expect(summary.averageSteps).toBe(7667);
        expect(summary.bestDay).toEqual({
            date: "2026-12-03",
            steps: 10000
        });
    });

    test("returns an empty summary when no history exists", () => {
        const summary = counter.weeklySummary("2026-12-03");

        expect(summary.totalSteps).toBe(0);
        expect(summary.daysTracked).toBe(0);
        expect(summary.averageSteps).toBe(0);
        expect(summary.bestDay).toBeNull();
    });

    test("rejects an invalid weekly summary date", () => {
        expect(() => counter.weeklySummary("invalid-date")).toThrow();
    });

    test("excludes history older than seven days", () => {
        counter.addSteps(4000);
        counter.endDay("2026-11-25");

        counter.addSteps(6000);
        counter.endDay("2026-12-01");

        const summary = counter.weeklySummary("2026-12-03");

        expect(summary.totalSteps).toBe(6000);
        expect(summary.daysTracked).toBe(1);
    });
});
