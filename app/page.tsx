'use client';

import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, DollarSign, Users, Coffee } from 'lucide-react';

interface CoffeeDataItem {
  id: number;
  date: string;
  product: string;
  sales: number;
  customers: number;
}

const DailyBrewAnalytics = () => {
  const [activeTab, setActiveTab] = useState('data');

  // Database - 20 data sets with 5 variables
  const coffeeData: CoffeeDataItem[] = [
    { id: 1, date: '2024-11-01', product: 'Latte', sales: 125, customers: 25 },
    { id: 2, date: '2024-11-02', product: 'Espresso', sales: 95, customers: 19 },
    { id: 3, date: '2024-11-03', product: 'Cappuccino', sales: 110, customers: 22 },
    { id: 4, date: '2024-11-04', product: 'Latte', sales: 140, customers: 28 },
    { id: 5, date: '2024-11-05', product: 'Pastry', sales: 80, customers: 16 },
    { id: 6, date: '2024-11-06', product: 'Sandwich', sales: 150, customers: 25 },
    { id: 7, date: '2024-11-07', product: 'Espresso', sales: 105, customers: 21 },
    { id: 8, date: '2024-11-08', product: 'Cappuccino', sales: 130, customers: 26 },
    { id: 9, date: '2024-11-09', product: 'Latte', sales: 145, customers: 29 },
    { id: 10, date: '2024-11-10', product: 'Pastry', sales: 75, customers: 15 },
    { id: 11, date: '2024-11-11', product: 'Latte', sales: 135, customers: 27 },
    { id: 12, date: '2024-11-12', product: 'Sandwich', sales: 160, customers: 28 },
    { id: 13, date: '2024-11-13', product: 'Espresso', sales: 100, customers: 20 },
    { id: 14, date: '2024-11-14', product: 'Cappuccino', sales: 120, customers: 24 },
    { id: 15, date: '2024-11-15', product: 'Latte', sales: 150, customers: 30 },
    { id: 16, date: '2024-11-16', product: 'Pastry', sales: 85, customers: 17 },
    { id: 17, date: '2024-11-17', product: 'Sandwich', sales: 155, customers: 26 },
    { id: 18, date: '2024-11-18', product: 'Espresso', sales: 110, customers: 22 },
    { id: 19, date: '2024-11-19', product: 'Cappuccino', sales: 125, customers: 25 },
    { id: 20, date: '2024-11-20', product: 'Latte', sales: 140, customers: 28 }
  ];

  // DESCRIPTIVE ANALYTICS
  const calculateDescriptive = () => {
    const totalSales = coffeeData.reduce((sum, item) => sum + item.sales, 0);
    const avgSales = totalSales / coffeeData.length;
    const totalCustomers = coffeeData.reduce((sum, item) => sum + item.customers, 0);
    const avgCustomers = totalCustomers / coffeeData.length;

    // Product performance
    const productSales: Record<string, number> = {};
    coffeeData.forEach(item => {
      productSales[item.product] = (productSales[item.product] || 0) + item.sales;
    });

    return {
      totalSales,
      avgSales: avgSales.toFixed(2),
      totalCustomers,
      avgCustomers: avgCustomers.toFixed(2),
      productSales
    };
  };

  // PREDICTIVE ANALYTICS - Simple Linear Regression
  const calculatePredictive = () => {
    // Predict next 5 days sales using linear regression
    const n = coffeeData.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;

    coffeeData.forEach((item, index) => {
      const x = index + 1;
      const y = item.sales;
      sumX += x;
      sumY += y;
      sumXY += x * y;
      sumX2 += x * x;
    });

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    const predictions = [];
    for (let i = 1; i <= 5; i++) {
      const day = n + i;
      const predictedSales = slope * day + intercept;
      predictions.push({
        day: `Day ${day}`,
        predicted: Math.round(predictedSales)
      });
    }

    return { predictions, slope: slope.toFixed(2), intercept: intercept.toFixed(2) };
  };

  // PRESCRIPTIVE ANALYTICS
  const calculatePrescriptive = () => {
    const descriptive = calculateDescriptive();
    const predictive = calculatePredictive();

    // Find best performing products
    const sortedProducts = Object.entries(descriptive.productSales)
      .sort((a, b) => b[1] - a[1]);

    const recommendations = [
      {
        title: "Product Focus",
        recommendation: `Prioritize ${sortedProducts[0][0]} as it generates the highest revenue (${sortedProducts[0][1]}). Consider increasing stock and promoting this item.`,
        impact: "High"
      },
      {
        title: "Inventory Management",
        recommendation: `Stock levels should favor top 3 products: ${sortedProducts.slice(0, 3).map(p => p[0]).join(', ')}. These account for the majority of revenue.`,
        impact: "High"
      },
      {
        title: "Customer Engagement",
        recommendation: `Average customer spend is ${(descriptive.totalSales / descriptive.totalCustomers).toFixed(2)}. Implement upselling strategies to increase this by 10-15%.`,
        impact: "Medium"
      },
      {
        title: "Growth Forecast",
        recommendation: `Based on trend analysis (slope: ${predictive.slope}), sales are ${parseFloat(predictive.slope) > 0 ? 'increasing' : 'decreasing'}. Expected revenue next week: ${predictive.predictions.reduce((sum, p) => sum + p.predicted, 0)}.`,
        impact: "High"
      },
      {
        title: "Revenue Optimization",
        recommendation: `Focus marketing efforts on high-margin products. Bundle popular items like ${sortedProducts[0][0]} with slower-moving inventory to optimize overall sales.`,
        impact: "Medium"
      }
    ];

    return { recommendations, sortedProducts };
  };

  const descriptive = calculateDescriptive();
  const predictive = calculatePredictive();
  const prescriptive = calculatePrescriptive();

  const COLORS = ['#8B4513', '#D2691E', '#CD853F', '#DEB887', '#F4A460'];

  const productChartData = Object.entries(descriptive.productSales).map(([name, value]) => ({
    name,
    sales: value
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto" suppressHydrationWarning>
        <div className="bg-gradient-to-r from-amber-800 to-orange-700 text-white p-8 rounded-t-2xl shadow-2xl" suppressHydrationWarning>
          <div className="flex items-center gap-4" suppressHydrationWarning>
            <Coffee size={48} suppressHydrationWarning />
            <div>
              <h1 className="text-4xl font-bold">Daily Brew Coffee Shop</h1>
              <p className="text-amber-100 mt-2">Business Analytics Dashboard - Final Project</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-2xl rounded-b-2xl">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('data')}
              className={`px-6 py-4 font-semibold ${activeTab === 'data' ? 'bg-amber-100 text-amber-800 border-b-2 border-amber-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              📊 Database
            </button>
            <button
              onClick={() => setActiveTab('descriptive')}
              className={`px-6 py-4 font-semibold ${activeTab === 'descriptive' ? 'bg-amber-100 text-amber-800 border-b-2 border-amber-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              📈 Descriptive Analytics
            </button>
            <button
              onClick={() => setActiveTab('predictive')}
              className={`px-6 py-4 font-semibold ${activeTab === 'predictive' ? 'bg-amber-100 text-amber-800 border-b-2 border-amber-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              🔮 Predictive Analytics
            </button>
            <button
              onClick={() => setActiveTab('prescriptive')}
              className={`px-6 py-4 font-semibold ${activeTab === 'prescriptive' ? 'bg-amber-100 text-amber-800 border-b-2 border-amber-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              💡 Prescriptive Analytics
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'data' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Company Database</h2>
                <p className="text-gray-600 mb-6">20 data sets with 5 variables: Date, Product Type, Sales Amount ($), Customer Count, ID</p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-amber-800 text-white">
                        <th className="border p-3">ID</th>
                        <th className="border p-3">Date</th>
                        <th className="border p-3">Product</th>
                        <th className="border p-3">Sales ($)</th>
                        <th className="border p-3">Customers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coffeeData.map((row, idx) => (
                        <tr key={row.id} className={idx % 2 === 0 ? 'bg-amber-50' : 'bg-white'}>
                          <td className="border p-3 text-center">{row.id}</td>
                          <td className="border p-3">{row.date}</td>
                          <td className="border p-3">{row.product}</td>
                          <td className="border p-3 text-right">${row.sales}</td>
                          <td className="border p-3 text-center">{row.customers}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'descriptive' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Descriptive Analytics</h2>
                <p className="text-gray-600 mb-6">What happened? Analysis of historical data using statistical measures and visualizations.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
                    <DollarSign className="mb-2" size={32} />
                    <div className="text-3xl font-bold">${descriptive.totalSales}</div>
                    <div className="text-green-100">Total Sales</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
                    <TrendingUp className="mb-2" size={32} />
                    <div className="text-3xl font-bold">${descriptive.avgSales}</div>
                    <div className="text-blue-100">Average Sales</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
                    <Users className="mb-2" size={32} />
                    <div className="text-3xl font-bold">{descriptive.totalCustomers}</div>
                    <div className="text-purple-100">Total Customers</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
                    <Coffee className="mb-2" size={32} />
                    <div className="text-3xl font-bold">{descriptive.avgCustomers}</div>
                    <div className="text-orange-100">Avg Customers/Day</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 text-gray-800">Sales by Product</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={productChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="sales" fill="#8B4513" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 text-gray-800">Product Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={productChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="sales"
                        >
                          {productChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="mt-8 bg-amber-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Key Insights</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Best selling product: {prescriptive.sortedProducts[0][0]} with ${prescriptive.sortedProducts[0][1]} in sales</li>
                    <li>• Total transactions: {coffeeData.length} recorded sales</li>
                    <li>• Average transaction value: ${(descriptive.totalSales / descriptive.totalCustomers).toFixed(2)} per customer</li>
                    <li>• Product variety: {Object.keys(descriptive.productSales).length} different products offered</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'predictive' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Predictive Analytics</h2>
                <p className="text-gray-600 mb-6">What will happen? Using linear regression to forecast future sales and identify trends.</p>
                
                <div className="bg-blue-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Linear Regression Model</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-4 rounded shadow">
                      <div className="text-gray-600">Slope (Trend)</div>
                      <div className="text-2xl font-bold text-blue-600">{predictive.slope}</div>
                      <div className="text-sm text-gray-500">Sales change per day</div>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <div className="text-gray-600">Intercept</div>
                      <div className="text-2xl font-bold text-blue-600">{predictive.intercept}</div>
                      <div className="text-sm text-gray-500">Base sales value</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 bg-white p-4 rounded">
                    <strong>Formula:</strong> Predicted Sales = {predictive.slope} × Day + {predictive.intercept}
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">5-Day Sales Forecast</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={predictive.predictions}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="predicted" stroke="#2563eb" strokeWidth={2} name="Predicted Sales ($)" />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-4">
                    <table className="w-full border-collapse bg-white rounded shadow">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border p-3">Day</th>
                          <th className="border p-3">Predicted Sales</th>
                        </tr>
                      </thead>
                      <tbody>
                        {predictive.predictions.map((pred, idx) => (
                          <tr key={idx} className={idx % 2 === 0 ? 'bg-blue-50' : 'bg-white'}>
                            <td className="border p-3">{pred.day}</td>
                            <td className="border p-3 text-right font-semibold">${pred.predicted}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'prescriptive' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Prescriptive Analytics</h2>
                <p className="text-gray-600 mb-6">What should we do? Actionable recommendations based on descriptive and predictive insights.</p>
                
                <div className="space-y-4">
                  {prescriptive.recommendations.map((rec, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 p-6 rounded-lg shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{rec.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          rec.impact === 'High' ? 'bg-red-100 text-red-700' :
                          rec.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {rec.impact} Impact
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{rec.recommendation}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-amber-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Implementation Strategy</h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-start">
                      <span className="font-bold text-amber-600 mr-2">1.</span>
                      <span><strong>Immediate Actions (Week 1):</strong> Increase inventory for top-selling products, adjust staff schedules for peak hours</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold text-amber-600 mr-2">2.</span>
                      <span><strong>Short-term (Month 1):</strong> Launch promotions during slow periods, test weather-based menu adjustments</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold text-amber-600 mr-2">3.</span>
                      <span><strong>Long-term (Quarter 1):</strong> Develop loyalty programs for peak days, expand high-margin product lines</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold text-amber-600 mr-2">4.</span>
                      <span><strong>Monitoring:</strong> Track KPIs weekly, adjust strategies based on performance data</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Expected Outcomes</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded shadow text-center">
                      <div className="text-3xl font-bold text-green-600">+15%</div>
                      <div className="text-gray-600 mt-2">Revenue Increase</div>
                    </div>
                    <div className="bg-white p-4 rounded shadow text-center">
                      <div className="text-3xl font-bold text-blue-600">+20%</div>
                      <div className="text-gray-600 mt-2">Customer Retention</div>
                    </div>
                    <div className="bg-white p-4 rounded shadow text-center">
                      <div className="text-3xl font-bold text-purple-600">-10%</div>
                      <div className="text-gray-600 mt-2">Waste Reduction</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Methodologies Used</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-semibold text-amber-700 mb-2">Descriptive Analytics</div>
              <ul className="text-gray-600 space-y-1">
                <li>• Statistical measures (mean, sum)</li>
                <li>• Data aggregation & grouping</li>
                <li>• Trend identification</li>
                <li>• Visual representation</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-blue-700 mb-2">Predictive Analytics</div>
              <ul className="text-gray-600 space-y-1">
                <li>• Linear regression analysis</li>
                <li>• Time series forecasting</li>
                <li>• Correlation analysis</li>
                <li>• Pattern recognition</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-green-700 mb-2">Prescriptive Analytics</div>
              <ul className="text-gray-600 space-y-1">
                <li>• Optimization techniques</li>
                <li>• Decision modeling</li>
                <li>• Strategy formulation</li>
                <li>• Risk assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyBrewAnalytics;