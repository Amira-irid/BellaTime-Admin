
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function Barcharts({data}){
    return(
        <div className="w-full min-w-0 bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        Réservations Mensuelles
      </h2>
     <div className="w-full h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="jour" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="total"
            fill="#ffe4e6"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
    );
}
export default Barcharts;