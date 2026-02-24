import systemBus from '@kernel/system_bus';

export class WaitQueue {
    run() { 
        console.log(`[Process:WaitQueue] Running task...`);
        systemBus.sendSignal('WaitQueue', 42);
    }
}
export default WaitQueue;
