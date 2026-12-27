import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { days, events } from "./data";
export default function Chart() {
  const data = days.map((day) => ({
    day,
    events: events.filter((e) => e.day === day).length,
  }));
  return (
    <>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <XAxis dataKey="day" stroke="#adc2dd" />
          <YAxis width={30} stroke="#adc2dd" allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: "#091323" }}
            itemStyle={{ color: "white" }}
            cursor={{ fill: "#142e52" }}
          />
          <Bar dataKey="events" fill="#3eaaff" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p>{data.map((d) => d.day + " " + d.events).join(" · ")}</p>
    </>
  );
}
