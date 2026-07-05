import React from 'react';
import { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromise}) => {
    const MarksDataRes = use(marksPromise);
    const MarksData = MarksDataRes.data;
    

    // dat processing for the chart 

   const markChartData = MarksData.map(studentData => {
    const student = {
        id: studentData.id,
        name: studentData.name,
        physics: studentData.marks.physics,
        chemistry: studentData.marks.chemistry,
        math: studentData.marks.math
    }

    const avg = (student.physics + student.chemistry + student.math) /3;
    student.avg = avg ;
    return student ;
   })
   console.log(markChartData);
    return (
        <div>
            <BarChart width={500} height={400} data = {markChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="avg" fill='green'></Bar>
                <Bar dataKey="physics" fill='red'></Bar>
                <Bar dataKey="math" fill='blue'></Bar>
                <Bar dataKey="chemistry" fill='white'></Bar>
            </BarChart>
        </div>
    );
};

export default MarksChart;