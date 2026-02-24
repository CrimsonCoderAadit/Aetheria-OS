import { FileNode } from './file';

export class DirectoryNode {
    files: FileNode[] = [];
    addFile(name: string) {
        console.log(`[FS:Directory] Adding file ${name}`);
        this.files.push(new FileNode(name, this));
    }
}
