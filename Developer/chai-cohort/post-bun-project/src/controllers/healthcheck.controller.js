import { ApiResponse } from "../utils/api-response.js";

const healthcheck = async (req, res) => {
  try {
    await res.status(200).json(
      new ApiResponse(200, {
        message: "Server is Running",
      }),
    );
  } catch (error) {
    await res.status(500).json(
      new ApiResponse(500, {
        message: "Server is not Running",
      }),
    );
  }
};

export { healthcheck };
