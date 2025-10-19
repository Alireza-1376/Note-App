import { useEffect } from "react";

const Header = ({ note , setNote}) => {

    

    function sortNotes(e) {
        const newNote = [...note];
        const sortNote = newNote.sort((a, b) => {
            if (e == 0) {
                if (new Date(a.createdAt) > new Date(b.createdAt)) return -1;
                if (new Date(a.createdAt) < new Date(b.createdAt)) return 1;
            }
            if (e == 1) {
                if (new Date(a.createdAt) < new Date(b.createdAt)) return -1;
                if (new Date(a.createdAt) > new Date(b.createdAt)) return 1;
            }
        })
        setNote(sortNote)
        localStorage.setItem("notes" , JSON.stringify(sortNote))
    }

    return (
        <div className="flex justify-between items-center m-4 py-4 border-b">
            <h1 className="font-bold text-2xl md:text-3xl">My Notes ({note.length})</h1>
            <select onChange={(e) => { sortNotes(e.target.value) }} className="w-36 border border-gray-700 px-1 py-1 rounded-md">
                <option value="0">newest</option>
                <option value="1">earliest</option>
            </select>
        </div>
    );
}

export default Header;
