import { Formik } from "formik";
import * as Yup from "yup";
import { Form, Button, Card } from "react-bootstrap";
import API from "../../redux/axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const handleSubmit = async (values) => {

    await API.post("/auth/register", values);

    navigate("/login");

  };

  return (

    <div className="d-flex justify-content-center">

      <Card style={{ width: "400px" }}>

        <Card.Body>

          <h4 className="text-center mb-4">
            Register
          </h4>

          <Formik

            initialValues={{
              name: "",
              email: "",
              password: ""
            }}

            validationSchema={Yup.object({

              name: Yup.string().required(),

              email: Yup.string()
                .email()
                .required(),

              password: Yup.string()
                .min(6)
                .required()

            })}

            onSubmit={handleSubmit}

          >

            {({
              handleSubmit,
              handleChange,
              values
            }) => (

              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">

                  <Form.Label>Name</Form.Label>

                  <Form.Control
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                  />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>Email</Form.Label>

                  <Form.Control
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                  />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>Password</Form.Label>

                  <Form.Control
                    type="password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                  />

                </Form.Group>

                <Button
                  type="submit"
                  className="w-100"
                >
                  Register
                </Button>

                <div className="text-center mt-3">

                  <Link to="/login">
                    Login
                  </Link>

                </div>

              </Form>

            )}

          </Formik>

        </Card.Body>

      </Card>

    </div>

  );
};

export default Register;