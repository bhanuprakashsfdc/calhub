import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Grade {
  name: string;
  credits: number;
  grade: string;
}

const gradePoints: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'D-': 0.7,
  'F': 0.0,
};

export default function GPACalculator() {
  const [grades, setGrades] = useState<Grade[]>([
    { name: 'Course 1', credits: 3, grade: 'A' },
    { name: 'Course 2', credits: 4, grade: 'B' },
  ]);

  const result = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;
    
    grades.forEach(g => {
      const points = gradePoints[g.grade] || 0;
      totalPoints += points * g.credits;
      totalCredits += g.credits;
    });
    
    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    return { gpa: gpa.toFixed(2), totalCredits };
  }, [grades]);

  const updateGrade = (index: number, field: keyof Grade, value: any) => {
    const updated = [...grades];
    updated[index] = { ...updated[index], [field]: value };
    setGrades(updated);
  };

  const addCourse = () => setGrades([...grades, { name: `Course ${grades.length + 1}`, credits: 3, grade: 'A' }]);

  return (
    <CalculatorLayout
      title="GPA Calculator"
      description="Calculate grade point average"
      icon="🎓"
      results={[
        { label: 'GPA', value: result.gpa, primary: true },
        { label: 'Total Credits', value: `${result.totalCredits}` },
      ]}
    >
      {grades.map((g, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <input value={g.name} onChange={(e) => updateGrade(i, 'name', e.target.value)} className="input-field flex-1" placeholder="Course name" />
          <input type="number" value={g.credits} onChange={(e) => updateGrade(i, 'credits', Number(e.target.value))} className="input-field w-20" />
          <select value={g.grade} onChange={(e) => updateGrade(i, 'grade', e.target.value)} className="input-field w-20">
            {Object.keys(gradePoints).map(gr => <option key={gr} value={gr}>{gr}</option>)}
          </select>
        </div>
      ))}
      <button onClick={addCourse} className="mt-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg">+ Add Course</button>
    </CalculatorLayout>
  );
}