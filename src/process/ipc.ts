import systemBus from '@kernel/system_bus';

export class Ipc {
    run() { 
        console.log(`[Process:Ipc] Running task...`);
        systemBus.sendSignal('Ipc', 42);
    }
}
export default Ipc;
