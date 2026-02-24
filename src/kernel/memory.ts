export function allocateMemory(size: number, address: string) {
    console.log(`[Kernel:Memory] Allocating ${size} bytes at address ${address}`);
    return true;
}
export class MemoryPageTable {
    map() { console.log('[Kernel:MemoryPageTable] Mapping virtual to physical'); }
}
