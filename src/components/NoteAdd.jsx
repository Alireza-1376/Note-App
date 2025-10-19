import { useState } from "react";

const NoteAdd = ({ setNote }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");


    function handleAddNote() {
        const note = {
            id: Date.now(),
            title: title,
            description: description,
            isCompleted: false,
            createdAt: new Date(),
        }
        const getData = JSON.parse(localStorage.getItem("notes")) || [];
        let newData =[...getData , note]
        const sortData = newData.sort((a, b) => {
            if (new Date(a.createdAt) > new Date(b.createdAt)) return -1;
            if (new Date(a.createdAt) < new Date(b.createdAt)) return 1;
        })
        localStorage.setItem("notes", JSON.stringify(sortData))
        setNote(sortData)
        setTitle("")
        setDescription("")
    }



    return (
        <div className="flex flex-col items-center gap-3 px-4">
            <h2 className="font-bold text-lg">Add New Note</h2>
            <div className="flex flex-col w-full gap-3">
                <input value={title} onChange={(e) => { setTitle(e.target.value) }} type="text" placeholder="Note title" className="border p-1 w-full rounded-md outline-none" />
                <input value={description} onChange={(e) => { setDescription(e.target.value) }} type="text" placeholder="Note description" className="border p-1 w-full rounded-md outline-none" />
            </div>
            <button onClick={() => { handleAddNote() }} className="bg-blue-500 text-white p-1 w-full rounded-md">Add New Note</button>
        </div>
    );
}

export default NoteAdd;
