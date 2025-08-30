import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import Loading from "../../components/student/Loading";
import { toast } from "react-toastify";
import axios from "axios";
import Logger from "../../components/Logger";

const Dashboard = () => {
  const { currency, backendUrl, getToken, isEducator } = useContext(AppContext);
  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(
        backendUrl + "/api/educator/dashboard",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isEducator) {
      fetchDashboardData();
    }
  }, [isEducator]);

  return dashboardData ? (
    <div className="min-h-screen flex flex-col items-start justify-between gap-8 md:p-8 md:pb-0 p-4 pt-8 pb-0 dark:bg-gray-900">
      <div className="space-y-5 w-full">
        <div className="block sm:hidden">
          <Logger />
        </div>

        {/* Responsive Grid for Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-center w-full">
          <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-full rounded-md bg-white dark:bg-gray-800">
            <img src={assets.patients_icon} alt="patients_icon" />
            <div>
              <p className="text-2xl font-medium text-gray-600 dark:text-gray-200">
                {dashboardData.enrolledStudentsData.length}
              </p>
              <p className="text-base text-gray-500 dark:text-gray-400">
                Total Enrollments
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-full rounded-md bg-white dark:bg-gray-800">
            <img src={assets.appointments_icon} alt="appointments_icon" />
            <div>
              <p className="text-2xl font-medium text-gray-600 dark:text-gray-200">
                {dashboardData.totalCourses}
              </p>
              <p className="text-base text-gray-500 dark:text-gray-400">
                Total Courses
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shadow-card border border-blue-500 p-4 w-full rounded-md bg-white dark:bg-gray-800">
            <img src={assets.earning_icon} alt="earning_icon" />
            <div className="whitespace-nowrap">
              <p className="text-2xl font-medium text-gray-600 dark:text-gray-200">
                {currency}
                {dashboardData.totalEarnings}
              </p>
              <p className="text-base text-gray-500 dark:text-gray-400">
                Total Earnings
              </p>
            </div>
          </div>
        </div>

        {/* Latest Enrollments */}
        <div className="pt-16 w-full mb-10">
          <h2 className="pb-4 text-lg font-medium text-gray-800 dark:text-gray-100">
            Latest Enrollments
          </h2>
          <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white dark:bg-gray-800 border border-gray-500/20 mb-10">
            <div className="w-full overflow-x-auto">
              <table className="table-fixed md:table-auto w-full overflow-hidden">
                <thead className="text-gray-900 dark:text-gray-100 border-b border-gray-500/20 text-sm text-left">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">
                      #
                    </th>
                    <th className="px-4 py-3 font-semibold">Student Name</th>
                    <th className="px-4 py-3 font-semibold">Course Title</th>
                  </tr>
                </thead>

                <tbody className="text-sm text-gray-500 dark:text-gray-300">
                  {dashboardData.enrolledStudentsData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-500/20">
                      <td className="px-4 py-3 text-center hidden sm:table-cell">
                        {index + 1}
                      </td>
                      <td className="md:px-4 px-2 py-3 flex items-center space-x-3">
                        <img
                          src={item.student.imageUrl}
                          alt="student"
                          className="w-9 h-9 rounded-full"
                        />
                        <span className="truncate">{item.student.name}</span>
                      </td>
                      <td className="px-4 py-3 truncate">{item.courseTitle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Dashboard;
