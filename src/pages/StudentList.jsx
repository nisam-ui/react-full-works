import { useState } from 'react';
import StudentCard from '../Components/StudentCard';

const StudentList = () => {

    const [students, setStudents] = useState([
        { id: 1, name: "farhan", course: "web devolopemnt" },
        { id: 2, name: "kashi", course: "Python devolopement" },
        { id: 3, name: "muzi", course: "MERN Stack" }
        
    ]);

    const [name, setName] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !course.trim()) {
            alert("Please fill all fields");
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: name,
            course: course
        };

        setStudents([...students, newStudent]);

        setName("");
        setCourse("");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">

                <h1 className="text-2xl font-bold text-center mb-5">
                    Student List
                </h1>

                <h2 className="text-lg font-semibold mb-4">
                    Total Students: {students.length}
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">

                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        placeholder="Enter Course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="border p-3 rounded-lg"
                    />

                    <button
                        type="submit"
                        className="bg-black text-white p-3 rounded-lg "
                    >
                        Add Student
                    </button>

                </form>

                <div className="mt-5">

                    {students.map((student) => (
                        <StudentCard
                            key={student.id}
                            name={student.name}
                            course={student.course}
                        />
                    ))}

                </div>

            </div>

        </div>
    );
};

export default StudentList;