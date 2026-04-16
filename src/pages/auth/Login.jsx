import { Formik } from "formik";
import * as Yup from "yup";
import { Form, Button, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {

    const result = await dispatch(login(values));

    if (result.meta.requestStatus === "fulfilled") {
      navigate("/");
    }
  };

  return (

    <div className="d-flex justify-content-center">

      <Card style={{ width: "400px" }}>

        <Card.Body>

          <h4 className="text-center mb-4">
            Login
          </h4>

          <Formik

            initialValues={{
              email: "",
              password: ""
            }}

            validationSchema={Yup.object({

              email: Yup.string()
                .email()
                .required(),

              password: Yup.string()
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
                  Login
                </Button>

                <div className="text-center mt-3">

                  <Link to="/register">
                    Create Account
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

export default Login;