import CardComponent from "../components/CardComponent";

const Projects = () => {
  return (
    <div className="container">
      <h1>My Projects</h1>
      <div className="card-grid">
        <CardComponent
          title="Portfolio Website"
          description="Personal portfolio built with React and Router."
        />
        <CardComponent
          title="Todo App"
          description="Task management app using React hooks."
        />
        <CardComponent
          title="E-commerce UI"
          description="Frontend shopping interface with responsive design."
        />
      </div>
    </div>
  );
};

export default Projects;