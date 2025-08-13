// src/pages/Detailtask.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from "react-hot-toast";
import Container from "../container/Container.jsx";

import DetailSection from './DetailSection.jsx';
import DetailHeaderRow from './DetailHeaderRow.jsx';
import Conversation from './Conversation.jsx';


function Detailtask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        console.log('Fetching task with id:', id);

        // Note: adjust '/api/task/' if your backend path differs
        const response = await axios.get(`/api/task/${id}`, {
          withCredentials: true,
        });

        // Fix: Correct extraction of data based on backend response format
        const data = response.data.data; 

        if (!data) {
          throw new Error('Task not found');
        }

        setTask(data);
      } catch (error) {
        console.error('Error fetching task:', error);
        toast.error('Failed to load task details');
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!task) return <p className="text-center py-10 text-red-500">Task not found</p>;

  return (
    <Container>
      <h1 className="text-3xl font-bold mb-6 text-center pb-5">Your Task</h1>

      <div className="bg-base-200 border border-base-300 rounded-md overflow-hidden mb-4">
        <DetailHeaderRow label="Title" value={task.title} />
        <DetailHeaderRow label="Status" value={task.status || 'N/A'} />
        <DetailHeaderRow label="Priority" value={task.priority || 'N/A'} />
        <DetailHeaderRow
          label="Due Date"
          value={task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}
        />
        <DetailHeaderRow
          label="Expertise Required"
          value={Array.isArray(task.expertiseReq) ? task.expertiseReq.join(', ') : 'N/A'}
        />
        <DetailHeaderRow
          label="Assigned To"
          value={
            task.assignedTo
              ? `${task.assignedTo.name} (${task.assignedTo.email})`
              : 'Unassigned'
          }
        />
      </div>

      <DetailSection title="Description" defaultChecked>
        {task.description || 'No description provided.'}
      </DetailSection>

      <DetailSection title="Helpful Note">
        <p className="whitespace-pre-line">{task.helpfullnote || 'No helpful note.'}</p>
      </DetailSection>

      <DetailSection title="Other Info">No additional information.</DetailSection>

      <h1 className="font-bold mb-4 text-3xl text-center pt-7">Conversation</h1>
      <Conversation props={task.messagetrackid} />
    </Container>
  );
}

export default Detailtask;
