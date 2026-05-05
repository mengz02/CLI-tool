import { readTasks, writeTasks, ensureFileExists } from "./fileOperation.js"

export function getNextId(tasks){
    if(tasks.length === 0){
        return 1;
    }

    const ids = tasks.map( task => task.id);
    const maxId = (Math.max(...ids));
    return maxId + 1;
}

export async function addTask(filePath, newTask){
    if(!newTask || typeof newTask !== 'object'){
        throw new Error('Inavlid task: must be a non-null object');
    }
try{
    await ensureFileExists(filePath);
    const tasks = await readTasks(filePath);
    const id = getNextId(tasks);
    console.log('tasks after push:' ,tasks);
    tasks.push({...newTask, id});
    await writeTasks(filePath, tasks);
    console.log('write complete');
} catch (err) {
    throw new Error(`addtask failed: ${err.message}`);
}   
}

/*const filePath = './tasks.json';
const newTask = {
    "id": 1,
    "title": "Buying a book"
};

addTask(filePath, newTask);*/

export function completeTask(tasks, id){
    if(typeof id !== 'number'){
        throw new Error('Inavlid task id: must be a number');
    }

    const task = tasks.find(task => task.id === id)

    if (!task) {
        throw new Error('Task with id ${id} not found');
    }

    task.isComplete = true;

    return tasks;
}

export async function markTaskComplete(filePath, id) {
    try{
        await ensureFileExists(filePath);
        const tasks = await readTasks(filePath);// read
        const updatedTasks = completeTask(tasks, id); //logic
        await writeTasks(filePath, updatedTasks); //write
    } catch (err) {
        throw new Error(`markTaskComplete failed: ${err.message}`);
    }
}

export function deleteTask(tasks, id){
    if(typeof id !== 'number'){
        throw new Error('Inavlid task id: must be a number');
    }

    const task = tasks.find(task => task.id === id)
    
    if (!task) {
        throw new Error(`Task with id ${id} not found`);
    }

    return tasks.filter(task => task.id !== id);
}

export async function removeTask(filePath, id){
    try {
        await ensureFileExists(filePath);
        const tasks = await readTasks(filePath); //I/O
        const updatedTasks = deleteTask(tasks, id) //logic
        await writeTasks(filePath, updatedTasks); //I/O
    } catch (err) {
        throw new Error(`removeTask failed: ${err.message}`);
    }
}

export function listTasks(tasks){
    if (!Array.isArray(tasks)){
        throw new Error('Invalid input: tasks must be an array');
    }
    return tasks;
}