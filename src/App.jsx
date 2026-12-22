import React, { useState } from "react";
const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim() && !details.trim()) return;
    setTask([...task, { title, details }]);
    setTitle("");
    setDetails("");
  };
  const deleteNote = (indx) => {
    const copyTask = [...task];
    copyTask.splice(indx, 1);
    setTask(copyTask);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-black text-white">
      <form
        onSubmit={submitHandler}
        className="flex w-full p-10 lg:w-1/2 gap-4 items-start flex-col"
      >
        <h1 className="text-3xl font-bold">ADD NOTES</h1>

        <input
          className="border-2 font-medium outline-none w-full rounded px-2 py-2"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="px-2 font-medium w-full outline-none h-20 border-2 rounded"
          placeholder="Enter Notes Description"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button
          type="submit"
          className="bg-white active:bg-gray-500 font-medium w-full outline-none text-black px-2 py-2 rounded"
        >
          Add Note
        </button>
      </form>

      <div className="w-full lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">RECENT NOTES</h1>
        <div className="flex flex-wrap items-start justify-start overflow-auto gap-15">
          {task.map((elem, indx) => (
            <div
              key={indx}
              className="flex justify-between flex-col items-start bg-cover bg-center text-black relative min-h-full w-full sm:w-40 rounded-md pt-9 pb-3 px-4 bg-[url('https://tse4.mm.bing.net/th/id/OIP.FA0yyOPPRQvFCNL-2bknbQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3')]"
            >
              <div>
                <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
                <p className="mt-1 leading-tight font-medium h-40 w-30 text-gray-400">
                  {elem.details}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteNote(indx)}
                className="w-full cursor-pointer active:scale-95 bg-red-400 text-xs rounded font-bold text-white"
              >
                DELETE
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;

