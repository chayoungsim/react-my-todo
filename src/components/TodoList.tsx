import type { Todo } from "../types/todo.ts"
import TodoItem from "./TodoItem"
import { useUIStore } from "../store/uiStore.ts";


interface Props {
    todos:Todo[];
    onToggle:(id: number, completed: boolean) => void;
    onEdit:(id: number, text: string) => void;
    onDelete:(id:number) => void;
}


export default function TodoList({todos, onToggle, onEdit, onDelete} :Props) {
    const {filter} = useUIStore();
    const filteredTodos = todos.filter((todo) => {
        if(filter === "all") return true;
        if(filter ==="completed") return todo.completed;
        if(filter ==="active") return !todo.completed;
        return false;
    })

    if(filteredTodos.length === 0) {
        return (
            <p>할 일이 없습니다.</p>
        )
    }

    return(
        <ul className="todo-lists">
            {filteredTodos.map((todo) => (
                 <TodoItem 
                    key={todo.id}
                    todo={todo}
                    onToggle={() => onToggle(todo.id, todo.completed)}
                    onEdit={onEdit}
                    onDelete={() => onDelete(todo.id)}
                />
            ))}
        </ul>
    )
}