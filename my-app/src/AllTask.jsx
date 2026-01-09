import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const AllTask = () => {
    const [Task, setTask] = useState([])
    const [UserTask, setUserTask] = useState("")
    const [ReCall, setReCall] = useState("")
    useEffect(() => {

        async function F() {
            try {

                const res = await axios.get("http://localhost:3000/task")
                console.log("Data is :", res.data)
                setTask(res.data.data)
            } catch (err) {
                console.log("Error : ", err)
            }
        }
        F()

    }, [ReCall])

    async function handleClick() {
        try {

            const res = await axios.post("http://localhost:3000/addTask", { UserTask })
            console.log(res)
        } catch (err) {
            console.log("Error : ", err)
        }
        setReCall(UserTask)
        setUserTask("")
    }

    return (
        <div>
            <input type="text" onChange={(e) => {
                setUserTask(e.target.value)
            }} value={UserTask} />
            <button onClick={handleClick}>Submit</button>
            <hr />
            <h1 onClick={() => {
                F()
            }}>Task</h1>
            <ul>{Task.map((value, index) => (
                <div key={value._id}>
                    <li >{value.Task}</li>
                    <button onClick={() => {
                        async function T() {
                            try {

                                const res = await axios.delete(`http://localhost:3000/task/${value._id}`)
                                console.log(res)
                                setReCall(res)
                            } catch (err) {
                                console.log("Error : ", err)
                            }
                        }
                        T()
                    }}>Delete</button>
                </div>
            ))}</ul>
        </div >
    )
}

export default AllTask
