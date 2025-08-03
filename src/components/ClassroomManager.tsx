import React, { useState, useEffect } from 'react';
import { classroomApi, mentorApi } from '../services/api';
import { Classroom, Mentor, CreateClassroomRequest } from '../types/api';

export const ClassroomManager: React.FC = () => {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<CreateClassroomRequest>({
    title: '',
    enrolled_student_count: 0
  });

  useEffect(() => {
    loadClassrooms();
    loadMentors();
  }, []);

  const loadClassrooms = async () => {
    try {
      setLoading(true);
      const response = await classroomApi.getAllClassrooms();
      setClassrooms(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load classrooms');
    } finally {
      setLoading(false);
    }
  };

  const loadMentors = async () => {
    try {
      const response = await mentorApi.getAllMentors();
      setMentors(response.data);
    } catch (err: any) {
      console.error('Error loading mentors:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      // Create classroom without mentor
      await classroomApi.createClassroom(formData);

      setFormData({ title: '', enrolled_student_count: 0 });
      await loadClassrooms();
      alert('Classroom created successfully!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create classroom');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'enrolled_student_count' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="max-w-6xl p-6 mx-auto">
      <h1 className="mb-6 text-3xl font-bold">Classroom Management</h1>

      {error && (
        <div className="px-4 py-3 mb-4 text-red-700 bg-red-100 border border-red-400 rounded">
          {error}
        </div>
      )}

      {/* Create Classroom Form */}
      <div className="p-6 mb-8 bg-white rounded-lg shadow-md">
        <h2 className="mb-4 text-xl font-semibold">Create New Classroom</h2>
        <p className="mb-4 text-sm text-gray-600">
          ✅ You can now create classrooms without assigning a mentor!
        </p>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            name="title"
            placeholder="Classroom Title (e.g., Math 101)"
            value={formData.title}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="number"
            name="enrolled_student_count"
            placeholder="Enrolled Student Count"
            value={formData.enrolled_student_count || ''}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
            required
          />
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 font-bold text-white bg-green-500 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Classroom'}
            </button>
          </div>
        </form>
      </div>

      {/* Classrooms List */}
      <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Classrooms List</h2>
          <button
            onClick={loadClassrooms}
            disabled={loading}
            className="px-4 py-2 font-bold text-white bg-gray-500 rounded hover:bg-gray-700 disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {classrooms.length === 0 ? (
          <p className="text-gray-500">No classrooms found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classrooms.map((classroom) => (
              <div key={classroom.class_room_id} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="mb-2 text-lg font-semibold">{classroom.title}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>ID:</strong> {classroom.class_room_id}</p>
                  <p><strong>Enrolled Students:</strong> {classroom.enrolled_student_count}</p>
                  <p><strong>Mentor:</strong> {
                    classroom.mentor
                      ? `${classroom.mentor.first_name} ${classroom.mentor.last_name}`
                      : <span className="text-yellow-600">No mentor assigned</span>
                  }</p>
                </div>
                {classroom.mentor && (
                  <div className="p-2 mt-2 text-xs rounded bg-blue-50">
                    <p><strong>Mentor Details:</strong></p>
                    <p>Subject: {classroom.mentor.subject}</p>
                    <p>Fee: ${classroom.mentor.session_fee}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Mentors Info */}
      <div className="p-4 mt-6 rounded-lg bg-gray-50">
        <h3 className="mb-2 font-semibold">Available Mentors: {mentors.length}</h3>
        <p className="text-sm text-gray-600">
          Mentors can be assigned to classrooms later through the update functionality.
        </p>
      </div>
    </div>
  );
};
