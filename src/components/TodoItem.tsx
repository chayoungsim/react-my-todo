import { useState, useRef, useEffect } from "react";
import type { Todo } from "../types/todo";
import { X, SquarePen } from 'lucide-react';

interface Props {
    todo: Todo;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number, text: string) => void;
}

export default function TodoItem({todo, onToggle, onDelete, onEdit} : Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing) inputRef.current?.focus();
    }, [isEditing]);

    const handleSave = () => {
        const trimmed = editText.trim();
        if (trimmed && trimmed !== todo.text) onEdit(todo.id, trimmed);
        else setEditText(todo.text);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSave();
        if (e.key === "Escape") {
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    return(
        <li className={todo.completed ? "end" : ""}>
            {isEditing ? (
                <input
                    ref={inputRef}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="form-input"
                />
            ) : (
                <span
                    onClick={() => onToggle(todo.id)}
                    style={{
                        textDecoration: todo.completed ? "line-through" : "none",
                        cursor: "pointer"
                    }}
                    className="todo-text"
                >
                    {todo.text}
                </span>
            )}
            <div className="btns">
                <button onClick={() => setIsEditing(true)} aria-label="수정">
                    <SquarePen color="#aaaaaa" size={24} strokeWidth={2} />
                </button>
                <button onClick={() => onDelete(todo.id)} aria-label="삭제">
                    <X color="#aaaaaa" size={32} strokeWidth={2} />
                </button>
            </div>
        </li>
    )
}
