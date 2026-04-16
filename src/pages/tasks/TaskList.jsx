import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Badge } from "react-bootstrap";

import { getTasks, deleteTask } from "../../redux/slices/taskSlice";

import CreateTask from "./CreateTask";
import EditTask from "./EditTask";

const TaskList = () => {
  const dispatch = useDispatch();

  const { tasks } = useSelector((state) => state.tasks);

  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    dispatch(getTasks());
  }, [dispatch]);

  const handleEdit = (task) => {
    setSelectedTask(task);
    setShowEdit(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  // Status Color
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "in-progress":
        return "warning";
      case "completed":
        return "success";
      default:
        return "secondary";
    }
  };

  // Priority Color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "low":
        return "success";
      case "medium":
        return "warning";
      case "high":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h4>Tasks</h4>

        <Button onClick={() => setShowCreate(true)}>Create Task</Button>
      </div>

      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Est. Time</th>
            <th>Tags</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks?.map((task) => (
            <tr key={task._id}>
              <td>
                <strong>{task.title}</strong>
                <div className="text-muted small">{task.description}</div>
              </td>

              <td>
                <Badge bg={getStatusColor(task.status)}>{task.status}</Badge>
              </td>

              <td>
                <Badge bg={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </td>

              <td>
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "-"}
              </td>

              <td>{task.estimatedTime ? `${task.estimatedTime} min` : "-"}</td>

              <td>
                {task.tags?.map((tag, index) => (
                  <Badge key={index} bg="info" className="me-1">
                    {tag}
                  </Badge>
                ))}
              </td>

              <td>
                <Button
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(task)}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <CreateTask show={showCreate} onHide={() => setShowCreate(false)} />

      <EditTask
        show={showEdit}
        onHide={() => setShowEdit(false)}
        task={selectedTask}
      />
    </div>
  );
};

export default TaskList;
