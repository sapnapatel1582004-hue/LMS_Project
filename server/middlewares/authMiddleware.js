import { clerkClient } from "@clerk/express";

export const protectEducator = async (req, res, next) => {
  try {
    // Safe for both old and new Clerk versions
    const auth = typeof req.auth === "function" ? req.auth() : req.auth;
    const { userId } = auth;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const response = await clerkClient.users.getUser(userId);

    if (response.publicMetadata.role !== "educator") {
      return res.status(403).json({ success: false, message: "Unauthorized Access!" });
    }

    // If user is educator, proceed
    return next();

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
