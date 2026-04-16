import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, Row, Col, Badge } from "react-bootstrap";

import { getProfile } from "../../redux/slices/userSlice";

const Profile = () => {
  const dispatch = useDispatch();

  const { profile } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  return (
    <Row className="justify-content-center">
      <Col md={8} lg={6}>
        <Card className="shadow-sm">
          <Card.Body>
            <div className="text-center mb-4">
              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto"
                style={{
                  width: "80px",
                  height: "80px",
                  fontSize: "30px",
                }}
              >
                {profile?.name?.charAt(0)?.toUpperCase()}
              </div>

              <h4 className="mt-3">{profile?.name}</h4>

              <Badge bg="success">Active User</Badge>
            </div>

            <hr />

            <Row className="mb-3">
              <Col sm={4} className="fw-bold">
                Name
              </Col>

              <Col sm={8}>{profile?.name || "-"}</Col>
            </Row>

            <Row className="mb-3">
              <Col sm={4} className="fw-bold">
                Email
              </Col>

              <Col sm={8}>{profile?.email || "-"}</Col>
            </Row>

            <Row className="mb-3">
              <Col sm={4} className="fw-bold">
                User ID
              </Col>

              <Col sm={8}>{profile?._id || "-"}</Col>
            </Row>

            <Row className="mb-3">
              <Col sm={4} className="fw-bold">
                Created At
              </Col>

              <Col sm={8}>
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString()
                  : "-"}
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Profile;
