import { useUIStore } from "../store/uiStore"
import Button from "./ui/Button"

const Filter = () => {
  const {filter, setFilter} = useUIStore();
  return (
    <div className="filters">
      <Button variant={filter === "all"       ? "primary" : "outline"} size="sm" onClick={() => setFilter("all")}>All</Button>
      <Button variant={filter === "completed" ? "primary" : "outline"} size="sm" onClick={() => setFilter("completed")}>Completed</Button>
      <Button variant={filter === "active"    ? "primary" : "outline"} size="sm" onClick={() => setFilter("active")}>Active</Button>
    </div>
  )
}

export default Filter
