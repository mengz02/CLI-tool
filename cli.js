import { completeTask, listTasks, markTaskComplete, removeTask } from "./taskOperation.js";
import { addTask } from "./taskOperation.js";

const filePath = './tasks.json';

async function main(){
    const args = process.argv.slice(2)

    if(args.length === 0){
        printHelp();
        return;
    }

    
    try{
        const parsed = parseCommand(args);

        switch (parsed.command){
            case 'add':
                await addTask(filePath, {desc: parsed.desc, isComplete: false });
                console.log(`Task added: ${parsed.desc}`);
                break;

            case 'delete':
                await removeTask(filePath, parsed.id);
                console.log(`Task ${parsed.id} deleted`);
                break;

            case 'complete':
                await markTaskComplete(filePath, parsed.id);
                console.log(`Task ${parsed.id} marked as complete`);
                break;
                
            case 'list':
                const tasks = await listTasks(filePath);
                printTasks(tasks);
                break;
    
        }
    } catch (err) {
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
    
}

main();


export function parseCommand(args){
    if(args == null){
        throw new Error('Args cannot be null');
    }

    if(!Array.isArray(args)){
        throw new Error('Args must be an array');
    }

    if(args.length === 0){
        throw new Error('Args cannot be an empty array');
    }

    const command = args[0];

    const validCommands = ['add', 'delete', 'complete', 'list']
    if (!validCommands.includes(command)) {
        throw new Error(`Unknown command: ${args[0]}. Valid commands are: ${validCommands.join(', ')}`)
    }

    if(command === 'add'){
        return { command: 'add', desc: args[1]};
    }

    if(command === 'delete'){
        return { command: 'delete', id: parseInt(args[1]) };
    }

    if(command === 'complete'){
        return { command: 'complete', id: parseInt(args[1])};
    }

    if(command === 'list'){
        return { command: 'list' };
    }
}


export function printHelp() {
    console.log (`

    CLI tool - A simple task manager

    Usage: node cli.js <command> <argument>
        
    Commands:
    add <desc>      Add tasks to the task list with a description 
    delete <id>     Delete a tasks by selcting its id 
    complete <id>   Mark a tasks as complete by selecting its id
    list            Lists all the  available tasks
    
    Examples:
    node cli.js add "Buy milk"
    node cli.js delete 1
    node cli.js complete 2
    node cli.js list
    `);

    
}

export function printTasks(tasks) {
    if(tasks == null){
        throw new Error('Tasts cannot be null or undefined')
    }
    if(!Array.isArray(tasks)){
        throw new Error('Tasks must be an array')
    }
    if(tasks.length === 0){
        console.log('No tasks found. Add one using: cli.js add <desc>');
        return;
    }

    tasks.forEach(element => {
        console.log(`${element.id}. ${element.desc} - ${element.isComplete ? 'Complete' : 'Incomplete'}`)
    });

}






