let arrayStudents = JSON.parse(localStorage.getItem("localKey")) || [
  { id: 1, name: "Lê Văn A", email: "lva@gmail.com", score: 8, result: "Pass" },
  {
    id: 2,
    name: "Lê Văn B",
    email: "lvb@gmail.com",
    score: 4,
    result: "Failed",
  },
];

const loadData = () => {
  localStorage.setItem("localKey", JSON.stringify(arrayStudents));
};

const renderData = (data = arrayStudents) => {
  const render = document.getElementById("listStudent");
  render.innerHTML = "";

  data.forEach((element, index) => {
    render.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${element.name}</td>
        <td>${element.email}</td>
        <td>${element.score}</td>
        <td>${element.result}</td>
        <td>
          <button onclick="preEdit(${element.id})">Sửa</button>
          <button onclick="deleteStudent(${element.id})">Xóa</button>
        </td>
      </tr>
    `;
  });
  loadData();
};

document.getElementById("btnAdd").onclick = () => {
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const scoreInput = document.getElementById("studentScore").value;
  const score = parseFloat(scoreInput);

  const result = score >= 50 ? "Pass" : "Failed";

  const newStudent = {
    id: Date.now(),
    name,
    email,
    score,
    result,
  };

  arrayStudents.push(newStudent);

  document.getElementById("studentName").value = "";
  document.getElementById("studentEmail").value = "";
  document.getElementById("studentScore").value = "";

  renderData();
};

renderData();
