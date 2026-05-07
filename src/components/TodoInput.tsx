import { useState } from "react"
import Button from "./ui/Button"


interface Props {
    onAdd :(text:string) => void;
}


export default function TodoInput({onAdd}: Props) {
    const [text, setText] = useState("");
    const handleAdd = () => {
        //공백을 제거했는데 아무 글자도 없다면(참이라면) 함수의 실행을 여기서 즉시 중단시킨다
        if(!text.trim()) return;
        onAdd(text);
        setText("");
    }

    return (
        <div className="add-todo-form">
            <input 
                type="text" 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }} 
                className="form-input"
            />
            <Button variant="primary" size="lg" onClick={handleAdd}>Add</Button>
        </div>
    )
}