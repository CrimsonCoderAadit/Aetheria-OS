import systemBus from '@kernel/system_bus';
import { ClockGenerator } from './clock_generator';

export class BusArbiter {
    execute() {
        console.log(`[Drivers:BusArbiter] Executing chain step.`);
        systemBus.sendSignal('BusArbiter', 1);
        new ClockGenerator().execute();
    }
}
