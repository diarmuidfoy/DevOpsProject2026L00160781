
const StepCounter = require("../src/stepCounter");

describe("StepCounter", () => {
    let counter;

    beforeEach(() => {
        counter = new StepCounter();
    });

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

    test("sets a daily step goal", () => {
        counter.setDailyGoal(8000);
        expect(counter.dailyGoal).toBe(8000);
    });

    test("rejects an invalid daily goal", () => {
        expect(() => counter.setDailyGoal(0)).toThrow();
    });

    test("calculates progress towards the goal", () => {
        counter.addSteps(5000);
        expect(counter.progress()).toBe(50);
    });

    test("does not show progress above 100 percent", () => {
        counter.addSteps(12000);
        expect(counter.progress()).toBe(100);
    });

    test("calculates distance walked", () => {
        counter.addSteps(10000);
        expect(counter.distanceKm()).toBe(7.62);
    });

    test("calculates estimated calories burned", () => {
        counter.addSteps(10000);
        expect(counter.calories()).toBe(350);
    });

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

        test("rejects an invalid notification callback", () => {
        expect(() => counter.onGoalReached("not a function")).toThrow();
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
});
