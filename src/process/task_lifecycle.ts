import systemBus from '@kernel/system_bus';

export class TaskLifecycle {
    run() { 
        console.log(`[Process:TaskLifecycle] Running task...`);
        systemBus.sendSignal('TaskLifecycle', 42);
    }
}
export default TaskLifecycle;
