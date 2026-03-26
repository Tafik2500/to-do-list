import {setModalOpen, getState, setTasks, setEditingTaskId, setSelectedTaskId} from './state.js';
import {renderModal, renderTasks, renderTaskDetails} from './render.js';
import {createTask, addTask, updateTask, getTaskById} from './tasks.js';
import { saveTasks } from './storage.js';


const elements = {
    openButton: document.querySelector('.add-task-button'),
    closeButton: document.querySelector('.task-modal__close-button'),
    backdrop: document.querySelector('.task-modal__backdrop'),
    form: document.querySelector('.task-modal__form'),
    modalTitle: document.querySelector('.task-modal__title'),
    submitButton: document.querySelector('.task-modal__submit-button'),
    titleInput: document.querySelector('#task-title'),
    dateInput: document.querySelector('#task-date'),
    categoryInput: document.querySelector('#task-category'),
    descriptionInput: document.querySelector('#task-description')
}

function setCreateMode() {
    elements.modalTitle.textContent = 'CREATE NEW TASK';
    elements.submitButton.textContent = 'CREATE TASK';
}

function setEditMode() {
    elements.modalTitle.textContent = 'EDIT TASK';
    elements.submitButton.textContent = 'SAVE CHANGES';
}

function openModal() {
    setEditingTaskId(null);
    elements.form.reset();
    setCreateMode();
    setModalOpen(true);
    renderModal(true);
}

function closeModal() {
    setEditingTaskId(null);
    elements.form.reset();
    setCreateMode();
    setModalOpen(false);
    renderModal(false);
}

function handleTaskFormSubmit(e) {
    e.preventDefault();
    const title = elements.titleInput.value.trim();
    const date = elements.dateInput.value.trim();
    const category = elements.categoryInput.value.trim();
    const description = elements.descriptionInput.value.trim();

     if (!title || !date || !category) {
        return;
    }

    const taskData = {
        title,
        dueDate: date,
        category,
        description
    };

    const state = getState();

    let updatedTasks;

    const editingTaskId = state.editingTaskId;

    if (editingTaskId) {
        updatedTasks = updateTask(state.tasks, state.editingTaskId, taskData);
    } else {
        const newTask = createTask(taskData);
        updatedTasks = addTask(state.tasks, newTask);
    }

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    renderTasks(updatedTasks);

    const selectedTaskId = editingTaskId || updatedTasks[updatedTasks.length - 1]?.id || null;
    setSelectedTaskId(selectedTaskId);
    renderTaskDetails(getTaskById(updatedTasks, selectedTaskId));
    closeModal();
}

function handleModalKeydown(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
}

function fillTaskForm(task) {
    elements.titleInput.value = task.title;
    elements.dateInput.value = task.dueDate;
    elements.categoryInput.value = task.category;
    elements.descriptionInput.value = task.description || '';
}

export function openEditModal(task) {
    setEditingTaskId(task.id);
    fillTaskForm(task);
    setEditMode();
    setModalOpen(true);
    renderModal(true);
}


export function initModal() {
    elements.openButton.addEventListener('click', openModal);
    elements.closeButton.addEventListener('click', closeModal);
    elements.backdrop.addEventListener('click', closeModal);
    elements.form.addEventListener('submit', handleTaskFormSubmit);
    document.addEventListener('keydown', handleModalKeydown);
}

