import React, { useState, useEffect } from "react";

const Home = () => {

	const [inputTarea, setInputTarea] = useState("")
	const [tareas, setTareas] = useState([])

	const obtenerTareas = async () => {
		const response = await fetch("https://playground.4geeks.com/todo/users/sara", {
			method: "GET"
		})
		if (!response.ok) {
			crearUsuario()
			return
		}
		const data = await response.json()
		setTareas(data.todos)
	}

	const crearUsuario = async () => {
		await fetch("https://playground.4geeks.com/todo/users/sara", {
			method: "POST"
		})
		obtenerTareas()
	}

	const crearTarea = async () => {
		const response = await fetch("https://playground.4geeks.com/todo/todos/sara", {
			method: "POST",
			body: JSON.stringify({
				"label": inputTarea,
				"is_done": false
			}),
			headers: {
				"Content-Type": "application/json"
			}
		})
		if (response.ok) {
			obtenerTareas()
		}
	}

	const eliminarTarea = async (id) => {
		const response = await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
			method: "DELETE"
		})
		if (response.ok) {
			obtenerTareas()
		}
	}

	const eliminarTodo = async () => {
		for (const tarea of tareas) {
			await fetch(`https://playground.4geeks.com/todo/todos/${tarea.id}`, {
				method: "DELETE"
			})
		}
		obtenerTareas()
	}

	useEffect(() => {
		obtenerTareas()
	}, [])

	return (
		
		<div className="toDoList">
			<h3 className="titulo">Lista de Tareas para hoy</h3>
			<input className="input"
				value={inputTarea}
				type="text"
				placeholder="Tarea pendiente"
				onChange={event => setInputTarea(event.target.value)}
				onKeyUp={event => {
					if (event.key === "Enter" && inputTarea.trim().length > 0) {
						crearTarea()
						setInputTarea("")
					}
				}}
			/>
			<ul>
				{tareas.map((tarea) => (
					<li key={tarea.id}>
						<span className="texto">{tarea.label}</span>
						<span className="cruz" onClick={() => eliminarTarea(tarea.id)}>X</span>
					</li>
				))}
			</ul>
			<div>
				<p className="tareas-pendientes">
					{tareas.length === 0 ? "No tienes tareas pendientes" : `Tienes ${tareas.length} pendientes`}
				</p>
				<button type="button" className="btn" onClick={() => eliminarTodo()}>
					Todo Hecho
				</button>
			</div>
		</div>
	)
}

export default Home;