import axios from 'axios';
import type {Todo} from '../types/todo'


const client = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
})

export const getTodos = async() : Promise<Todo[]> => {
    const {data} = await client.get("/todos?_limit=5");
    return data.map((item:{id:number; title:string;completed:boolean}) => ({
        id : item.id,
        text: item.title,
        completed:item.completed,
    }))
}

export const addTodo = async(text:string) : Promise<Todo> => {
    const { data } = await client.post("/todos",{
        title: text,
        completed: false,
    })
    return { id:data.id, text, completed:false}
}

export const toggleTodo = async({ id, completed }: { id: number; completed: boolean }): Promise<void> => {
    await client.patch(`/todos/${id}`, { completed: !completed });
}

export const updateTodo = async({ id, text }: { id: number; text: string }): Promise<void> => {
    await client.patch(`/todos/${id}`, { title: text });
}

export const deleteTodo = async(id : number) : Promise<void> => {
    await client.delete(`/todos/${id}`);
}