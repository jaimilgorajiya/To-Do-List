import task from '../models/to-do.models.js';


export const createTask = async(req,res) => {
    const newTask = await task.create(req.body);
    res.json(newTask);
}
export const getTasks = async(req,res) => {
    const tasks = await task.find();
    res.json(tasks);
}

export const updateTask = async(req, res) => {
    const updatedTask = await task.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true }
    );
    res.json(updatedTask);
}

export const deleteTask = async(req,res) => {
    await task.findByIdAndDelete(req.params.id);
    res.json({message: "Task deleted"});
}


