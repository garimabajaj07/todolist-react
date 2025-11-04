function Form({ input, setInput, handleSubmit }) {
    return (
        <form action="" onSubmit={handleSubmit} className="form">
            <h1> To-do List</h1>
            <input
                type="text"
                placeholder="Enter your Task"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Add Task</button>
        </form>
    )

}
export default Form