import systemBus from '@kernel/system_bus';

export function getTickCount() {
    console.log('[Drivers:Timer] Fetching tick count.');
    systemBus.sendSignal('Timer', 0);
    return Date.now();
}
