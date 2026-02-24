import systemBus from '@kernel/system_bus';

export class Signaling {
    run() { 
        console.log(`[Process:Signaling] Running task...`);
        systemBus.sendSignal('Signaling', 42);
    }
}
export default Signaling;
