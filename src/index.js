import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";
import Priorities from "./priorities";
import {compareAsc, format} from "date-fns";

function main() {
    const projectList = [];
    projectList.push(new Project("default"));
    console.log(projectList);
    
    const date = format(new Date(), "Pp");
    projectList[0].addItem(new TodoItem("default", "default todo item", date, Priorities.HIGH, "DEFAULT"));
};

main();