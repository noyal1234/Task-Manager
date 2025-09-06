import React, { useState, useEffect } from "react";
import {CheckSquare, Square, Trash2} from "lucide-react";
import "./App.css";
import axios from "axios";

const API = "http://localhost:8080/api/tasks";

const TaskManager = () => {
    const [tasks, setTasks] = useState([]);
    const [form, setForm] = useState({
        title: "",
        category: "",
        deadline: "",
    });

    // Fetch tasks from backend
    useEffect(() => {
        axios.get(API)
            .then(res => setTasks(res.data))
            .catch(err => console.error("Error fetching tasks:", err));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addTask = () => {

        if (!form.title || !form.category || !form.deadline) {
            alert("Please fill in all required fields.");
            return;
        }
        const newTask = {
            ...form,
            completed: false
        };

        axios.post(API, newTask)
            .then(res => {
                setTasks(prev => [...prev, res.data]);
                setForm({ title: "", category: "", deadline: "" }); // Reset form
            })
            .catch(err => console.error("Error adding task:", err));
    };

    const toggleTask = (id) => {
        const task = tasks.find(t => t.id === id);
        const updated = { ...task, completed: !task.completed };

        axios.put(`${API}/${id}`, updated)
            .then(() => {
                setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
            })
            .catch(err => console.error("Error updating task:", err));
    };

    const deleteTask = (id) => {
        axios.delete(`${API}/${id}`)
            .then(() => setTasks(prev => prev.filter(t => t.id !== id)))
            .catch(err => console.error("Error deleting task:", err));
    };


    return (
        <div className="app-container">
            <div className="task-box">
                <div className="task-subtitle">Task Manager</div>
                <h1 className="task-title">Welcome Back!</h1>

                {/* Form Section */}
                <div className="task-form">
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter task"
                        value={form.title}
                        onChange={handleChange}
                        className="form-input"
                        required={true}
                    />
                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={form.category}
                        onChange={handleChange}
                        className="form-input"
                        required={true}
                    />
                    <input
                        type="date"
                        name="deadline"
                        value={form.deadline}
                        onChange={handleChange}
                        className="form-input"
                        required={true}
                    />
                    <button onClick={addTask} className="form-submit-btn">
                        Add Task
                    </button>
                </div>

                {/* Task List */}
                {[...tasks].sort((a, b) => a.completed - b.completed)
                    .map((task) => (
                    <div key={task.id} className="task-wrapper">
                        <div className={`task-card ${task.completed ? 'completed' : ''}`}>
                            <div className="task-left">
                                <div className="task-title-text">{task.title}</div>
                            </div>

                            <div className="task-meta-row">
                                <div className="meta-item">📂 {task.category}</div>
                                <div className="meta-item">📅 {task.deadline}</div>
                            </div>

                            <div className="task-actions">
                                <button onClick={() => toggleTask(task.id)} className="checkbox-btn" title="Toggle">
                                    {task.completed ? <CheckSquare size={22} color="white" /> : <Square size={22} color="white"/>}
                                </button>
                                <button onClick={() => deleteTask(task.id)} className="checkbox-btn" color="red" title="Delete">
                                    <Trash2 size={20} color="red" />
                                </button>
                            </div>
                        </div>
                    </div>

                ))}
            </div>
        </div>
    );
};

export default TaskManager;