export const students = [
  {
    uid: "108267",
    password: "12345",
    name: "Saptak Bhattacharyya",
    email: "Saptak.Bhattacharyya.cg@gmail.com",
    mobile: "6290232029",
    university: "SUxCG 714",

    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1770273020/profilepic_sgv3xd.jpg",

    attendance: {
      semester: "Semester 2",
      present: 148,
      total: 152,
      bonus: 2,
      percentLabel: 99,
      startDate: "29/01/2026",
      endDate: "30/06/2026",
    },

    subjects: [
      "SU11 - GIT & GITHUB",
      "SU12 - C Language",
      "SU13 - HTML/CSS/JS",
      "SU14 - UI/UX FIGMA",
      "SU15 - MATHS",
      "SU16 - JavaScript",
      "SU0201 - ReactJS",
      "SU0202 - NodeJS",
      "SU0203 - NoSQL",
      "SU0204 - OOPS",
      "SU0205 - Maths 2",
      "SU0206 - EVS",
      "SU0207 - IR 01",
      "SU0208 - IR 02",
    ],
    mentors: [
      {
        name: "Ankita",
        batch: "SUxCG-714",
      },
    ],
    assignment: 0,
    pendingAssignmnet: 0,
    events: [],
  },
];

export const loginDetails = (uid, password) => {
 const student = students.find(
    (s) => s.uid === uid && s.password === password,
 )
 
 if(!student) return false;

 localStorage.setItem("user", JSON.stringify(student));

 return true;
};