export const registerTaskEvents = (socket) => {
  socket.on('start-task', (payload) => {
    console.log(`[${new Date().toISOString()}] Task started:`, payload.taskName);

    const steps = [
      { name: 'Validating input data', duration: 1800 },
      { name: 'Connecting to external API', duration: 2200 },
      { name: 'Streaming & processing chunks', duration: 2800 },
      { name: 'Saving results to database', duration: 1600 },
      { name: 'Generating final report', duration: 1400 },
      { name: 'Finalizing & cleaning up', duration: 1200 },
    ];

    let currentStepIndex = 0;

    const processNextStep = () => {
      if (currentStepIndex >= steps.length) {
        // Task completed
        socket.emit('task-complete', {
          message: 'Task completed successfully',
          completedAt: new Date().toISOString(),
        });
        console.log(`Task completed for socket ${socket.id}`);
        return;
      }

      const currentStep = steps[currentStepIndex];

      // Send progress update
      socket.emit('task-progress', {
        step: currentStep.name,
        progress: Math.round((currentStepIndex / steps.length) * 100),
      });

      // Simulate work duration
      setTimeout(() => {
        currentStepIndex++;
        processNextStep();
      }, currentStep.duration);
    };

    // Start processing
    processNextStep();
  });
};