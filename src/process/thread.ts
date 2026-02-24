import systemBus from '@kernel/system_bus';

export class Thread {
    run() { 
        console.log(`[Process:Thread] Running task...`);
        systemBus.sendSignal('Thread', 42);
    }
}
export default Thread;
