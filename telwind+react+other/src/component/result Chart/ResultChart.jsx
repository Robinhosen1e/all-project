import React from 'react';
import { Area, AreaChart, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

// const resultData = [
//   {
//     "id": 1,
//     "name": "Rahim",
//     "physics": 85,
//     "chemistry": 78,
//     "math": 90
//   },
//   {
//     "id": 2,
//     "name": "Karim",
//     "physics": 70,
//     "chemistry": 75,
//     "math": 80
//   },
//   {
//     "id": 3,
//     "name": "Amina",
//     "physics": 92,
//     "chemistry": 88,
//     "math": 95
//   },
//   {
//     "id": 4,
//     "name": "Jony",
//     "physics": 60,
//     "chemistry": 65,
//     "math": 68
//   },
//   {
//     "id": 5,
//     "name": "Sadia",
//     "physics": 88,
//     "chemistry": 82,
//     "math": 86
//   },
//   {
//     "id": 6,
//     "name": "Nabil",
//     "physics": 74,
//     "chemistry": 70,
//     "math": 76
//   },
//   {
//     "id": 7,
//     "name": "Mitu",
//     "physics": 81,
//     "chemistry": 79,
//     "math": 84
//   },
//   {
//     "id": 8,
//     "name": "Rafi",
//     "physics": 69,
//     "chemistry": 72,
//     "math": 65
//   },
//   {
//     "id": 9,
//     "name": "Tania",
//     "physics": 95,
//     "chemistry": 91,
//     "math": 97
//   },
//   {
//     "id": 10,
//     "name": "Hasan",
//     "physics": 72,
//     "chemistry": 68,
//     "math": 74
//   }
// ]

const ResultChart = () => {
    return (
        <div>
            {/* <LineChart width={900} height={500} data={resultData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math"></Line>
                <Line dataKey="chemistry" stroke='red'></Line>
                <Line dataKey="physics" stroke='green'></Line>

            </LineChart> */}
{/* 
            <AreaChart>
            <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" niceTicks="snap125" />
      <YAxis width="auto" niceTicks="snap125" />
      <Tooltip />
      <Area  dataKey="Math"  stroke="#8884d8" fill="#8884d8" />
      <Area  dataKey="physics" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
      <Area dataKey="chemistry" stackId="1" stroke="#ffc658" fill="#ffc658" />
      <RechartsDevtools />
            </AreaChart> */}

        </div>
    );
};

export default ResultChart;