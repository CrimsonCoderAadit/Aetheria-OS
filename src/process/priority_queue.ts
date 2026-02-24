import systemBus from '@kernel/system_bus';

export class PriorityQueue {
    run() { 
        console.log(`[Process:PriorityQueue] Running task...`);
        systemBus.sendSignal('PriorityQueue', 42);
    }
}
export default PriorityQueue;
