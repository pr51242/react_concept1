const StudentCard = ({name,course,duration,status}) =>{
    return(
        <>
         <div className="  border border-primary mb-6">
        <div className="card-body">
          <h5 className="card-title"> Student Name{name}</h5>
          <p className="card-text">{course}</p>
          <p  className="text-primary"> Duration{duration}</p>
          <span className="bg-sucess">{status}</span>
        </div>
      </div>
        </>
    )
}
export default StudentCard