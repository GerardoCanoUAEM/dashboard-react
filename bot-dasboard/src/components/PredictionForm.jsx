function PredictionForm() {
    return (
        <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
                <h2 className="mb-4 text-center">Predicción</h2>
                <div className="mb-4">
                    <input 
                        type="number" 
                        className="form-control form-control-lg fs-6 text-muted" 
                        placeholder="Followers" 
                    />
                </div>
                <div className="text-center mb-2">
                    <button className="btn btn-primary px-4 py-2 fw-medium">
                        Predecir
                    </button>
                </div>
            </div>
        </div>
    );
}
export default PredictionForm;