import {LIST_NAMES, TASK_STATUS} from './constants.js';

export function createTask(taskData) {
    return {
        id: crypto.randomUUID(),
        title: taskData.title.trim(),
        dueDate: taskData.dueDate.trim(),
        category: taskData.category.trim(),
        list: taskData.list || LIST_NAMES.PERSONAL,
        description: taskData.description?.trim() || '',
        status: taskData.status || TASK_STATUS.IN_PROGRESS,
        completed: false
    }
}

export function addTask(tasks, newTask) {
    return [...tasks, newTask];
}

export function deleteTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}

export function toggleTaskCompleted(tasks, taskId) {
    return tasks.map(task => {
        if (task.id === taskId) {
            const isCompleted = !task.completed;

            return { ...task,
                     completed: isCompleted,
                     status: isCompleted ? TASK_STATUS.COMPLETED : TASK_STATUS.IN_PROGRESS
                   };
                }
        return task;
    });
}

export function getTaskById(tasks, taskId) {
    return tasks.find(task => task.id === taskId) || null;
}

export function updateTask(tasks, taskId, updatedTaskData) {
    return tasks.map(task => {
        if (task.id === taskId) {
            return {
                ...task,
                title: updatedTaskData.title.trim(),
                dueDate: updatedTaskData.dueDate.trim(),
                category: updatedTaskData.category.trim(),
                description: updatedTaskData.description?.trim() || ''
            };
        }
        return task;
    });
}

