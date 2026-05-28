function Metrics() {
    return (
        <div className="card shadow-sm h-100">
            <div className="card-body">
                <h2 className="mb-4">Métricas del modelo</h2>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between align-items-center ps-0 pe-0">
                        <span>Accuracy</span>
                        <strong>0.75</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center ps-0 pe-0">
                        <span>Precision</span>
                        <strong>0.34</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center ps-0 pe-0">
                        <span>Recall</span>
                        <strong>0.79</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center ps-0 pe-0">
                        <span>F1 Score</span>
                        <strong>0.47</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center ps-0 pe-0">
                        <span>ROC-AUC</span>
                        <strong>0.85</strong>
                    </li>
                </ul>
            </div>
        </div>
    );
}
export default Metrics;