import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as api from '../api/todoApi';
import type { Todo } from '../types/todo';

export const useTodos = () => {
    const queryClient = useQueryClient();

    //1. 조회
    const { data: todos = [], isLoading } = useQuery({
        queryKey: ["todos"],
        queryFn: api.getTodos,
    });

    //2. 추가
    const addMutation = useMutation({
        mutationFn : api.addTodo,
        onSuccess:(newTodo) => {
            queryClient.setQueryData<Todo[]>(["todos"], (old = []) => [
                ...old,
                { ...newTodo, id: Date.now() },
            ]);
        }
    })

    //3. 토글
    const toggleMutation = useMutation({
        mutationFn: api.toggleTodo,
        onSuccess: (_, { id }) => {
            queryClient.setQueryData<Todo[]>(["todos"], (old = []) =>
                old.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
            );
        },
    });

    // 4. 수정
    const editMutation = useMutation({
        mutationFn: api.updateTodo,
        onSuccess: (_, { id, text }) => {
            queryClient.setQueryData<Todo[]>(["todos"], (old = []) =>
                old.map((t) => t.id === id ? { ...t, text } : t)
            );
        },
    });

    // 5. 삭제
    const deleteMutation = useMutation({
        mutationFn: api.deleteTodo,
        onSuccess: (_, id) => {
            queryClient.setQueryData<Todo[]>(["todos"], (old = []) => old.filter((t) => t.id !== id));
        },
    });


    return{
        todos,
        isLoading,
        addTodo: addMutation.mutate,
        toggleTodo :toggleMutation.mutate,
        editTodo: editMutation.mutate,
        deleteTodo: deleteMutation.mutate,
    }

}