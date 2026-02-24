import { DirectoryNode } from './directory';

export class FileNode {
    constructor(public name: string, public parent: DirectoryNode) {
        console.log(`[FS:File] Created file ${name}`);
    }
}
