import { useState } from 'react';
import {
  totalServices,
  operationalServices,
  downServices,
  initialServices,
  statuses,
  filteredServices,
  handleToggle,
  handleDelete,
  handleReset
} from "../utils/utils.js"

import { ServiceCard } from "./ServiceCard";
 
function App(){

  const [selectService, setSelectService] = useState("ALL");
  const [services, setServices] = useState(initialServices);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredServicesLog = filteredServices(services, selectService, searchQuery);
  const filteredServicesLength = filteredServicesLog.length;

  const total = totalServices(services)
  const up = operationalServices(services);
  const down = downServices(services);

  return(
    <>
      <h1>Service Monitoring Dashboard</h1>

      <div style ={{display: "flex", gap: "100px"}} >
        <div style={{ border: "1px solid gray", padding: "16px", borderRadius: "8px" }}>
          Total services
          <h2>{total}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "16px", borderRadius: "8px" }}>
          Operational
          <h2>{up}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "16px", borderRadius: "8px" }}>
          Down
          <h2>{down}</h2>
        </div>
        
      </div>

      <input placeholder="Search services..." 
      value = {searchQuery} 
      onChange={e => setSearchQuery(e.target.value)}/>

      <div>
        <button onClick = {() => setSelectService("ALL")}>
          ALL
        </button>

        {statuses.map(status =>(
          <button key = {status} onClick = {() => setSelectService(status)}>
            {status}
          </button>
        ))}
      </div>
      <p>Showing {filteredServicesLength} Services out of {total}</p>

      <div>
        {filteredServicesLength === 0 ? (<p>No Matching Services Found</p>) : (
          filteredServicesLog.map(service => (
          <ServiceCard
            key = {service.id}
            service = {service}
            onToggle = {() => handleToggle(setServices, service.id)}
            onDelete = {() => handleDelete(setServices, service.id)}
          />

        ))
        )}
      </div>

      <button onClick = {() => {handleReset(setServices); 
        setSelectService("ALL")
      }}>
        Reset DashBoard
      </button>
    </>  
  )
}

export default App;
