const Task = require('../models/Task');

// Simple runtime cache layer
const taskCache = new Map();

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
exports.getTasks = async (req, res) => {
    try {
        const cacheKey = `tasks_${req.user.id}_${req.user.role}`;

        // 1. Check if the response is already cached (Scalability Bonus)
        if (taskCache.has(cacheKey)) {
            console.log("Serving from Cache");
            return res.status(200).json(taskCache.get(cacheKey));
        }

        let query;

        // 2. Admin fetches all tasks, User fetches only tasks they created
        if (req.user.role === 'admin') {
            query = Task.find().populate({ path: 'createdBy', select: 'name email' });
        } else {
            query = Task.find({ createdBy: req.user.id });
        }

        const tasks = await query;
        
        const responseData = { success: true, count: tasks.length, data: tasks };

        // 3. Save to cache for next identical request
        taskCache.set(cacheKey, responseData);

        res.status(200).json(responseData);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        // Make sure user is task owner or admin
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'User not authorized to read this task' });
        }

        res.status(200).json({ success: true, data: task });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Create task
// @route   POST /api/v1/tasks
// @access  Private
exports.createTask = async (req, res) => {
    try {
        req.body.createdBy = req.user.id; // Assign logged in user ID to createdBy

        const task = await Task.create(req.body);

        taskCache.clear(); // Clear cache when a new task is created
        res.status(201).json({ success: true, data: task });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages.join(', ') });
        }
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        // Make sure user is task owner or admin
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'User not authorized to update this task' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        taskCache.clear(); // Clear cache on update
        res.status(200).json({ success: true, data: task });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        // IMPORTANT RULE: Only admin can delete data
        if (req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Only administrators can delete tasks' });
        }

        await task.deleteOne();
        taskCache.clear(); // Clear cache on delete

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
