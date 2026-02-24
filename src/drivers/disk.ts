import systemBus from '@kernel/system_bus';

export default class DiskDriver {
    readSector(sector: number) {
        console.log(`[Drivers:Disk] Reading sector ${sector}`);
        systemBus.sendSignal('Disk', 2);
    }
}
