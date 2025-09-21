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

    /**
     * @param {TodoItem} todoItem
     */
    addItem(todoItem) {
        this.#todoList.push(todoItem);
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