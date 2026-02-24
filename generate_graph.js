const { Project, Node } = require('ts-morph');
const fs = require('fs');

const project = new Project({
    tsConfigFilePath: "tsconfig.json",
});

const rootDir = project.getCompilerOptions().rootDir;

let dot = "digraph Architecture {\n";
dot += '  rankdir=LR;\n';
dot += '  node [style=filled, fontname="Helvetica"];\n';
dot += '  edge [fontname="Helvetica"];\n';

const sourceFiles = project.getSourceFiles();

function getFileId(sf) {
    if (!sf) return 'unknown';
    const filePath = sf.getFilePath().replace(rootDir + '/', '').replace(/[^a-zA-Z0-9]/g, '_');
    return "file_" + filePath;
}

// Add file nodes and their exported members
for (const sf of sourceFiles) {
    const fileId = getFileId(sf);
    const relativePath = sf.getFilePath().replace(rootDir + '/', '');
    dot += `  ${fileId} [label="${relativePath}", shape=box, fillcolor=lightblue];\n`;

    const exportedDecls = sf.getExportedDeclarations();
    for (const [name, declarations] of exportedDecls) {
        const memberId = "member_" + fileId + "_" + name;
        let kind = "Export";
        if (declarations.length > 0) {
            kind = declarations[0].getKindName().replace('Declaration', '');
            if (declarations[0].getKindName() === 'ExportAssignment') kind = 'Default Value';
        }
        dot += `  ${memberId} [label="${name}\\n(${kind})", shape=ellipse, fillcolor=lightgreen];\n`;
        dot += `  ${fileId} -> ${memberId} [label="exports", color=darkgreen, penwidth=2];\n`;
    }
}

// Add import edges
for (const sf of sourceFiles) {
    const fileId = getFileId(sf);
    const imports = sf.getImportDeclarations();
    for (const imp of imports) {
        const resolveSf = imp.getModuleSpecifierSourceFile();
        if (!resolveSf) continue;
        const destFileId = getFileId(resolveSf);

        const defaultImport = imp.getDefaultImport();
        if (defaultImport) {
            const memberId = "member_" + destFileId + "_default";
            dot += `  ${fileId} -> ${memberId} [label="imports default", color=red, style=dashed];\n`;
        }

        for (const named of imp.getNamedImports()) {
            const name = named.getName();
            const memberId = "member_" + destFileId + "_" + name;
            dot += `  ${fileId} -> ${memberId} [label="imports ${name}", color=orange, style=dashed];\n`;
        }
    }
}

dot += "}\n";
fs.writeFileSync('architecture.dot', dot);
console.log('Graph written to architecture.dot');
