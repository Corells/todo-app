import { compareAsc } from "date-fns";

class Project {
    #title;
    #todoList;

    /**
     * @param {string} title 
     * @param {Array<TodoItem>} todoList 
     */
    constructor(title, todoList = []) {
        this.#title = title;
        this.#todoList = todoList;
    }

    // Class must be reinitialized when retrieved from localStorage
    static reInitialize(obj) {
        return new Project(obj.title, obj.todoList);
    }

    // JSON.stringify() cannot see private fields so this is needed
    toJSON() {
        let obj = {};
        obj.title = this.#title;
        obj.todoList = []
        this.#todoList.forEach(i => obj.todoList.push(i.toJSON()));
        return JSON.stringify(obj);
    }

    /**
     * @param {TodoItem} todoItem
     */
    addItem(todoItem) {
        this.#todoList.push(todoItem);
    }

    editItem(index, newTitle, newDescription, newDueDate, newPriority, newTag) {
        this.#todoList[index].title = newTitle;
        this.#todoList[index].description = newDescription;
        this.#todoList[index].dueDate = newDueDate;
        this.#todoList[index].priority = newPriority;
        this.#todoList[index].tag = newTag;
    }

    /**
     * @param {number} index
     */
    removeItem(index) {
        this.#todoList.splice(index, 1);
    }
    
    sortByTitle() {
        this.#todoList.sort((a, b) => a.title.localeCompare(b.title));
    }

    sortByDueDate() {
        this.#todoList.sort((a, b) => compareAsc(a.dueDate, b.dueDate));
    }

    sortByPriority() {
        this.#todoList.sort((a, b) => b.priority.value - a.priority.value);
    }

    sortByTag() {
        this.#todoList.sort((a, b) => a.tag.localeCompare(b.tag));
    }

    set title(newTitle) {
        this.#title = newTitle;
    }

    get title() {
        return this.#title;
    }

    get todoList() {
        return this.#todoList;
    }
}

export default Project;