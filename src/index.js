import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";
import Priorities from "./Priorities";
import {format} from "date-fns";

const renderDisplay = (function () {
    const display = document.querySelector("body");

    const updateTodoItemDisplay = (todoItem) => {
        const tableRow = document.createElement("tr");
        for (const key in todoItem) {
            const tableData = document.createElement("td");

            if (!Object.hasOwn(object, key)) continue;
            const element = object[key];
            
            if (element instanceof Priorities)
                tableData.textContent = element.name;
            else
                tableData.textContent = element;

            tableRow.appendChild(tableData);
        }
    };

    const updateTodoListDisplay = (project) => {
        const table = document.createElement("table");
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

        const tableBody = document.createElement("tbody");
        for (const todoItem of project.todoList) {
            updateTodoItemDisplay(todoItem);
            tableBody.appendChild(tableRow);
        }

        table.appendChild(tableBody);

        return table;
    };

    const updateProjectDisplay = (project) => {
        const projectDisplay = document.createElement("div");
        const projectTitle = document.createElement("h1");
        projectTitle.textContent = project.title;
        projectDisplay.appendChild(projectTitle);
        projectDisplay.appendChild(updateTodoListDisplay(project));

        return projectDisplay
    };

    /**
     * @param {Array<Project>} projectList 
     */
    const updateProjectListDisplay = (projectList) => {
        for (const project of projectList) {
            display.appendChild(updateProjectDisplay(project));
        }
    };

    return {updateProjectListDisplay};
})();

function addProject(projectList, title) {
    projectList.push(new Project(title));
    renderDisplay.updateProjectListDisplay(projectList);
}

function removeProject(projectList, index) {
    projectList.splice(index, 1);
    renderDisplay.updateProjectListDisplay(projectList);
}

function main() {
    const projectList = [];
    addProject(projectList, "Default");
};

main();