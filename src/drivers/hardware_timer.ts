import systemBus from '@kernel/system_bus';
import { LowLevelIo } from './low_level_io';

export class HardwareTimer {
    execute() {
        console.log(`[Drivers:HardwareTimer] Executing chain step.`);
        systemBus.sendSignal('HardwareTimer', 1);
        new LowLevelIo().execute();
    }
}
