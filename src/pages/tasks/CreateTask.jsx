import { Modal, Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import { createTask } from "../../redux/slices/taskSlice";

const CreateTask = ({ show, onHide }) => {
  const dispatch = useDispatch();

  const handleSubmit = async (values) => {
    await dispatch(createTask(values));
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Create Task</Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={{
          title: "",
          description: "",
          status: "pending",
        }}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, handleChange, values }) => (
          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              <Form.Group>
                <Form.Label>Title</Form.Label>

                <Form.Control
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Description</Form.Label>

                <Form.Control
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={values.status}
                  onChange={handleChange}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </Form.Select>
              </Form.Group>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={onHide}>
                Cancel
              </Button>

              <Button type="submit">Save</Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default CreateTask;
