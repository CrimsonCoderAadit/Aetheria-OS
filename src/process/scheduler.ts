import systemBus from '@kernel/system_bus';
import { allocateMemory } from '@kernel/memory';
import { getTickCount } from '@drivers/timer';

export class Scheduler {
    tick() {
        console.log('[Process:Scheduler] Tick started.');
        allocateMemory(1024, '0xAF31');
        getTickCount();
        systemBus.sendSignal('Scheduler', 99);
    }
}
