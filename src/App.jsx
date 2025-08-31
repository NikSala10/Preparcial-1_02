import { useState } from "react";
import TrainingForm from "./components/FormTraining";
import TrainingList from "./components/TrainingList";

function App() {
  const [trainings, setTrainings] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTraining = (training) => {
    if (editIndex !== null) {
      // Editando un entrenamiento existente
      const updated = [...trainings];
      updated[editIndex] = training;
      setTrainings(updated);
      setEditIndex(null);
    } else {
      // Nuevo entrenamiento
      setTrainings([...trainings, training]);
    }
  };

  const deleteTraining = (index) => {
    setTrainings(trainings.filter((_, i) => i !== index));
    if (editIndex === index) setEditIndex(null);
  };

  const editTraining = (index) => {
    setEditIndex(index);
  };

  return (
    <div className="App">
      <h1>Mini Planificador de Entrenamientos</h1>
      <TrainingForm 
        addTraining={addTraining} 
        editData={editIndex !== null ? trainings[editIndex] : null}
      />
      <TrainingList 
        trainings={trainings} 
        deleteTraining={deleteTraining} 
        editTraining={editTraining} 
      />
      <p>Total de entrenamientos: {trainings.length}</p>
    </div>
  );
}

export default App;
