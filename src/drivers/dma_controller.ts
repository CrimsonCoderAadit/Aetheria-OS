import systemBus from '@kernel/system_bus';
import { BusArbiter } from './bus_arbiter';

export class DmaController {
    execute() {
        console.log(`[Drivers:DmaController] Executing chain step.`);
        systemBus.sendSignal('DmaController', 1);
        new BusArbiter().execute();
    }
}
