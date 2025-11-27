// Payments Big Graph
new Chart(paymentsChart, {
  type: "line",
  data:{
    labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets:[{
      label:"Successful Payments",
      data:[30,50,80,48,60,75,40],
      borderColor:"#4A78FF",
      backgroundColor:"rgba(74,120,255,0.3)",
      tension:.4,
      fill:true
    }]
  },
  options:{plugins:{legend:{display:false}}, scales:{y:{ticks:{display:false}}, x:{grid:{display:false}}}}
});

// Retention
new Chart(retentionChart,{
 type:"line",
 data:{labels:["1","2","3","4","5","6","7","8"],datasets:[{
   data:[50,80,40,90,60,100,70,120],
   borderColor:"#ff4dcc",
   backgroundColor:"rgba(255,77,204,0.3)",
   tension:.4,
   fill:true
 }]}
});

// Transactions
new Chart(transactionChart,{
 type:"bar",
 data:{labels:["Mon","Tue","Wed","Thu","Fri"],datasets:[{
   data:[10,30,20,50,40],
   backgroundColor:"#00c267"
 }]}
});

// User Growth
new Chart(userChart,{
 type:"doughnut",
 data:{labels:["Active","Inactive"],datasets:[{
   data:[75,25],
   backgroundColor:["#4a78ff","#d6d6d6"]
 }]}
});
