'use client';

import { useEffect, useState } from 'react';

import axios from 'axios';
import { FiUser, FiPhone, FiFileText, FiUsers } from 'react-icons/fi';

const DistributedTasks = () => {
  const [taskData, setTaskData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDistributedTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/task/distributed-tasks');
      setTaskData(res.data || []);
      setLoading(false);
      
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDistributedTasks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4">
            <FiUsers className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Distributed Tasks</h1>
          <p className="text-gray-600">Manage and track agent task assignments</p>
        </div>

        {taskData.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiFileText className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Tasks Distributed</h3>
            <p className="text-gray-500 max-w-md mx-auto">Upload a task file to start distributing tasks to your agents.</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {taskData.map((agent, index) => (
              <div key={agent.agentId?._id || index} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden"> 
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <FiUser className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">{agent.agentId?.name}</h2>
                      <p className="text-blue-100">{agent.agentId?.email}</p>
                      <p className="text-blue-200 text-sm mt-1">{agent.tasks.length} tasks assigned</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-100">
                          <th className="text-left py-4 px-4 font-semibold text-gray-700 flex items-center gap-2">
                            <FiUser className="w-4 h-4" />
                            Name
                          </th>
                          <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            <div className="flex items-center gap-2">
                              <FiPhone className="w-4 h-4" />
                              Phone
                            </div>
                          </th>
                          <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            <div className="flex items-center gap-2">
                              <FiFileText className="w-4 h-4" />
                              Notes
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {agent.tasks.map((task, idx) => (
                          <tr key={idx} className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                            <td className="py-4 px-4">
                              <div className="font-medium text-gray-800">{task.firstName}</div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-gray-600 font-mono text-sm bg-gray-100 px-3 py-1 rounded-full inline-block">
                                {task.phone}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-gray-600 max-w-xs">
                                {task.notes}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DistributedTasks;