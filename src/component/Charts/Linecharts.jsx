

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";





function Linecharts({data}){
    return(
         <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        Revenus Mensuels
      </h2>
  <div className="w-full h-[350px] bg-white">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
          dataKey="jour"
  angle={-45}
  textAnchor="end"
  height={70}/>

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenus"
            stroke="#ffe4e6"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
      </div>
    </div>

    );
} 
export default Linecharts