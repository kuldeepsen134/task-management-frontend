import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

import { getTaskAnalytics } from "../../redux/slices/taskSlice";

const Dashboard = () => {

  const dispatch = useDispatch();

  const { analytics } = useSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    dispatch(getTaskAnalytics());
  }, [dispatch]);


  const overview = analytics?.overview || {};



  // Status Chart
  const statusData = analytics?.statusAnalytics?.map(
    (item) => ({
      name: item._id,
      value: item.count
    })
  ) || [];


  // Priority Chart
  const priorityData = analytics?.priorityAnalytics?.map(
    (item) => ({
      name: item._id,
      value: item.count
    })
  ) || [];


  // Weekly Chart
  const weeklyData = analytics?.weeklyStats?.map(
    (item) => ({
      name: `Day ${item._id}`,
      completed: item.completed
    })
  ) || [];


  // Monthly Chart
  const monthlyData = analytics?.monthlyStats?.map(
    (item) => ({
      name: `Month ${item._id}`,
      completed: item.completed
    })
  ) || [];


  const COLORS = [
    "#28a745",
    "#ffc107",
    "#dc3545",
    "#007bff"
  ];


  return (

    <div>

      <h4 className="mb-4">
        Productivity Dashboard
      </h4>



      {/* Overview Cards */}

      <Row className="mb-4">

        <Col md={3}>
          <Card className="shadow border-0">
            <Card.Body>
              <h6>Total Tasks</h6>
              <h3>{overview.totalTasks || 0}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0">
            <Card.Body>
              <h6>Completed</h6>
              <h3>{overview.completedTasks || 0}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0">
            <Card.Body>
              <h6>Pending</h6>
              <h3>{overview.pendingTasks || 0}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0">
            <Card.Body>
              <h6>Completion Rate</h6>
              <h3>{Number(overview.completionRate || 0).toFixed(2)}%</h3>
            </Card.Body>
          </Card>
        </Col>

      </Row>



      {/* Productivity Score */}

      <Row className="mb-4">

        <Col>

          <Card className="shadow">

            <Card.Body>

              <h6>
                Productivity Score
              </h6>

              <ProgressBar
                now={overview.productivityScore || 0}
                label={`${overview.productivityScore || 0}%`}
              />

            </Card.Body>

          </Card>

        </Col>

      </Row>



      {/* Charts */}

      <Row>

        {/* Status */}

        <Col md={6}>

          <Card className="shadow">

            <Card.Body>

              <h6>Task Status</h6>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={statusData}
                    dataKey="value"
                    label
                  >

                    {statusData.map(
                      (entry, index) => (

                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />

                      )
                    )}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </Card.Body>

          </Card>

        </Col>



        {/* Priority */}

        <Col md={6}>

          <Card className="shadow">

            <Card.Body>

              <h6>Priority Analytics</h6>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={priorityData}
                    dataKey="value"
                    label
                  >

                    {priorityData.map(
                      (entry, index) => (

                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />

                      )
                    )}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </Card.Body>

          </Card>

        </Col>

      </Row>



      {/* Weekly Chart */}

      <Row className="mt-4">

        <Col md={6}>

          <Card className="shadow">

            <Card.Body>

              <h6>
                Weekly Productivity
              </h6>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <BarChart data={weeklyData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="completed"
                    fill="#007bff"
                  />

                </BarChart>

              </ResponsiveContainer>

            </Card.Body>

          </Card>

        </Col>



        {/* Monthly Chart */}

        <Col md={6}>

          <Card className="shadow">

            <Card.Body>

              <h6>
                Monthly Productivity
              </h6>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <BarChart data={monthlyData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="completed"
                    fill="#28a745"
                  />

                </BarChart>

              </ResponsiveContainer>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </div>

  );

};

export default Dashboard;