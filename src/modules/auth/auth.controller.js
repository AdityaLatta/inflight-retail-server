export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  // Arrow function to bind 'this' automatically
  login = async (req, res, next) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const { token, user } = await this.authService.login(username, password);
      
      res.status(200).json({
        message: "Login successful",
        token, // Using bearer token in response body
        user
      });
    } catch (error) {
      if (error.message === "Invalid username or password") {
        return res.status(401).json({ error: error.message });
      }
      next(error);
    }
  };

  getMe = async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const user = await this.authService.getUserByUsername(req.user.username);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.status(200).json({ user });
    } catch (error) {
      next(error);
    }
  };

  logout = (req, res, next) => {
    try {
      res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      next(error);
    }
  };
}
