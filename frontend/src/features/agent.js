import api from "@/api"

export const createAgent = async ({name,knowledge,instructions,tools}) => {
  try {
    const { data } = await api.post("/api/agent", {name,knowledge,instructions,tools});
    return data;
  } catch (error) {
    console.error("Login API error:", error);
    throw error;
  }
};

export const getAllAgents = async ()=>{
    try {
        const {data} = await api.get("/api/agent/all")
        console.log(data)
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getAgentById = async (id)=>{
    try {
        const {data} = await api.get(`/api/agent/${id}`)
        console.log(data)
        return data
    } catch (error) {
        console.log(error)
    }
}

export const deleteAgent = async (id)=>{
    try {
        const {data} = await api.delete(`/api/agent/${id}`)
        console.log(data)
        return data
    } catch (error) {
        console.log(error)
    }
}