
function heavyTask() {
    // Simulate a heavy task by blocking the main thread for a short duration
    const start = Date.now();
    while (Date.now() - start < 20000) {
        // Busy wait
    }
    console.log("Heavy task completed.");
}

heavyTask();
