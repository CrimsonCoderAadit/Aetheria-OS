import systemBus from '@kernel/system_bus';

export class ContextSwitch {
    run() { 
        console.log(`[Process:ContextSwitch] Running task...`);
        systemBus.sendSignal('ContextSwitch', 42);
    }
}
export default ContextSwitch;
