const studentForm=document.getElementById("studentForm");
const message=document.getElementById("message");
const studentList=document.getElementById("studentList");
let students=JSON.parse(localStorage.getItem("students")) || []

function displayStudents(){
    studentList.innerHTML ="" ;
    students.forEach((student,index) => {
        const row = document.createElement("tr");
        const values =[
            student.name,
            student.id,
            student.email,
            student.phoneNumber,
            student.department
        ];
        values.forEach(value=>{
            const cell =document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell)

        });
        const actionCell =document.createElement("td");
        const deleteButton =document.createElement("button");
        deleteButton.textContent = "delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click",function(){
            deleteStudent(index);
        });
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        studentList.appendChild(row)
        
    });
}
//student register
studentForm.addEventListener("submit",function(event){
    event.preventDefault();
    const name=document.getElementById("fullName").value.trim();
    const id= document.getElementById("studentId").value.trim();
    const email=document.getElementById("emailAdress").value.trim();
    const phoneNumber=document.getElementById("phone").value.trim();
    const department=document.getElementById("department").value;

    const duplicate = students.some(student =>
        student.id.toLowerCase() ===id.toLowerCase()
    );
    if(duplicate){
showMessage("student id already exist!","red");
return;
    }
    const newStudent  = {
        name:name,
        id:id,
        email:email,
        phoneNumber:phoneNumber,
        department:department
    };

    students.push(newStudent);
    localStorage.setItem("students",JSON.stringify(students));
    showMessage("Student registered successfully!","green");
    studentForm.reset();
    displayStudents();
});

function deleteStudent(index){
    students.splice(index,1);
    localStorage.setItem("students",JSON.stringify(students));
    displayStudents();
 showMessage("student deleted successfully!", "green")
};
function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;
}

// Display saved students when page loads
displayStudents();