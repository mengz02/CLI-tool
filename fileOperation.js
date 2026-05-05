import { promises as fs } from 'fs';

export async function ensureFileExists(filePath){
    try {
        await fs.access(filePath);
    }  catch {
        await fs.writeFile(filePath, JSON.stringify([]));
    }
}

export async function readTasks(filePath){
    console.log('filePath Received:', filePath);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
    console.log(data);
}

export async function writeTasks(filePath, tasks){
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}



// --- TEMP TEST ---
/*const testFilePath = './tasks.json';  // defined before use

await ensureFileExists(testFilePath);
await writeTasks(testFilePath, [{ id: 3, title: 'Reading a book' }]);
const result = await readTasks(testFilePath);
console.log('readTasks result:', result);*/
