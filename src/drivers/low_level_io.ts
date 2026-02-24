import systemBus from '@kernel/system_bus';

export class LowLevelIo {
    execute() {
        console.log(`[Drivers:LowLevelIo] Executing chain step.`);
        systemBus.sendSignal('LowLevelIo', 1);
        // End of chain
    }
}
