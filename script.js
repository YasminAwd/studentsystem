const formInput= document.getElementById("form");
const nameInput= document.getElementById("name");
const ageInput= document.getElementById("age");
const gradeInput= document.getElementById("grade");
const tableBody = document.getElementById("tableBody");


let students=[];
if(localStorage.getItem("students")){

    students = JSON.parse(localStorage.getItem("students"));

    displayStudents();
    
         }

formInput.addEventListener("submit" , function(e){
    e.preventDefault();
    
    if(
    nameInput.value == "" ||
    ageInput.value == "" ||
    gradeInput.value == ""
      ){
         alert("Please fill all fields");
         return;
        }

    const age=Number(ageInput.value)
    if(age < 18 || age > 30){

    alert("Age must be between 18 and 30");

    return;

      }    
      
      const student={
        name:nameInput.value,
        age:age,
        grade:gradeInput.value
    };

    if (currentIndex===-1){
    students.push(student);
    
        }
    else{
    students[currentIndex]=student;

    currentIndex=-1;
         }


    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
    formInput.reset();
})


function displayStudents(){
    tableBody.innerHTML="";
    for(let i=0 ; i<students.length ; i++){
    tableBody.innerHTML+=`
     <tr>
        <td>${students[i].name}</td>
         <td>${students[i].age}</td>
          <td>${students[i].grade}</td>
           <td>
              <button onclick="deleteStudent(${i})">Delete</button>
              <button onclick="updateStudent(${i})">Edit</button>
           </td>
     </tr>

    `;}
}


let currentIndex = -1;
function updateStudent(index){
    nameInput.value=students[index].name;
    ageInput.value=students[index].age;
    gradeInput.value=students[index].grade;
    currentIndex=index;
    
}


function deleteStudent(index){
    students.splice(index,1);
    currentIndex=-1;
    formInput.reset();
    localStorage.setItem("students", JSON.stringify(students));
    

    displayStudents();


}


