
export const testingApi = async (req, res) => {
    try {
        res.json({
            status: true,
            message: "health api is working fine and shine"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            error:error.message
        })
    }
}