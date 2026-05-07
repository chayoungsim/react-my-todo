import { create } from 'zustand';

type Filter = "all" | "completed" | "active";

interface UIStore {
    filter:Filter;
    selectedTodoId : number | null;
    setFilter:(filter:Filter) => void;
    selectTodo : (id:number) => void;
}

export const useUIStore = create<UIStore>((set) => ({
    filter: "all",
    selectedTodoId:null,
    setFilter : (filter) => set({filter}),
    selectTodo : (id) => set({selectedTodoId:id})
}))