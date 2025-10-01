import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";
import Priorities from "./Priorities";
import {format} from "date-fns";

const renderDisplay = (function () {
    const display = document.querySelector(".projects");
    const addProjectDialog = document.getElementById("add-project-dialog");
    const addItemDialog = document.getElementById("add-item-dialog");

    const updateTodoItemDisplay = (todoItem, projectIndex, itemIndex) => {
        const tableRow = document.createElement("tr");

        const itemTitle = document.createElement("td");
        const itemDescription = document.createElement("td");
        const itemDueDate = document.createElement("td");
        const itemPriority = document.createElement("td");
        const itemTag = document.createElement("td");
        const actionButtons = document.createElement("td");
        const editButton = document.createElement("button");
        const saveButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        tableRow.setAttribute("id", `project${projectIndex}-item${itemIndex}`);
        tableRow.style.backgroundColor = todoItem.priority.color;

        itemTitle.textContent = todoItem.title;
        itemTitle.setAttribute("id", `title`);
        itemTitle.style.overflow = "hidden";
        itemTitle.style.whiteSpace = "nowrap";

        itemDescription.textContent = todoItem.description;
        itemDescription.setAttribute("id", `description`);
        itemDescription.style.overflow = "hidden";
        itemDescription.style.whiteSpace = "nowrap";

        itemDueDate.textContent = todoItem.dueDate;
        itemDueDate.setAttribute("id", `due-date`);
        itemDueDate.style.overflow = "hidden";
        itemDueDate.style.whiteSpace = "nowrap";

        itemPriority.textContent = todoItem.priority.name;
        itemPriority.setAttribute("id", `priority`);
        itemPriority.style.overflow = "hidden";
        itemPriority.style.overflow = "nowrap";

        itemTag.textContent = todoItem.tag;
        itemTag.setAttribute("id", `tag`);
        itemTag.style.overflow = "hidden";
        itemTag.style.overflow = "nowrap";

        editButton.setAttribute("id", "edit");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => expandTodoItem(tableRow));

        saveButton.setAttribute("id", "save");
        saveButton.style.display = "none";
        saveButton.textContent = "Save";
        saveButton.addEventListener("click", () => collapseTodoItem(projectIndex, itemIndex, tableRow));

        deleteButton.setAttribute("id", `delete-project${projectIndex}-item${itemIndex}`);
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteItem(projectIndex, itemIndex));

        actionButtons.appendChild(editButton);
        actionButtons.appendChild(saveButton);
        actionButtons.appendChild(deleteButton);

        tableRow.appendChild(itemTitle);
        tableRow.appendChild(itemDescription);
        tableRow.appendChild(itemDueDate);
        tableRow.appendChild(itemPriority);
        tableRow.appendChild(itemTag);
        tableRow.appendChild(actionButtons);

        return tableRow;
    };

    const updateTodoListDisplay = (table, project, index) => {
        table.replaceChildren();

        const tableHeader = document.createElement("thead");
        table.appendChild(tableHeader);

        const titleHead = document.createElement("th");
        titleHead.textContent = "Title";
        tableHeader.appendChild(titleHead);

        const descriptionHead = document.createElement("th");
        descriptionHead.textContent = "Description";
        tableHeader.appendChild(descriptionHead);

        const dueDateHead = document.createElement("th");
        dueDateHead.textContent = "Due Date";
        tableHeader.appendChild(dueDateHead);

        const priorityHead = document.createElement("th");
        priorityHead.textContent = "Priority";
        tableHeader.appendChild(priorityHead);

        const tagHead = document.createElement("th");
        tagHead.textContent = "Tag";
        tableHeader.appendChild(tagHead);

        const actionsHead = document.createElement("th");
        actionsHead.textContent = "Actions";
        tableHeader.appendChild(actionsHead);

        const tableBody = document.createElement("tbody");

        for (let i = 0; i < project.todoList.length; i++) {
            tableBody.appendChild(updateTodoItemDisplay(project.todoList[i], index, i));
        }

        table.appendChild(tableBody);

        return table;
    };

    const updateProjectDisplay = (project, index) => {
        const projectDisplay = document.createElement("div");
        projectDisplay.setAttribute("id", "project-" + index);

        const projectHeader = document.createElement("div");
        projectHeader.setAttribute("class", "project-header");

        const projectTitle = document.createElement("h1");
        projectTitle.textContent = project.title;
        projectHeader.appendChild(projectTitle);

        const editProjectButton = document.createElement("button");
        editProjectButton.setAttribute("id", "edit");
        editProjectButton.addEventListener("click", () => allowEditProjectTitle(index));
        editProjectButton.textContent = "Edit Project Title";

        const saveProjectButton = document.createElement("button");
        saveProjectButton.setAttribute("id", "save");
        saveProjectButton.addEventListener("click", () => saveProjectTitle(index));
        saveProjectButton.textContent = "Save Project Title"
        saveProjectButton.style.display = "none";
        
        const deleteProjectButton = document.createElement("button");
        deleteProjectButton.addEventListener("click", () => removeProject(index));
        deleteProjectButton.textContent = "Delete Project";

        const addItemButton = document.createElement("button");
        addItemButton.addEventListener("click", () => showAddItemDialog(index));
        addItemButton.textContent = "Add Item";

        const sortItemsSelect = document.createElement("select");
        const sortByTitle = document.createElement("option");
        sortByTitle.textContent = "Title";
        const sortByDueDate = document.createElement("option");
        sortByDueDate.textContent = "Due Date";
        const sortByPriority = document.createElement("option");
        sortByPriority.textContent = "Priority";
        const sortByTag = document.createElement("option");
        sortByTag.textContent = "Tag"

        sortItemsSelect.appendChild(sortByTitle);
        sortItemsSelect.appendChild(sortByDueDate);
        sortItemsSelect.appendChild(sortByPriority);
        sortItemsSelect.appendChild(sortByTag);
        sortItemsSelect.addEventListener("change", () => sortItems(sortItemsSelect.value, index));

        projectHeader.appendChild(saveProjectButton);
        projectHeader.appendChild(editProjectButton);
        projectHeader.appendChild(deleteProjectButton);
        projectHeader.appendChild(addItemButton);
        projectHeader.appendChild(sortItemsSelect);

        projectDisplay.appendChild(projectHeader);

        const table = document.createElement("table");

        projectDisplay.appendChild(updateTodoListDisplay(table, project, index));

        return projectDisplay
    };

    const updateProjectListDisplay = () => {
        display.replaceChildren();

        for (let i = 0; i < projectList.length; i++) {
            display.appendChild(updateProjectDisplay(projectList[i], i));
        }
    };

    const showAddItemDialog = (projectIndex) => {
        addItemDialog.id += projectIndex;
        addItemDialog.showModal();
    };

    const confirmAddItemDialog = () => {
        const itemTitle = document.getElementById("item-title").value;
        const itemDescription = document.getElementById("item-description").value;
        const itemDueDate = format(document.getElementById("item-due-date").value, "Pp");
        const itemPriority = document.getElementById("item-priority").value;
        const itemTag = document.getElementById("item-tag").value;

        if (itemTitle && itemDescription && itemDueDate && itemPriority && itemTag)
            addNewItem(parseInt(addItemDialog.id.at(-1)), itemTitle, itemDescription, itemDueDate, Priorities[itemPriority], itemTag);

        const itemForm = document.getElementById("new-item-form");
        itemForm.reset();

        addItemDialog.id = "add-item-dialog";
    };

    const showAddProjectDialog = () => {
        addProjectDialog.showModal();
    };

    // TODO: Reset dialog on cancel as well
    const confirmAddProjectDialog = () => {
        const projectTitle = document.getElementById("project-title").value;
        if (projectTitle)
            addProject(projectTitle);

        const projectForm = document.getElementById("new-project-form");
        projectForm.reset();
    };

    const allowEditProjectTitle = (index) => {
        const editingProjectTitle = document.querySelector(`#project-${index} .project-header h1`);
        editingProjectTitle.setAttribute("contenteditable", "true");
        
        const editButton = document.querySelector(`#project-${index} .project-header #edit`);
        editButton.style.display = "none";

        const saveButton = document.querySelector(`#project-${index} .project-header #save`);
        saveButton.style.display = "inline-block";
    };

    const saveProjectTitle = (index) => {
        const savedProjectTitle = document.querySelector(`#project-${index} .project-header h1`);
        savedProjectTitle.setAttribute("contenteditable", "false");
        changeProjectTitle(savedProjectTitle.textContent, index);
    };

    const expandTodoItem = (tableRow) => {
        const editButton = tableRow.querySelector("#edit");
        editButton.style.display = "none";

        const saveButton = tableRow.querySelector("#save");
        saveButton.style.display = "inline-block";

        const cells = tableRow.children;

        for (const cell of cells) {
            if (cell.firstChild.nodeName === "BUTTON")
                continue

            cell.style.overflow = "visible";
            cell.style.whiteSpace = "wrap";

            if (cell.id === "priority") {
                const prioritySelection = document.createElement("select");

                const HIGH = document.createElement("option");
                HIGH.textContent = "HIGH";
                HIGH.value = "HIGH";

                const MEDIUM = document.createElement("option");
                MEDIUM.textContent = "MEDIUM";
                MEDIUM.value = "MEDIUM";

                const LOW = document.createElement("option");
                LOW.textContent = "LOW";
                LOW.value = "LOW";

                prioritySelection.appendChild(HIGH);
                prioritySelection.appendChild(MEDIUM);
                prioritySelection.appendChild(LOW);

                cell.textContent = "";
                cell.appendChild(prioritySelection);
            }

            else if (cell.id === "description"){
                const descText = document.createElement("textarea");
                descText.textContent = cell.textContent;
                cell.textContent = "";
                cell.appendChild(descText);
            }

            else {
                const cellText = document.createElement("input");

                if (cell.id === "due-date") {
                    cellText.setAttribute("type", "datetime-local");
                    cellText.setAttribute("value", cell.textContent);
                }
                    
                else {
                    cellText.setAttribute("type", "text");
                    cellText.setAttribute("value", cell.textContent);
                }
                
                cell.textContent = "";
                cell.appendChild(cellText);
            }
        }
    };

    const collapseTodoItem = (projectIndex, itemIndex, tableRow) => {
        const cells = tableRow.children;

        for (const cell of cells) {
            if (cell.firstChild.nodeName === "BUTTON")
                continue;

            cell.style.overflow = "hidden";
            cell.style.whiteSpace = "nowrap";
            
            const cellText = cell.firstChild;
            // TODO: Make it so time does not reset
            if (cell.id === "due-date") {
                if (!cellText.value)
                    cell.textContent = String(format(new Date(), "Pp"));
                else
                    cell.textContent = format(cellText.value, "Pp");
            }
                
            else
                cell.textContent = cellText.value;
            cellText.remove();
        }

        changeItem(projectIndex, itemIndex, cells[0].textContent, cells[1].textContent, cells[2].textContent, cells[3].textContent, cells[4].textContent);
    };

    const confirmAddProject = document.getElementById("confirm-add-project");
    confirmAddProject.addEventListener("click", () => confirmAddProjectDialog());
    const confirmAddItem = document.getElementById("confirm-add-item");
    confirmAddItem.addEventListener("click", () => confirmAddItemDialog());
    const addProjectButton = document.querySelector(".add-project-button");
    addProjectButton.addEventListener("click", () => showAddProjectDialog());

    return {updateProjectListDisplay, updateTodoListDisplay};
})();

function sortItems(sortType, projectIndex) {
    switch (sortType) {
        case "Title":
            projectList[projectIndex].sortByTitle();
            break;

        case "Due Date":
            projectList[projectIndex].sortByDueDate();
            break;

        case "Priority":
            projectList[projectIndex].sortByPriority();
            break;

        case "Tag":
            projectList[projectIndex].sortByTag();
            break;
    
        default:
            break;
    }

    renderDisplay.updateTodoListDisplay(document.querySelector(`#project-${projectIndex} table`), projectList[projectIndex], projectIndex);
}

function changeItem(projectIndex, itemIndex, newTitle, newDescription, newDueDate, newPriority, newTag) {
    projectList[projectIndex].editItem(itemIndex, newTitle, newDescription, format(new Date(newDueDate), "Pp"), Priorities[newPriority], newTag);
    sortItems(document.querySelector(`#project-${projectIndex} .project-header select`).value, projectIndex);
}

function deleteItem(projectIndex, itemIndex) {
    projectList[projectIndex].removeItem(itemIndex);
    sortItems(document.querySelector(`#project-${projectIndex} .project-header select`).value, projectIndex);
}

function addNewItem(projectIndex, title, description, date, priority, tag) {
    projectList[projectIndex].addItem(new TodoItem(title, description, date, priority, tag));
    sortItems(document.querySelector(`#project-${projectIndex} .project-header select`).value, projectIndex);
}

function addProject(title) {
    projectList.push(new Project(title));
    renderDisplay.updateProjectListDisplay();
}

function changeProjectTitle(newTitle, projectIndex) {
    projectList[projectIndex].title = newTitle;
    renderDisplay.updateProjectListDisplay();
}

function removeProject(index) {
    if (window.confirm(`Delete ${projectList[index].title}?`)) {
        projectList.splice(index, 1);
        renderDisplay.updateProjectListDisplay(projectList);
    }
}

function main() {
    addProject("Project1");
    addProject("Project2");
    addProject("Project3");

    const date = format(new Date(), "Pp");
    addNewItem(0, "Item1", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas id quis laboriosam vero libero nisi, itaque accusantium dolor commodi. Nostrum amet non repudiandae quae illum facere. Eius aut officia consectetur?", date, Priorities.HIGH, "PERSONAL");
    addNewItem(0, "Item2", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(0, "Item3", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(1, "Item4", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(1, "Item5", "Def desc", date, Priorities.HIGH, "PERSONAL");

    deleteItem(0, 1);
    deleteItem(1, 0);

    console.log(projectList);
};

const projectList = [];
main();
