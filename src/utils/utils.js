const initialServices = [
  { id: 1, name: "Auth", status: "UP" },
  { id: 2, name: "Payments", status: "DOWN" },
  { id: 3, name: "Database", status: "UP" },
  { id: 4, name: "Orders", status: "DOWN" },
  { id: 5, name: "Cache", status: "UP" }
];

const totalServices = initialServices => {
    return initialServices.length
}

const operationalServices = initialServices => {
    return initialServices.reduce((acc, service) => {
        if(service.status === "UP"){
            acc += 1
        }

        return acc
    }, 0);
}

const downServices = initialServices => {
    return totalServices(initialServices) - operationalServices(initialServices);
}

const statuses = [
  ...new Set(initialServices.map(service => service.status))
];

const filteredServices = (initialServices, selectedStatus, searchQuery) => {
    return initialServices.filter(service => {
        const matchesStatus = selectedStatus === "ALL" || service.status === selectedStatus
        const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesStatus && matchesSearch;
    })
    

}


const handleToggle = (setServices, id) => (
    setServices(prevServices => 
        prevServices.map(service => service.id === id ? {
            ...service, status: service.status === "UP" ? "DOWN" : "UP"
        }
        : service
        )
));

const handleDelete = (setServices, id) => (
    setServices(prevServices => 
       prevServices.filter(service => service.id !== id)
    )
)
    
const handleReset = setServices => setServices(initialServices);



export {
    initialServices,
    totalServices,
    operationalServices,
    downServices, 
    statuses,
    filteredServices,
    handleToggle,
    handleDelete,
    handleReset
}