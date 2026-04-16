import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { updateTask } from "../../redux/slices/taskSlice";

const EditTask = ({ show, onHide, task }) => {
  const dispatch = useDispatch();

  // Validation Schema
  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Minimum 3 characters"),

    description: Yup.string().required("Description is required"),

    status: Yup.string().required("Status is required"),

    priority: Yup.string().required("Priority is required"),

    dueDate: Yup.date().nullable().typeError("Invalid date"),

    estimatedTime: Yup.number()
      .nullable()
      .typeError("Must be a number")
      .min(1, "Minimum 1 minute"),

    tags: Yup.string(),
  });

  const handleSubmit = async (values) => {
    await dispatch(
      updateTask({
        id: task._id,
        data: {
          ...values,

          estimatedTime: values.estimatedTime
            ? Number(values.estimatedTime)
            : 0,

          dueDate: values.dueDate ? new Date(values.dueDate) : null,

          tags: values.tags
            ? values.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
            : [],
        },
      }),
    );

    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Edit Task</Modal.Title>
      </Modal.Header>

      <Formik
        enableReinitialize
        validationSchema={validationSchema}
        initialValues={{
          title: task?.title || "",
          description: task?.description || "",
          status: task?.status || "pending",
          priority: task?.priority || "medium",
          dueDate: task?.dueDate
            ? new Date(task.dueDate).toISOString().split("T")[0]
            : "",
          estimatedTime: task?.estimatedTime || "",
          tags: task?.tags?.join(", ") || "",
        }}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, handleChange, values, errors, touched }) => (
          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>

                    <Form.Control
                      name="title"
                      value={values.title}
                      onChange={handleChange}
                      isInvalid={touched.title && errors.title}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.title}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Priority</Form.Label>

                    <Form.Select
                      name="priority"
                      value={values.priority}
                      onChange={handleChange}
                      isInvalid={touched.priority && errors.priority}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </Form.Select>

                    <Form.Control.Feedback type="invalid">
                      {errors.priority}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>

                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  isInvalid={touched.description && errors.description}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.description}
                </Form.Control.Feedback>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Status</Form.Label>

                    <Form.Select
                      name="status"
                      value={values.status}
                      onChange={handleChange}
                      isInvalid={touched.status && errors.status}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </Form.Select>

                    <Form.Control.Feedback type="invalid">
                      {errors.status}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Due Date</Form.Label>

                    <Form.Control
                      type="date"
                      name="dueDate"
                      value={values.dueDate}
                      onChange={handleChange}
                      isInvalid={touched.dueDate && errors.dueDate}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.dueDate}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Estimated Time (Minutes)</Form.Label>

                    <Form.Control
                      type="number"
                      name="estimatedTime"
                      value={values.estimatedTime}
                      onChange={handleChange}
                      isInvalid={touched.estimatedTime && errors.estimatedTime}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.estimatedTime}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Tags</Form.Label>

                    <Form.Control
                      name="tags"
                      value={values.tags}
                      onChange={handleChange}
                      placeholder="nodejs, backend"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={onHide}>
                Cancel
              </Button>

              <Button type="submit" variant="primary">
                Update Task
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default EditTask;
