import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const mockAttendanceData = [
  { day: "Mon", attendance: 95 },
  { day: "Tue", attendance: 87 },
  { day: "Wed", attendance: 92 },
  { day: "Thu", attendance: 89 },
  { day: "Fri", attendance: 94 },
  { day: "Sat", attendance: 98 },
];

export function AttendanceChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockAttendanceData}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="day"
            className="fill-muted-foreground"
            fontSize={12}
          />
          <YAxis className="fill-muted-foreground" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={{ fill: "hsl(var(--primary))" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
