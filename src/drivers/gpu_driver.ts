import systemBus from '@kernel/system_bus';
import { VramManager } from './vram_manager';

export class GpuDriver {
    execute() {
        console.log(`[Drivers:GpuDriver] Executing chain step.`);
        systemBus.sendSignal('GpuDriver', 1);
        new VramManager().execute();
    }
}
