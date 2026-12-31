import Agent from "../models/agent.model.js"

export const createAgent = async (req, res) => {
  try {
    const { name, knowledgeBase, instructions, tools } = req.body;
    if (!name || !knowledgeBase || !instructions || !Array.isArray(tools)) {
      return res.status(400).json({ message: "Send all details" });
    }
    const existingAgentName = await Agent.findOne({ name });
    if (existingAgentName) {
      return res.status(400).json({ message: "Agent's name should be unique" });
    }
    const userId = req.user?._id ?? req.user?._Id ?? req.user?.id;
    const agent = await Agent.create({
      name,
      knowledgeBase,
      instructions,
      tools,
      userId,
    });
    return res.status(201).json(agent);
  } catch (error) {
    return res.status(500).json({ message: `Create agent error: ${error.message}` });
  }
};

export const getAllAgents= async(req,res)=>{
    try {
       const userId = req.user?._id ?? req.user?._Id ?? req.user?.id;
        const agents = await Agent.find({
          userId
        })
        return res.status(201).json(agents)
    } catch (error) {
        return res.status(500).json({message:`get all agent error ${error}`})
    }
}

export const getAgentById= async(req,res)=>{
    try {
       const userId = req.user?._Id
       const agentId = req.params.id
        const agent = await Agent.findById(agentId)
        return res.status(201).json(agent)
    } catch (error) {
        return res.status(500).json({message:`get agent by id error ${error}`})
    }
}

export const deleteAgent= async(req,res)=>{
    try {
       const agentId = req.params.id
        const agent = await Agent.findByIdAndDelete(agentId)
        return res.status(201).json(agent)
    } catch (error) {
        return res.status(500).json({message:`delete agent by id error ${error}`})
    }
}