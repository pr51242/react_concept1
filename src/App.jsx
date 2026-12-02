
import Card from "./components/Card";
import StudentCard from "./components/StudentCard";
import ProductCard from "./components/ProductCard";
import Accordian from "./components/Accordian";
import ProgressBar from "./components/ProgressBar";
import EmployeeTable from "./components/EmployeeTable";
import ProductModal from "./components/ProductModal";






function App() {

  const employees = [
    {
      id: 1,
      name: "Pratik",
      designation: "Manager",
      salary: 30000
    },
    {
      id: 2,
      name: "Kumbhar",
      designation: "Accountant",
      salary: 40000
    },
    {
      id: 3,
      name: "Bgmi",
      designation: "Developer",
      salary: 40000
    },
    {
      id: 4,
      name: "Karan",
      designation: "Java Fullstack",
      salary: 40000
    }
  ];

  return (
    <>
      <h1>Welcome to Concepts</h1>

      {/* Card Section */}
      <div className="container mt-4">
        <div className="row">

          <div className="col-md-4">
            <Card
              title="Today's Match NZ vs India"
              description="Card is a flexible and extensible content container."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Today's Pakistan NZ vs India"
              description="Card is a flexible and extensible content container."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Today's Shrilanka NZ vs India"
              description="Card is a flexible and extensible content container."
            />
          </div>

        </div>
      </div>

      <hr />

      {/* Student Card Section */}
      <div className="container">
        <div className="row">

          <div className="col-md-6">
            <StudentCard
              name="Pratik Kumbhar"
              course="MERN STACK"
              duration="2hr"
              status="Active"
            />
          </div>

          <div className="col-md-6">
            <StudentCard
              name="Pratik Kumbhar"
              course="Java Full Stack"
              duration="3hr"
              status="Inactive"
            />
          </div>

        </div>
      </div>

      <hr />

      {/* Product Cards */}
      <h2 className="text-center my-4">Our Products</h2>

      <div className="container my-4">
        <div className="row g-3">

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
              productName="Nike Shoes"
              price="2999"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
              productName="Smart Watch"
              price="1999"
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
              productName="Headphones"
              price="1499"
              available="Yes"
            />
          </div>

        </div>
      </div>

      <hr />

      {/* Accordion Section */}
      <h1 className="text-center my-4">React Accordion</h1>

      <div className="container">
        <div className="accordion" id="accordionExample">

          <Accordian
            id="One"
            title="Accordion #1"
            content="This is the first item's accordion body."
          />

          <Accordian
            id="Two"
            title="Accordion #2"
            content="This is the second item's accordion body."
          />

          <Accordian
            id="Three"
            title="Accordion #3"
            content="This is the third item's accordion body."
          />

        </div>
      </div>

      <hr />

      {/* Progress Bar Section */}
      <h2 className="text-center my-4">Skills Progress</h2>

      <ProgressBar
        subject="HTML"
        color="orange"
        percent={90}
      />

      <ProgressBar
        subject="CSS"
        color="blue"
        percent={80}
      />

      <ProgressBar
        subject="JavaScript"
        color="green"
        percent={70}
      />

      <hr />

      {/* Employee Table Section */}
      <h2 className="text-center my-4">Employee Details</h2>

      <div className="container mb-5">
        <EmployeeTable employees={employees} />
      </div>

     <hr></hr> 

      <div className="container mt-4">
    <h2 className="text-center mb-4">Product Details</h2>

    <div className="row">

        <div className="col-md-4">
            <ProductModal
                id="one"
                title="Product 1"
                productname="Laptop"
                description="This is a high-performance laptop."
            />
        </div>

        <div className="col-md-4">
            <ProductModal
                id="two"
                title="Product 2"
                productname="Mobile"
                description="This is a latest smartphone."
            />
        </div>

        <div className="col-md-4">
            <ProductModal
                id="three"
                title="Product 3"
                productname="Headphones"
                description="These are wireless headphones."
            />
        </div>

    </div>
</div>


<div className="container mt-5">

        <ProductModal
          id="1"
          title="Product Details"
          productname="Laptop"
          description="This is a gaming laptop."
        />

        <ProductModal
          id="2"
          title="Product Details"
          productname="Mobile"
          description="This is a smartphone."
        />

      </div>

    </>
  );
}

export default App;
