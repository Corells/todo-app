import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";
import Priorities from "./Priorities";
import {format} from "date-fns";

function addProject(projectList, title) {
    projectList.push(new Project(title));
}

function removeProject(projectList, index) {
    projectList.splice(index, 1);
}

function main() {
    const projectList = [];
    projectList.push(new Project("default"));

    projectList[0].addItem(new TodoItem("C", "default todo item", format(new Date(2025, 1, 3), "Pp"), Priorities.LOW, "PERSONAL"));
    projectList[0].addItem(new TodoItem("B", "default todo item", format(new Date(2025, 1, 2), "Pp"), Priorities.MEDIUM, "SCHOOL"));
    projectList[0].addItem(new TodoItem("A", "default todo item", format(new Date(2025, 1, 1), "Pp"), Priorities.HIGH, "PERSONAL"));
    projectList[0].addItem(new TodoItem("C", "default todo item", format(new Date(2025, 1, 3), "Pp"), Priorities.LOW, "WORK"));
    projectList[0].addItem(new TodoItem("B", "default todo item", format(new Date(2025, 1, 2), "Pp"), Priorities.MEDIUM, "WORK"));
    projectList[0].addItem(new TodoItem("A", "default todo item", format(new Date(2025, 1, 1), "Pp"), Priorities.HIGH, "SCHOOL"));

    addProject(projectList, "project2");
    addProject(projectList, "project3");

    console.log(projectList.slice());

    removeProject(projectList, 0);
    console.log(projectList);
    
};

main();