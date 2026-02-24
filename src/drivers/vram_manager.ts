import systemBus from '@kernel/system_bus';
import { PciBridge } from './pci_bridge';

export class VramManager {
    execute() {
        console.log(`[Drivers:VramManager] Executing chain step.`);
        systemBus.sendSignal('VramManager', 1);
        new PciBridge().execute();
    }
}
