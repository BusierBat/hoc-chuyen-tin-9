// EXAMS data structure for Phase 4: Practice Exam Mode
// Each exam references existing EXERCISES by lessonKey+exId, with timeLimit and fileConfig

const EXAMS = {
  "exam1": {
    name: "Đề 1: Cấu trúc dữ liệu cơ bản",
    timeLimit: 60, // phút
    exercises: [
      { lessonKey: "2.3", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "2.3", exId: "ex2", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "3.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "3.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "3.3", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } }
    ],
    description: "Kiểm tra kiến thức về nhập xuất, biến, biểu thức điều kiện, vòng lặp"
  },
  "exam2": {
    name: "Đề 2: Hàm và mảng 1 chiều",
    timeLimit: 90,
    exercises: [
      { lessonKey: "4.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "4.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "4.3", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "4.4", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "4.5", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } }
    ],
    description: "Kiểm tra kiến thức về định nghĩa hàm, tham số, giá trị trả về, mảng 1 chiều"
  },
  "exam3": {
    name: "Đề 3: Chuỗi và mảng 2 chiều",
    timeLimit: 75,
    exercises: [
      { lessonKey: "5.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "5.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "5.3", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "5.4", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "6.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "6.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } }
    ],
    description: "Kiểm tra kiến thức về xử lý chuỗi, mảng 2 chiều, thuật toán cơ bản"
  },
  "exam4": {
    name: "Đề 4: Hàm đệ quy và sắp xếp",
    timeLimit: 120,
    exercises: [
      { lessonKey: "7.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "7.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "7.3", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "8.1", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } },
      { lessonKey: "8.2", exId: "ex1", fileConfig: { input: "input.txt", output: "output.txt" } }
    ],
    description: "Kiểm tra kiến thức về đệ quy, sắp xếp, tìm kiếm"
  }
};

// Storage for exam session data
const examCodeStorage = {};
const examHistory = [];

// Helper functions
function getExamCode(examId, exIndex) {
  const key = `${examId}_${exIndex}`;
  return examCodeStorage[key] || '';
}

function saveExamCode(examId, exIndex, code) {
  const key = `${examId}_${exIndex}`;
  examCodeStorage[key] = code;
}

function submitExamAnswer(examId, exIndex, code) {
  const exam = EXAMS[examId];
  if (!exam || exIndex >= exam.exercises.length) return null;
  
  const exercise = exam.exercises[exIndex];
  const lessonKey = exercise.lessonKey;
  const exId = exercise.exId;
  
  // Get exercise data from global EXERCISES
  const exerciseData = EXERCISES[lessonKey]?.find(ex => ex.id === exId);
  if (!exerciseData) return null;
  
  // Run compilation and execution
  return compileAndRun(code, exercise.tests[0]?.input || '');
}

function getExamResults(examId) {
  const exam = EXERCISES[examId];
  if (!exam) return [];
  
  return exam.exercises.map((ex, idx) => {
    const key = `${examId}_${idx}`;
    const code = examCodeStorage[key];
    return {
      index: idx,
      exercise: ex,
      code: code,
      submitted: !!code
    };
  });
}

function createExamZip(examId) {
  const exam = EXAMS[examId];
  if (!exam) return null;
  
  const files = [];
  let totalSize = 0;
  
  exam.exercises.forEach((ex, idx) => {
    const key = `${examId}_${idx}`;
    const code = examCodeStorage[key];
    if (code) {
      const filename = `${examId}_baitu_${idx + 1}.${getLang().extension}`;
      files.push({
        name: filename,
        content: code,
        size: code.length
      });
      totalSize += code.length;
    }
  });
  
  return {
    examId: examId,
    examName: exam.name,
    files: files,
    totalSize: totalSize
  };
}

// Export to global scope
window.EXAMS = EXAMS;
window.examCodeStorage = examCodeStorage;
window.examHistory = examHistory;
window.getExamCode = getExamCode;
window.saveExamCode = saveExamCode;
window.submitExamAnswer = submitExamAnswer;
window.getExamResults = getExamResults;
window.createExamZip = createExamZip;

console.log('AlgoPath exams module loaded');
