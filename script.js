function generatePDF() {
  // Fill dynamic fields
  document.getElementById("studentName").innerText =
    document.getElementById("studentNameInput").value;
  document.getElementById("studentId").innerText =
    document.getElementById("studentIdInput").value;
  document.getElementById("studentsection").innerText =
    document.getElementById("studentsectionInput").value.toUpperCase();
  document.getElementById("studentBatch").innerText =
    document.getElementById("studentbatchInput").value;
  document.getElementById("courseName").innerText =
    document.getElementById("courseNameInput").value;

  // ✅ FIX: declare input & output
  const input = document.getElementById("courseNameInput");
  const output = document.getElementById("courseName");

  input.addEventListener("input", () => {
    output.innerText = input.value;
  });

  document.getElementById("courseCode").innerText =
    document.getElementById("courseCodeInput").value;
  document.getElementById("facultyName").innerText =
    document.getElementById("facultyNameInput").value;
  document.getElementById("designation").innerText =
    document.getElementById("designationSelect").value;
  document.getElementById("dept").innerText =
    document.getElementById("deptSelect").value;
  document.getElementById("reportTitle").innerText =
    document.getElementById("reportTitleInput").value;
  document.getElementById("date").innerText =
    document.getElementById("dateInput").value
      ? new Date(document.getElementById("dateInput").value).toLocaleDateString()
      : new Date().toLocaleDateString();

  const frontPage = document.getElementById("frontPage");

  html2canvas(frontPage, {
    scale: 2,
    useCORS: true
  }).then((canvas) => {
    const imgData = canvas.toDataURL("image/jpeg", 0.25);
    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      compress: true
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("FrontPage.pdf");
  });
}
function openForm() {
  document.getElementById("formModal").style.display = "block";
}

function closeForm() {
  document.getElementById("formModal").style.display = "none";
}

window.onclick = function(event) {
  let modal = document.getElementById("formModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};