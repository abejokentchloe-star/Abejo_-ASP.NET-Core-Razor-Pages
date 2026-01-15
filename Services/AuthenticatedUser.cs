using WebApplication2.Model;

namespace WebApplication2.Services
{
    public class AuthenticatedUser
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public AuthenticatedUser(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }

        // Check if user is authenticated
        public bool IsAuthenticated()
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            return session?.GetString("IsLoggedIn") == "true";
        }

        // Get current username
        public string? GetUsername()
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            return session?.GetString("Username");
        }

        // Get current user profile
        public UserProfile? GetUserProfile()
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            if (!IsAuthenticated())
                return null;

            var username = GetUsername();
            var email = session?.GetString("Email") ?? $"{username?.ToLower()}@example.com";
            var displayName = session?.GetString("DisplayName") ?? username ?? "User";
            var bio = session?.GetString("Bio") ?? string.Empty;
            var profilePicture = session?.GetString("ProfilePicture") ?? "/images/default-avatar.png";

            return new UserProfile
            {
                Username = username ?? string.Empty,
                Email = email,
                DisplayName = displayName,
                Bio = bio,
                ProfilePicture = profilePicture,
                LastLogin = DateTime.Now
            };
        }

        // Set user profile in session
        public void SetUserProfile(UserProfile profile)
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            if (session == null) return;

            session.SetString("IsLoggedIn", "true");
            session.SetString("Username", profile.Username);
            session.SetString("Email", profile.Email);
            session.SetString("DisplayName", profile.DisplayName);
            session.SetString("Bio", profile.Bio);
            session.SetString("ProfilePicture", profile.ProfilePicture);
        }

        // Update user profile
        public void UpdateProfile(string displayName, string email, string bio, string? profilePicture = null)
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            if (session == null || !IsAuthenticated()) return;

            session.SetString("DisplayName", displayName);
            session.SetString("Email", email);
            session.SetString("Bio", bio);
            if (!string.IsNullOrEmpty(profilePicture))
            {
                session.SetString("ProfilePicture", profilePicture);
            }
        }

        // Logout user
        public void Logout()
        {
            _httpContextAccessor.HttpContext?.Session.Clear();
        }

        // Login user
        public void Login(string username, string? email = null, string? displayName = null)
        {
            var session = _httpContextAccessor.HttpContext?.Session;
            if (session == null) return;

            session.SetString("IsLoggedIn", "true");
            session.SetString("Username", username);
            session.SetString("Email", email ?? $"{username.ToLower()}@example.com");
            session.SetString("DisplayName", displayName ?? username);
            session.SetString("Bio", string.Empty);
            session.SetString("ProfilePicture", "/images/default-avatar.png");
        }
    }
}
