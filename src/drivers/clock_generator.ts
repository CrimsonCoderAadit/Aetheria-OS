import systemBus from '@kernel/system_bus';
import { HardwareTimer } from './hardware_timer';

export class ClockGenerator {
    execute() {
        console.log(`[Drivers:ClockGenerator] Executing chain step.`);
        systemBus.sendSignal('ClockGenerator', 1);
        new HardwareTimer().execute();
    }
}
