const elements = {
    currentTaskList: document.querySelector('.task-group__list--current'),
    finishedTaskList: document.querySelector('.task-group__list--finished'),
    currentTaskCount: document.querySelector('.task-group__count--current'),
    finishedTaskCount: document.querySelector('.task-group__count--finished'),
    taskModal: document.querySelector('.task-modal'),
    taskDetails: document.querySelector('.task-details'),
    taskDetailsTitle: document.querySelector('.task-details__title'),
    taskDetailsDescription: document.querySelector('.task-details__description'),
    taskDetailsDueDate: document.querySelector('.task-details__due-date'),
    taskDetailsStatus: document.querySelector('.task-details__status')
}

function createTaskMarkup(task) {
    return `
        <li class="task-group__item task-card ${task.completed ? 'task-card--completed' : ''}" data-task-id="${task.id}">
            <div class="task-card__label">
              <label class="task-card__checkbox-label" aria-label="Mark task as completed">
                <input class="task-card__checkbox" type="checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-card__checkbox-box" aria-hidden="true"></span>
              </label>
              <span class="task-card__content">
                <span class="task-card__title">${task.title}</span>
                <span class="task-card__meta">${task.dueDate}<span class="task-card__separator">/</span> ${task.category}</span>
              </span>
            </div>
          </li>
    `;
}

function createEmptyStateMarkup(message) {
    return `
        <li class="task-group__empty-state">
            <p class="task-group__empty-text">${message}</p>
        </li>
    `;
}

function renderTaskList(tasks, container) {
    if (!tasks.length) {
        const emptyMessage = container.classList.contains('task-group__list--finished')
            ? 'No finished tasks yet'
            : 'No current tasks yet';

        container.innerHTML = createEmptyStateMarkup(emptyMessage);
        return;
    }

    container.innerHTML = tasks.map(createTaskMarkup).join('');
}

function renderTaskCounts(currentTasks, finishedTasks) {
    elements.currentTaskCount.textContent = currentTasks.length;
    elements.finishedTaskCount.textContent = finishedTasks.length;
}

function formatTaskStatus(status) {
    return status.replace('-', ' ').toUpperCase();
}

export function renderTasks(tasks) {
    const currentTasks = tasks.filter(task => !task.completed);
    const finishedTasks = tasks.filter(task => task.completed);

    renderTaskList(currentTasks, elements.currentTaskList);
    renderTaskList(finishedTasks, elements.finishedTaskList);

    renderTaskCounts(currentTasks, finishedTasks);
}

export function renderModal(isOpen) {
    elements.taskModal.classList.toggle('task-modal--hidden', !isOpen);
}

export function renderTaskDetails(task) {
    if (!task) {
        elements.taskDetails.classList.add('task-details--hidden');
        elements.taskDetails.setAttribute('aria-hidden', 'true');
        return;
    }

    elements.taskDetails.classList.remove('task-details--hidden');
    elements.taskDetails.setAttribute('aria-hidden', 'false');

    elements.taskDetailsTitle.textContent = task.title;
    elements.taskDetailsDescription.textContent = task.description || 'No description provided.';
    elements.taskDetailsDueDate.textContent = task.dueDate;
    elements.taskDetailsStatus.textContent = formatTaskStatus(task.status);
}
