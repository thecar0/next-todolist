import { useState } from "react"

type todoFormType = {
    onCreate : (
        todo: string,
        date: string
    )=> void;

}
export default function TodoForm({onCreate}:todoFormType){

    const today = new Date().toISOString().split("T")[0];
    
    const [todoInputs, setTodos] = useState({
        todo:'',
        date:''
    });

    const {todo, date} = todoInputs;

    const onChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setTodos({
            ...todoInputs,
            [e.target.name] : e.target.value
        })
    }

    const onSubmit = () => {
        if (!todo.trim() || !date) {
            alert("할 일과 날짜를 모두 입력해주세요");
            return;
        }

        if (date < today) {
        alert("과거 날짜는 선택할 수 없습니다");
        return;
    }

        onCreate(todo, date);
        setTodos({
            todo: '',
            date: ''
        });
    };
    
    return(
        <div className="flex gap-3 mb-6 p-10 border bg-black rounded">
            <input className="bg-gray-200 p-2 rounded"
                type="text" 
                name="todo" 
                value={todo}  
                placeholder="입력해주세요"
                onChange={onChange}
             />
             <input className="bg-gray-200 p-2 rounded"
                type="date" 
                name="date"
                value={date}
                onChange={onChange}
             />
             <button className="bg-gray-400 text-white px-4 rounded"
                onClick={onSubmit}
             >add</button>
        </div>
    )
}