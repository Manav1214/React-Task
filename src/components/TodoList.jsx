import React, { useState } from "react";
import { ListGroup, Form, Tabs, Tab } from "react-bootstrap";
import ButtonComponent from "./ButtonComponent";
import { useSelector, useDispatch } from "react-redux";
import { statusTask, removeTask, updateTask } from "../slice/toDoSlice";

const ToDoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [activeTab, setActiveTab] = useState("pending");

  const handleUpdate = (id) => {
    dispatch(updateTask({ id, newName: editText }));
    setEditId(null);
    setEditText("");
  };

  const renderList = (filteredTodos) => (
    <ListGroup>
      {filteredTodos.map((todo) => (
        <ListGroup.Item
          key={todo.id}
          className="d-flex justify-content-between align-items-center"
        >
          <div>
            {editId === todo.id ? (
              <Form.Control
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUpdate(todo.id)}
              />
            ) : (
              <span className={todo.completed ? "completed" : ""}>
                {todo.name}
              </span>
            )}
          </div>

          <div>
            <ButtonComponent
              variant={todo.completed ? "secondary" : "success"}
              onClick={() => dispatch(statusTask(todo.id))}
            >
              {todo.completed ? "Incomplete" : "Complete"}
            </ButtonComponent>

            {editId === todo.id ? (
              <>
                <ButtonComponent variant="success" onClick={() => handleUpdate(todo.id)}>
                  Save
                </ButtonComponent>
                <ButtonComponent variant="secondary" onClick={() => setEditId(null)}>
                  Cancel
                </ButtonComponent>
              </>
            ) : (
              <>
                <ButtonComponent
                  variant="warning"
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.name);
                  }}
                >
                  Edit
                </ButtonComponent>
                <ButtonComponent
                  variant="danger"
                  onClick={() => dispatch(removeTask(todo.id))}
                >
                  Delete
                </ButtonComponent>
              </>
            )}
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );

  return (
    <Tabs
      activeKey={activeTab}
      onSelect={(k) => setActiveTab(k)}
      className="mb-3"
      justify
    >
      <Tab eventKey="pending" title="Pending Tasks">
        {renderList(todos.filter((todo) => !todo.completed))}
      </Tab>
      <Tab eventKey="completed" title="Completed Tasks">
        {renderList(todos.filter((todo) => todo.completed))}
      </Tab>
    </Tabs>
  );
};

export default ToDoList;
