import { Container, Row, Col } from 'react-bootstrap';
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  useActiveTooltipDataPoints,
  useIsTooltipActive,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const Graphs = () => {
  const data = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ];

  const RADIAN = Math.PI / 180;
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
      return null;
    }

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const centerX = Number(cx);
    const centerY = Number(cy);
    const x = centerX + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
    const y = centerY + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > centerX ? 'start' : 'end'}
        dominantBaseline="central"
      >
        {`${((percent ?? 1) * 100).toFixed(0)}%`}
      </text>
    );
  };

  const MyCustomPie = (props) => {
    const activeTooltipDataPoints = useActiveTooltipDataPoints();
    const isAnyPieActive = useIsTooltipActive();
    const isThisPieActive =
      isAnyPieActive && props.payload === activeTooltipDataPoints?.[0];

    const fillOpacity = isAnyPieActive && !isThisPieActive ? 0.5 : 1;

    return (
      <Sector
        {...props}
        fill={COLORS[props.index % COLORS.length]}
        stroke="none"
        fillOpacity={fillOpacity}
        style={{ transition: 'fill-opacity 0.3s ease' }}
      />
    );
  };

  return (
    <Container>
      <Row>
        <Col>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                labelLine={false}
                label={renderCustomizedLabel}
                isAnimationActive={true}
                shape={MyCustomPie}
              />
              <RechartsDevtools />
            </PieChart>
          </ResponsiveContainer>
        </Col>
      </Row>
    </Container>
  );
};

export default Graphs;