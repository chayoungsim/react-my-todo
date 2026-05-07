
import { useTodos } from "../hooks/useTodos"
import TodoInput from "../components/TodoInput"
import TodoList from "../components/TodoList"
import Filter from "../components/Filter";
import { useUIStore } from "../store/uiStore";


export default function TodoPage() {
    const {todos, isLoading, addTodo, toggleTodo, editTodo, deleteTodo} = useTodos();
    const filter = useUIStore((state) => state.filter)

    if (isLoading) return <div>Loading ...</div>

    const filteredTodos = todos.filter((todo) => {
        if(filter === "completed") return todo.completed;
        if(filter === "active") return !todo.completed;
        return true;
    })

    


    return(
        <div className="my-todo-wrap">
            <h1>My Todo</h1>
            <Filter />
            <TodoInput onAdd={addTodo} />
            <TodoList 
                todos={filteredTodos}
                onToggle={(id, completed) => toggleTodo({ id, completed })}
                onEdit={(id, text) => editTodo({ id, text })}
                onDelete={deleteTodo}
            />
            <div className="total">                
                
                <span>{todos.filter((t) => !t.completed).length}개 남음</span>
                <span>/ 전체 {filteredTodos.length}개</span>
            </div>
        </div>
    )
}