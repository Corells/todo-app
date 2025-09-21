import "./styles.css";
import TodoItem from "./TodoItem";
import Project from "./Project";

const priorities = Object.freeze({
    HIGH : {name : "HIGH", value : 3},
    MEDIUM : {name : "MEDIUM", value : 2},
    LOW : {name : "LOW", value : 1},
});

const main = (function (){
    const projectList = [];
    projectList.push(new Project("default", []));
    console.log(projectList);
    
    const date = new Date(); 
    projectList[0].addItem(new TodoItem("default", "default todo item", date, priorities.HIGH.value, "DEFAULT"));
})();