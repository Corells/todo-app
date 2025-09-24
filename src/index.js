import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";
import Priorities from "./Priorities";
import {format} from "date-fns";

const renderDisplay = (function () {
    const display = document.querySelector("body");

    const updateTodoItemDisplay = (projectList, todoItem, projectIndex, itemIndex) => {


        const tableRow = document.createElement("tr");

        const itemTitle = document.createElement("td");
        const itemDescription = document.createElement("td");
        const itemDueDate = document.createElement("td");
        const itemPriority = document.createElement("td");
        const itemTag = document.createElement("td");
        const actionButtons = document.createElement("td");
        const editButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        itemTitle.textContent = todoItem.title;
        itemTitle.setAttribute("id", `title-project${projectIndex}-item${itemIndex}`);

        itemDescription.textContent = todoItem.description;
        itemDescription.setAttribute("id", `description-project${projectIndex}-item${itemIndex}`);

        itemDueDate.textContent = todoItem.dueDate;
        itemDueDate.setAttribute("id", `due-date-project${projectIndex}-item${itemIndex}`);

        itemPriority.textContent = todoItem.priority.name;
        itemPriority.setAttribute("id", `priority-project${projectIndex}-item${itemIndex}`);

        itemTag.textContent = todoItem.tag;
        itemTag.setAttribute("id", `tag-project${projectIndex}-item${itemIndex}`);

        editButton.setAttribute("id", `edit-project${projectIndex}-item${itemIndex}`);
        editButton.textContent = "Edit";

        deleteButton.setAttribute("id", `delete-project${projectIndex}-item${itemIndex}`);
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteItem(projectList, projectIndex, itemIndex));

        actionButtons.appendChild(editButton);
        actionButtons.appendChild(deleteButton);

        tableRow.appendChild(itemTitle);
        tableRow.appendChild(itemDescription);
        tableRow.appendChild(itemDueDate);
        tableRow.appendChild(itemPriority);
        tableRow.appendChild(itemTag);
        tableRow.appendChild(actionButtons);

        return tableRow;
    };

    const updateTodoListDisplay = (projectList, table, project, index) => {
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
            tableBody.appendChild(updateTodoItemDisplay(projectList, project.todoList[i], index, i));
        }

        table.appendChild(tableBody);

        return table;
    };

    const updateProjectDisplay = (projectList, project, index) => {
        const projectDisplay = document.createElement("div");
        projectDisplay.setAttribute("id", "project-" + index);
        const projectTitle = document.createElement("h1");
        projectTitle.textContent = project.title;
        projectDisplay.appendChild(projectTitle);

        const editProjectButton = document.createElement("button");
        editProjectButton.textContent = "Edit Project";
        
        const deleteProjectButton = document.createElement("button");
        deleteProjectButton.addEventListener("click", () => removeProject(projectList, index));
        deleteProjectButton.textContent = "Delete Project";

        projectDisplay.appendChild(editProjectButton);
        projectDisplay.appendChild(deleteProjectButton);

        const table = document.createElement("table");

        projectDisplay.appendChild(updateTodoListDisplay(projectList, table, project, index));

        return projectDisplay
    };

    const updateProjectListDisplay = (projectList) => {
        display.replaceChildren();

        for (let i = 0; i < projectList.length; i++) {
            display.appendChild(updateProjectDisplay(projectList, projectList[i], i));
        }

        const addProjectButton = document.createElement("button");
        addProjectButton.textContent = "Add Project"
        display.appendChild(addProjectButton);
    };

    return {updateProjectListDisplay, updateTodoListDisplay};
})();

function deleteItem(projectList, projectIndex, itemIndex) {
    projectList[projectIndex].removeItem(itemIndex);
    renderDisplay.updateTodoListDisplay(projectList, document.querySelector(`#project-${projectIndex} table`), projectList[projectIndex], projectIndex);
}

function addNewItem(projectList, projectIndex, title, description, date, priority, tag) {
    projectList[projectIndex].addItem(new TodoItem(title, description, date, priority, tag));
    renderDisplay.updateTodoListDisplay(projectList, document.querySelector(`#project-${projectIndex} table`), projectList[projectIndex], projectIndex);
}

function addProject(projectList, title) {
    projectList.push(new Project(title));
    renderDisplay.updateProjectListDisplay(projectList);
}

function removeProject(projectList, index) {
    if (window.confirm(`Delete ${projectList[index].title}?`)) {
        projectList.splice(index, 1);
        renderDisplay.updateProjectListDisplay(projectList);
    }
}

function main() {
    const projectList = [];

    addProject(projectList, "Project1");
    addProject(projectList, "Project2");
    addProject(projectList, "Project3");

    const date = format(new Date(), "Pp");
    addNewItem(projectList, 0, "Item1", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(projectList, 0, "Item2", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(projectList, 0, "Item3", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(projectList, 1, "Item4", "Def desc", date, Priorities.HIGH, "PERSONAL");
    addNewItem(projectList, 1, "Item5", "Def desc", date, Priorities.HIGH, "PERSONAL");

    deleteItem(projectList, 0, 1);
    deleteItem(projectList, 1, 0);

    console.log(projectList);
    
};

main();
