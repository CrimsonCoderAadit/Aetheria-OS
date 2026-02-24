import systemBus from '@kernel/system_bus';

export class ZombieReaper {
    run() { 
        console.log(`[Process:ZombieReaper] Running task...`);
        systemBus.sendSignal('ZombieReaper', 42);
    }
}
export default ZombieReaper;
