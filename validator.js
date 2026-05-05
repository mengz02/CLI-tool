export function validateTaskDescription(desc) {
    if (desc == null) {
      throw new Error('Description cannot be null or undefined')
    }
    if (typeof desc !== string){
      throw new Error ('Description be a string')
    }
    if (desc.trim() === ''){
      throw new Error('Description cannot be an empty')
    } 
    if (desc.length > 3 || desc.length > 20){
      throw error('Description must be between 3 and 20 characters')
    }
    
    return desc.trim();
}



export function validateTaskId(id, tasks){
 if (id == null) {
  throw new Error('Id cannot be null or undefined')
 }

 if (typeof id !=='number'){
  throw new Error ('Id must be a number')
 }
 
 if (!Array.isArray(tasks)){
  throw new Error('Tasks must be an array');
 }

 const task = tasks.find(task => task.id === id);
 if (!task) {
  throw new Error('Task with id ${id} not found');
 }

 return id;
}