export function ServiceCard({ service, onToggle, onDelete }) {
    return (
        <div>
            <h2>{service.name}</h2>
            <p>{service.status}</p>

            <button onClick={onToggle}>
                Toggle Status
            </button>

            <button onClick={onDelete}>
                Delete
            </button>
        </div>
    );
}