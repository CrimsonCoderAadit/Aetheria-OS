import { allocateMemory } from '@kernel/memory';
import DiskDriver from '@drivers/disk';
import { DirectoryNode } from '@filesystem/directory';
import { Scheduler } from '@process/scheduler';

export class SystemBus {
    public sendSignal(device: string, signal: number) {
        console.log(`[Kernel:SystemBus] Routing signal ${signal} to ${device}`);
    }

    public init() {
        console.log('[Kernel:SystemBus] Bootstrapping Aetheria-OS...');
        
        // 1. Kernel Init
        allocateMemory(4096, '0x0000');

        // 2. Driver Init
        const disk = new DiskDriver();
        disk.readSector(0);

        // 3. FS Init
        const rootDir = new DirectoryNode();
        rootDir.addFile('boot.bin');

        // 4. Process Init
        const scheduler = new Scheduler();
        scheduler.tick();

        console.log('[Kernel:SystemBus] Boot Sequence Complete.');
    }
}

const bus = new SystemBus();
export default bus;

// Entry point execution
bus.init();
