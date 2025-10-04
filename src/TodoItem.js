class TodoItem {
    #title;
    #description;
    #dueDate;
    #priority;
    #tag;

    /**
     * @param {string} title 
     * @param {string} description 
     * @param {Date} dueDate 
     * @param {Object} priority 
     * @param {string} tag 
     */
    constructor(title, description, dueDate, priority, tag) {
        this.#title = title;
        this.#description = description;
        this.#dueDate = dueDate;
        this.#priority = priority;
        this.#tag = tag;
    }

    // Class must be reinitialized when retrieved from localStorage
    static reInitialize(obj) {
        return new TodoItem(obj.title, obj.description, obj.dueDate, obj.priority, obj.tag);
    }

    // JSON.stringify() cannot see private fields so this is needed
    toJSON() {
        let obj = {};
        obj.title = this.#title;
        obj.description = this.#description;
        obj.dueDate = this.#dueDate;
        obj.priority = this.#priority;
        obj.tag = this.#tag;
        return JSON.stringify(obj);
    }

    set title(newTitle) {
        this.#title = newTitle;
    }

    set description(newDescription) {
        this.#description = newDescription;
    }

    set dueDate(newDueDate) {
        this.#dueDate = newDueDate;
    }

    set priority(newPriority) {
        this.#priority = newPriority;
    }

    set tag(newTag) {
        this.#tag = newTag;
    }

    get title() {
        return this.#title;
    }

    get description() {
        return this.#description;
    }

    get dueDate() {
        return this.#dueDate;
    }

    get priority() {
        return this.#priority;
    }

    get tag() {
        return this.#tag;
    }
}

export default TodoItem;