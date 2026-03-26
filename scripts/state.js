const state = {
  tasks: [],
  selectedTaskId: null,
  activeList: 'personal',
  isModalOpen: false,
  editingTaskId: null
};

export function getState() {
  return state;
}

export function setTasks(tasks) {
  state.tasks = tasks;
}

export function setSelectedTaskId(id) {
  state.selectedTaskId = id;
}

export function setActiveList(listName) {
  state.activeList = listName;
}

export function setModalOpen(isOpen) {
  state.isModalOpen = isOpen;
}

export function setEditingTaskId(taskId) {
  state.editingTaskId = taskId;
}
