import { useUIStore } from "../store/uiStore"

const Filter = () => {
  const {filter, setFilter} = useUIStore();
  return (
    <div className="filters">
      <button onClick={() => setFilter("all")} className={`${filter === "all" ? "btn-primary" : "btn-outline"} btn-sm`}>All</button>
      <button onClick={() => setFilter("completed")} className={`${filter === "completed" ? "btn-primary" : "btn-outline"} btn-sm`}>Completed</button>
      <button onClick={() => setFilter("active")} className={`${filter === "active" ? "btn-primary" : "btn-outline"} btn-sm`}>Active</button>
    </div>
  )
}

export default Filter