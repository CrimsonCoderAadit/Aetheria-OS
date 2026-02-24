import systemBus from '@kernel/system_bus';

export class PidAllocator {
    run() { 
        console.log(`[Process:PidAllocator] Running task...`);
        systemBus.sendSignal('PidAllocator', 42);
    }
}
export default PidAllocator;
