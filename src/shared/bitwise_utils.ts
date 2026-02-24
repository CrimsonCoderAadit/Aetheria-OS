export function setBit(num: number, position: number) {
    console.log(`[Shared:Bitwise] Setting bit ${position} on ${num}`);
    return num | (1 << position);
}
