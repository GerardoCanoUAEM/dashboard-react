import Metrics from "./components/Metrics"; //  CORREGIDO
import PredictionForm from "./components/PredictionForm"; //  CORREGIDO
import FeatureImportance from "./components/FeatureImportance"; //  CORREGIDO
import DataTable from "./components/DataTable"; //  CORREGIDO
function Dashboard(){
    return(
        <div>
            <h1 className="mb-4">
                Bot Detection Dashboard
            </h1>

            <div className="row g-4">
                <div className="col-md-6">
                    <Metrics/>
                </div>
                <div className="col-md-6">
                    <PredictionForm/>
                </div>

                <div className="col-12">
                    <FeatureImportance/>
                </div>
                <div className="col-12">
                    <DataTable/>
                </div>
            </div>
         </div>
    );
}
export default Dashboard