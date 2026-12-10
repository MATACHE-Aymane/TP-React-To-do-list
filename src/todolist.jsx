import React, { useState } from 'react'

function ToDoListe() {
    const [task, setTask] = useState([]);
    const [input, setInput] = useState("");
    //Ajouter une tache
    const addTask = () => {
        if (input.trim() === "") return;
        setTask([...task, { id: Date.now(), text: input, completed: false }]);
        setInput("");
    };
    //supprimer une tache
    const deleteTask = (id) => { setTask(task.filter(task => task.id != id)); };
    //Marquer comme terminee
    const toggleTask = (id) => { setTask(task.map(task => task.id === id ? { ...task, completed: !task.completed } : task)); };

    return (
        <>
            <div className="todo-container">
                <div className="input">
                <input type="text" placeholder="Ajouter une tache..." className="input" value={input} onChange={(e) => setInput(e.target.value)} />
                <button className="btn btn-outline btn-primary" onClick={addTask}>Ajouter</button></div>
                {task.map((t) => (<div className="card bg-base-100 w-96 h-[50px] shadow-sm mx auto">
                    <div className="card-body">
                        <div className="card-actions justify-end">
                            <button className="btn btn-square btn-sm" onClick={() => deleteTask(t.id)}>
                                <svg
                                    aria-label="Close"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <span onClick={() => toggleTask(t.id)}>{t.text}</span>
                    </div>
                </div>))}
            </div>
        </>
    )
}

export default ToDoListe