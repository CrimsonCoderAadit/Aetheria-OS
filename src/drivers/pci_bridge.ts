import systemBus from '@kernel/system_bus';
import { DmaController } from './dma_controller';

export class PciBridge {
    execute() {
        console.log(`[Drivers:PciBridge] Executing chain step.`);
        systemBus.sendSignal('PciBridge', 1);
        new DmaController().execute();
    }
}
