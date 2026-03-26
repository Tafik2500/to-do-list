import { getState, setTasks, setSelectedTaskId } from "./state.js";
import { renderTasks, renderTaskDetails } from "./render.js";
import { initModal, openEditModal } from './modal.js';
import { toggleTaskCompleted, getTaskById, deleteTask } from "./tasks.js";
import { loadTasks, saveTasks } from "./storage.js";

const elements = {
    dashboard: document.querySelector('.dashboard'),
    deleteBtn: document.querySelector('.task-details__delete-button'),
    editBtn: document.querySelector('.task-details__edit-button'),
    closeDetailsBtn: document.querySelector('.task-details__close-button')
}

function handleTaskToggle(event) {
    if (!event.target.classList.contains('task-card__checkbox')) {
        return;
    }

    const taskElement = event.target.closest('.task-card');
    const taskId = taskElement.dataset.taskId;

    const state = getState();
    const updatedTasks = toggleTaskCompleted(state.tasks, taskId);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    renderTasks(updatedTasks);

    const selectedTask = getTaskById(updatedTasks, state.selectedTaskId);
    renderTaskDetails(selectedTask);
}

function handleTaskClick(event) {
    if (event.target.closest('.task-card__checkbox-label')) {
        return;
    }

    const taskElement = event.target.closest('.task-card');
    if (!taskElement) {
        return;
    }
    const taskId = taskElement.dataset.taskId;
    const state = getState();
    const selectedTask = getTaskById(state.tasks, taskId);

    setSelectedTaskId(taskId);
    renderTaskDetails(selectedTask);
}

function handleTaskDelete() {
    const state = getState();

    if (!state.selectedTaskId) {
        return;
    }

    const updatedTasks = deleteTask(state.tasks, state.selectedTaskId);

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setSelectedTaskId(null);

    renderTasks(updatedTasks);
    renderTaskDetails(null);
}

function handleCloseDetails() {
    setSelectedTaskId(null);
    renderTaskDetails(null);
}

function handleEditButtonClick() {
    const state = getState();

    if (!state.selectedTaskId) {
        return;
    }

    const task = getTaskById(state.tasks, state.selectedTaskId);

    if (!task) {
        return;
    }
    
    openEditModal(task);
    
}


function initApp() {
    const savedTasks = loadTasks();
    setTasks(savedTasks);

    const state = getState();
    renderTasks(state.tasks);
    renderTaskDetails(null);
    initModal();

    elements.dashboard.addEventListener('change', handleTaskToggle);
    elements.dashboard.addEventListener('click', handleTaskClick);
    elements.deleteBtn.addEventListener('click', handleTaskDelete);
    elements.editBtn.addEventListener('click', handleEditButtonClick);
    elements.closeDetailsBtn.addEventListener('click', handleCloseDetails);
}

initApp();
