const TaskModel = require("../model/taskModel");
const createTask = async (req, res) => {
    
    try{
        const task = await TaskModel.create(req.body);
            
            res.status(201).json(task);
        } catch (error) {
        
            res.status(500).json({ message: error.message });
        }
    };

    const getTask = async (req, res) => {
        try {
            const tasks = await TaskModel.find({});
            res.json(tasks);
        } catch (e) {
            res.status(500).json({ message: e.message });
        }
    };

module.exports ={createTask, getTask};