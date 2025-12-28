function generatePDF() {
  // Fill dynamic fields
  document.getElementById("studentName").innerText =
    document.getElementById("studentNameInput").value;
  document.getElementById("studentId").innerText =
    document.getElementById("studentIdInput").value;
  document.getElementById("courseName").innerText =
    document.getElementById("courseNameInput").value;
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

  html2canvas(frontPage, { scale: 2, useCORS: true }).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");

    // Use jsPDF from UMD correctly
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("FrontPage.pdf");
  });
}
