import {
  PieChart,
  Pie,
  Sector,
  ResponsiveContainer,
  type PieSectorShapeProps,
} from "recharts";
import type { CategoryChart } from "../types/categoryChart.type";

const DonutChart = ({ financeData }: { financeData: CategoryChart[] }) => {
  // Determine data once to use for both the chart and the list
  const chartData = financeData.some((f) => f.percent > 0)
    ? financeData
    : [{ percent: 100, color: "#ADB4F3" }];

  /**
   * REPLACEMENT FOR <CELL />
   * The 'shape' prop receives all the properties of the current slice.
   * We return a <Sector /> (the standard Pie shape) using the 'color'
   * from our data entry as the 'fill'.
   */
  const renderPieShape = (props: PieSectorShapeProps) => {
    const { fill, payload, ...rest } = props;
    // Use the color from our data object (payload) as the fill
    return <Sector {...rest} fill={payload.color || fill} />;
  };

  return (
    <>
      <ResponsiveContainer height={150} minHeight={150}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            fill="#ADB4F3"
            innerRadius={50}
            outerRadius={65}
            dataKey="percent"
            stroke="none"
            strokeWidth={0}
            startAngle={-270}
            shape={renderPieShape} // <-- The substitute for <Cell />
          />
        </PieChart>
      </ResponsiveContainer>

      {!financeData.length ? (
        <ErrorForNoData />
      ) : (
        <div className="max-w-50 mx-auto mt-5 flex flex-col gap-3.75">
          {financeData.map((item, i) => (
            <div
              key={i}
              className="py-2.5 rounded-[5px] border-l-8"
              style={{
                borderColor: item.color,
                boxShadow: "0px 14px 17.6px 0px #0000000A",
              }}
            >
              <p className="text-center flex justify-center gap-4 items-center">
                <strong className="text-[12px]">{item.percent}%</strong>
                <span className="text-[12px] text-[#161A4169] font-semibold">
                  {item.category}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

function ErrorForNoData() {
  return (
    <div className="flex items-center justify-between pt-6">
      <h3 className="text-sm text-gray-600 text-center">
        No data available for this month
      </h3>
    </div>
  );
}

export default DonutChart;
