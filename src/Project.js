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