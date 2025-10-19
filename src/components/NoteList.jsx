import { MdOutlineClose } from "react-icons/md";
const NoteList = ({ note , setNote }) => {

    const noteComplete =note.filter((f)=>{
        return f.isCompleted==true ;
    })
    const noteUnComplete =note.filter((f)=>{
        return f.isCompleted==false ;
    })

    function handleDelete(id){
        const deleteNote =note.filter((f)=>{
            return f.id!=id ;
        })
        setNote(deleteNote)
        localStorage.setItem("notes" , JSON.stringify(deleteNote))
    }

    function handleComplete(id){
        const newNote = [...note]
        const findNote = newNote.find((f)=>{
            return f.id==id ;
        })
        findNote.isCompleted =!findNote.isCompleted ;
        setNote(newNote)
        localStorage.setItem("notes" , JSON.stringify(newNote))
    }

    return (
        <>
            {note.length == 0 ?
                <h2 className="text-center text-2xl font-bold px-4 mt-8 md:mt-0">No notes has already been added</h2>
                :
                <div className="flex flex-col">
                    <div className="flex justify-between items-center px-4 mt-8 md:mt-0">
                        <p className="text-gray-600">All <span className="bg-gray-300 rounded-full px-1">{note.length}</span></p>
                        <p className="text-gray-600">Completed <span className="bg-gray-300 rounded-full px-1">{noteComplete.length}</span></p>
                        <p className="text-gray-600">Open <span className="bg-gray-300 rounded-full px-1">{noteUnComplete.length}</span></p>
                    </div>
                    <div className="m-4 space-y-2">

                        {note.map((item) => {
                            const date = new Date(item.createdAt).toLocaleString("en-US" ,{
                                month:"long",
                                day :"numeric",
                                year:"numeric"
                            })
                            return (
                                <div key={item.id} className={`${item.isCompleted ? "bg-gray-300" : "bg-gray-200"} px-4 rounded-md transition-all duration-100`}>
                                    <div className="flex justify-between py-2 border-b border-gray-500">
                                        <div>
                                            <p className={`${item.isCompleted ? "line-through text-gray-400" : ""}`}>{item.title}</p>
                                            <p  className={`${item.isCompleted ? "line-through" : ""} text-gray-400`}>{item.description}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <button onClick={()=>{handleDelete(item.id)}}>
                                                <MdOutlineClose color="red" />
                                            </button>
                                            <div>
                                                <input checked={item.isCompleted} onChange={(e)=>{handleComplete(item.id)}} type="checkbox" />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="py-1 text-gray-400">{date}</p>
                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            }
        </>

    );
}

export default NoteList;
